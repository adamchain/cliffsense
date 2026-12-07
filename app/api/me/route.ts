import { NextResponse } from "next/server";
import type { Types } from "mongoose";
import { z } from "zod";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db/mongodb";
import User from "@/lib/db/models/User";
import Beneficiary from "@/lib/db/models/Beneficiary";
import { logActivity } from "@/lib/activity/log-activity";
import { emitDacMarriageAlert, emitHouseholdChangeAlert, isMarriedStatus } from "@/lib/alerts/evaluate-scenario-alerts";
import { sendAlertEmailsForNewAlerts } from "@/lib/email/dispatch-alerts";
import { sendAlertPushForNewAlerts } from "@/lib/push/dispatch-push";
import { hasCurrentBetaAgreement } from "@/lib/onboarding/beta-agreement";
import { stepRequiresBetaAgreement } from "@/lib/onboarding/steps";
import {
  BETA_AGREEMENT_ACK_IDS,
  BETA_AGREEMENT_CAPACITIES,
  BETA_AGREEMENT_VERSION,
} from "@/lib/legal/beta-participant-agreement";

const capacityIds = BETA_AGREEMENT_CAPACITIES.map((item) => item.id) as [
  (typeof BETA_AGREEMENT_CAPACITIES)[number]["id"],
  ...(typeof BETA_AGREEMENT_CAPACITIES)[number]["id"][],
];

const patchSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  state: z.string().length(2).optional(),
  householdSize: z.coerce.number().min(1).optional(),
  onboardingStep: z
    .enum([
      "none",
      "role",
      "profile",
      "beneficiary",
      "authority",
      "plaid",
      "benefits",
      "notifications",
      "agreement",
      "setup",
      "complete",
    ])
    .optional(),
  betaAgreementAccepted: z.literal(true).optional(),
  betaAgreementSignature: z.string().trim().min(2).max(120).optional(),
  betaAgreementCapacity: z.enum(capacityIds).optional(),
  betaAgreementAcknowledgments: z.array(z.string()).optional(),
  notificationPrefs: z
    .object({
      email: z.string().email().optional().or(z.literal("")),
      alertTypes: z
        .object({
          predictive: z.boolean().optional(),
          breach: z.boolean().optional(),
          trend: z.boolean().optional(),
          cliff: z.boolean().optional(),
          reporting: z.boolean().optional(),
          snt: z.boolean().optional(),
          able: z.boolean().optional(),
        })
        .optional(),
      additionalEmails: z.array(z.string().email()).max(10).optional(),
    })
    .optional(),
  ownerProfile: z
    .object({
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      state: z.string().length(2),
      county: z.string().optional(),
      householdSize: z.coerce.number().min(1),
      dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
      address: z.string().max(200).optional(),
      city: z.string().max(80).optional(),
      maritalStatus: z.string().max(40).optional(),
      disabilityStatus: z.string().max(40).optional(),
      preferredCommunications: z.string().max(120).optional(),
    })
    .optional(),
  /** true = mark walkthrough done; false = reset so it can run again. */
  walkthroughCompleted: z.boolean().optional(),
});

export async function PATCH(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  await connectDB();
  const user = await User.findById(session.user.id);
  if (!user) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const {
    name,
    state,
    householdSize,
    onboardingStep,
    notificationPrefs,
    ownerProfile,
    walkthroughCompleted,
    betaAgreementAccepted,
    betaAgreementSignature,
    betaAgreementCapacity,
    betaAgreementAcknowledgments,
  } = parsed.data;
  if (betaAgreementAccepted && !betaAgreementSignature) {
    return NextResponse.json({ error: "Type your name to sign the beta agreement." }, { status: 400 });
  }
  if (betaAgreementAccepted && betaAgreementSignature && !hasCurrentBetaAgreement(user)) {
    const checked = new Set(betaAgreementAcknowledgments ?? []);
    if (!BETA_AGREEMENT_ACK_IDS.every((id) => checked.has(id)) || !betaAgreementCapacity) {
      return NextResponse.json(
        { error: "Check each acknowledgment and choose the capacity in which you are signing." },
        { status: 400 },
      );
    }
    const acceptedAt = new Date();
    if (user.betaAgreementAcceptedAt && user.betaAgreementSignature) {
      user.betaAgreementHistory = user.betaAgreementHistory ?? [];
      user.betaAgreementHistory.push({
        version: user.betaAgreementVersion || "unversioned",
        signature: user.betaAgreementSignature,
        capacity: user.betaAgreementCapacity || "",
        acknowledgments: user.betaAgreementAcknowledgments ?? [],
        acceptedAt: user.betaAgreementAcceptedAt,
      });
    }
    user.betaAgreementAcceptedAt = acceptedAt;
    user.betaAgreementSignature = betaAgreementSignature;
    user.betaAgreementVersion = BETA_AGREEMENT_VERSION;
    user.betaAgreementCapacity = betaAgreementCapacity;
    user.betaAgreementAcknowledgments = [...BETA_AGREEMENT_ACK_IDS];
  }
  if (
    onboardingStep !== undefined &&
    stepRequiresBetaAgreement(onboardingStep) &&
    !hasCurrentBetaAgreement(user)
  ) {
    return NextResponse.json({ error: "Accept the beta agreement to continue." }, { status: 400 });
  }
  if (name !== undefined) user.name = name;
  if (onboardingStep !== undefined && user.onboardingStep !== "complete") {
    user.onboardingStep = onboardingStep;
  }
  if (walkthroughCompleted === true) {
    user.walkthroughCompletedAt = new Date();
  } else if (walkthroughCompleted === false) {
    user.walkthroughCompletedAt = null;
  }
  if (notificationPrefs) {
    user.notificationPrefs = user.notificationPrefs ?? {};
    user.notificationPrefs.frequency = "realtime";
  }
  if (notificationPrefs?.email !== undefined) {
    user.notificationPrefs = user.notificationPrefs ?? {};
    user.notificationPrefs.email = notificationPrefs.email;
  }
  if (notificationPrefs?.alertTypes) {
    user.notificationPrefs = user.notificationPrefs ?? {};
    const current = user.notificationPrefs.alertTypes ?? {
      predictive: true,
      breach: true,
      trend: true,
      cliff: true,
      reporting: true,
      snt: true,
      able: true,
    };
    const next = notificationPrefs.alertTypes;
    user.notificationPrefs.alertTypes = {
      predictive: next.predictive ?? current.predictive,
      breach: next.breach ?? current.breach,
      trend: next.trend ?? current.trend,
      cliff: next.cliff ?? current.cliff ?? true,
      reporting: next.reporting ?? current.reporting ?? true,
      snt: next.snt ?? current.snt ?? true,
      able: next.able ?? current.able ?? true,
    };
  }
  if (notificationPrefs?.additionalEmails !== undefined) {
    user.notificationPrefs = user.notificationPrefs ?? {};
    // De-duplicate, normalize, and drop the primary if it slipped into the list.
    user.notificationPrefs.additionalEmails = Array.from(
      new Set(notificationPrefs.additionalEmails.map((e) => e.toLowerCase().trim())),
    ).filter(Boolean);
  }
  await user.save();

  if (ownerProfile) {
    const filter = { ownerUserId: session.user.id, isOwner: true };
    const dob =
      ownerProfile.dateOfBirth && ownerProfile.dateOfBirth.length === 10
        ? new Date(`${ownerProfile.dateOfBirth}T00:00:00.000Z`)
        : undefined;
    const openingPatch = {
      address: ownerProfile.address ?? "",
      city: ownerProfile.city ?? "",
      maritalStatus: ownerProfile.maritalStatus ?? "",
      disabilityStatus: ownerProfile.disabilityStatus ?? "",
      preferredCommunications: ownerProfile.preferredCommunications ?? "email",
    };
    let ben = await Beneficiary.findOne(filter);
    const priorHouseholdSize = ben?.householdSize;
    const priorMarital = String((ben?.opening as { maritalStatus?: string } | null)?.maritalStatus ?? "");
    if (!ben) {
      ben = await Beneficiary.create({
        ...filter,
        firstName: ownerProfile.firstName,
        lastName: ownerProfile.lastName,
        state: ownerProfile.state.toUpperCase(),
        county: ownerProfile.county ?? "",
        householdSize: ownerProfile.householdSize,
        dateOfBirth: dob && !Number.isNaN(dob.getTime()) ? dob : null,
        opening: openingPatch,
        isOwner: true,
      });
      await logActivity({
        userId: session.user.id,
        beneficiaryId: ben._id,
        category: "beneficiary",
        action: "beneficiary.created",
        resourceType: "beneficiary",
        resourceId: ben._id.toString(),
        details: { isOwner: true },
      });
    } else {
      ben.firstName = ownerProfile.firstName;
      ben.lastName = ownerProfile.lastName;
      ben.state = ownerProfile.state.toUpperCase();
      ben.county = ownerProfile.county ?? "";
      ben.householdSize = ownerProfile.householdSize;
      if (dob && !Number.isNaN(dob.getTime())) ben.dateOfBirth = dob;
      ben.opening = { ...((ben.opening as Record<string, unknown> | null) ?? {}), ...openingPatch };
      await ben.save();
      await logActivity({
        userId: session.user.id,
        beneficiaryId: ben._id,
        category: "beneficiary",
        action: "beneficiary.updated",
        details: { state: ben.state, householdSize: ben.householdSize },
      });
      await maybeAlertHouseholdChange({
        beneficiaryId: ben._id,
        ownerUserId: ben.ownerUserId,
        actorUserId: session.user.id,
        programs: (ben.benefitsEnrolled ?? []).map((b) => b.program),
        sizeChanged: priorHouseholdSize !== undefined && ownerProfile.householdSize !== priorHouseholdSize,
        maritalChanged:
          typeof ownerProfile.maritalStatus === "string" && ownerProfile.maritalStatus !== priorMarital,
        maritalStatus: ownerProfile.maritalStatus,
      });
    }
  } else if (state !== undefined || householdSize !== undefined) {
    const ben = await Beneficiary.findOne({ ownerUserId: session.user.id, isOwner: true });
    if (ben) {
      const sizeChanged = householdSize !== undefined && householdSize !== ben.householdSize;
      if (state !== undefined) ben.state = state.toUpperCase();
      if (sizeChanged) ben.householdSize = householdSize;
      await ben.save();
      await logActivity({
        userId: session.user.id,
        beneficiaryId: ben._id,
        category: "beneficiary",
        action: "beneficiary.updated",
        details: { state, householdSize },
      });
      await maybeAlertHouseholdChange({
        beneficiaryId: ben._id,
        ownerUserId: ben.ownerUserId,
        actorUserId: session.user.id,
        programs: (ben.benefitsEnrolled ?? []).map((b) => b.program),
        sizeChanged,
        maritalChanged: false,
      });
    }
  }

  if (name !== undefined || onboardingStep !== undefined || walkthroughCompleted !== undefined) {
    await logActivity({
      userId: session.user.id,
      category: "account",
      action: "profile.updated",
      details: { name, onboardingStep, walkthroughCompleted },
    });
  }

  return NextResponse.json({
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      accountType: user.accountType,
      onboardingStep: user.onboardingStep,
      walkthroughCompletedAt: user.walkthroughCompletedAt ?? null,
      notificationPrefs: user.notificationPrefs,
    },
  });
}

async function maybeAlertHouseholdChange(input: {
  beneficiaryId: Types.ObjectId;
  ownerUserId: Types.ObjectId | string;
  actorUserId: string;
  programs: string[];
  sizeChanged: boolean;
  maritalChanged: boolean;
  maritalStatus?: string;
}): Promise<void> {
  if (!input.sizeChanged && !input.maritalChanged) return;
  try {
    const ids: string[] = [];
    const id = await emitHouseholdChangeAlert({
      beneficiaryId: input.beneficiaryId,
      ownerUserId: input.ownerUserId,
      actorUserId: input.actorUserId,
      programs: input.programs,
    });
    if (id) ids.push(id.toString());
    if (input.maritalChanged && isMarriedStatus(input.maritalStatus)) {
      const marriageId = await emitDacMarriageAlert({
        beneficiaryId: input.beneficiaryId,
        ownerUserId: input.ownerUserId,
        actorUserId: input.actorUserId,
        programs: input.programs,
      });
      if (marriageId) ids.push(marriageId.toString());
    }
    if (ids.length === 0) return;
    await sendAlertEmailsForNewAlerts(ids);
    await sendAlertPushForNewAlerts(ids);
  } catch (e) {
    console.warn("emitHouseholdChangeAlert", e);
  }
}
