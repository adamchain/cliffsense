import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { logActivity } from "@/lib/activity/log-activity";
import { connectDB } from "@/lib/db/mongodb";
import User from "@/lib/db/models/User";
import Waitlist from "@/lib/db/models/Waitlist";
import { sendEmail } from "@/lib/email/mailer";
import { renderEmail } from "@/lib/email/template";
import { parseBetaInviteAcceptance, pilotPlanLines } from "@/lib/leads/beta-invite";
import { notifyLead } from "@/lib/leads/notify";
import {
  BETA_AGREEMENT_ACKNOWLEDGMENTS,
  BETA_AGREEMENT_VERSION,
  type PilotPlan,
} from "@/lib/legal/beta-participant-agreement";
import { enforceRateLimit } from "@/lib/security/rate-limit";

/**
 * An invited family signs the Beta Participant Agreement once. The invitation is
 * the selection, so the new account is approved and skips the in-app agreement step.
 */
export async function POST(req: Request) {
  const limited = enforceRateLimit(req, "beta-invite-accept", 6, 15 * 60 * 1000);
  if (limited) return limited;

  const parsed = parseBetaInviteAcceptance(await req.json().catch(() => ({})));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const data = parsed.data;

  await connectDB();
  const now = new Date();
  // Claim the link atomically so it can be signed only once.
  const entry = await Waitlist.findOneAndUpdate(
    { "betaInvite.token": data.token, "betaInvite.usedAt": null, "betaInvite.expiresAt": { $gt: now } },
    { $set: { "betaInvite.usedAt": now } },
    { new: true },
  );
  if (!entry) {
    return NextResponse.json(
      { error: "This invitation link is no longer active. Contact support@bene-watch.com for a new one." },
      { status: 410 },
    );
  }

  const release = () =>
    Waitlist.updateOne({ _id: entry._id }, { $set: { "betaInvite.usedAt": null } }).catch(() => {});

  let existingAccount = false;
  try {
    const existing = await User.findOne({ email: data.email });
    if (existing) {
      existingAccount = true;
    } else {
      const hashedPassword = await bcrypt.hash(data.password, 12);
      const user = await User.create({
        email: data.email,
        hashedPassword,
        name: data.signature,
        accountType: data.capacity === "self" ? "beneficiary" : "family",
        onboardingStep: "setup",
        applicationStatus: "approved",
        betaAgreementAcceptedAt: now,
        betaAgreementSignature: data.signature,
        betaAgreementVersion: BETA_AGREEMENT_VERSION,
        betaAgreementCapacity: data.capacity,
        betaAgreementAcknowledgments: data.acknowledgments,
      });
      await logActivity({
        userId: user._id,
        category: "auth",
        action: "account.created",
        details: { via: "beta_invite", reference: entry.reference },
      });
    }
  } catch (e) {
    console.error("beta invite accept failed", e);
    await release();
    return NextResponse.json(
      { error: "We could not record your signature. Nothing was signed. Please try again." },
      { status: 500 },
    );
  }

  entry.signature = data.signature;
  entry.agreementCapacity = data.capacity;
  entry.agreementAcknowledgments = data.acknowledgments;
  entry.agreementVersion = BETA_AGREEMENT_VERSION;
  entry.agreementSignedAt = now;
  entry.beneficiaryName = data.beneficiaryName;
  if (!entry.email) entry.email = data.email;
  entry.betaStatus = "consented";
  await entry.save();

  const plan = (entry.betaInvite?.plan ?? {}) as PilotPlan;
  const signedOn = now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const copy = [
    `Signed by: ${data.signature} (${data.capacity === "self" ? "for myself" : "as an authorized representative"})`,
    ...(data.beneficiaryName ? [`Beneficiary: ${data.beneficiaryName}`] : []),
    `Date: ${signedOn}`,
    `Agreement version: ${BETA_AGREEMENT_VERSION}`,
    "",
    "Section 12. Your pilot plan",
    ...pilotPlanLines(plan),
    "",
    "What I understand by signing",
    ...BETA_AGREEMENT_ACKNOWLEDGMENTS.map((item) => `• ${item.label}`),
  ];
  const { html, text } = renderEmail({
    heading: "Your signed Bene-Watch beta agreement",
    preheader: "Your copy of the agreement and pilot plan",
    tone: "success",
    paragraphs: [
      "Thank you for joining the Bene-Watch beta. This is your copy of the signature and the pilot plan you agreed to. The full agreement text is on the page you signed; ask us anytime for another copy.",
      ...copy,
      "Your Benefit Monitor will email your first appointment, what to have ready, and how to share records securely. Please wait for that message before sending any records.",
    ],
  });
  sendEmail({ to: data.email, subject: "Your signed Bene-Watch beta agreement", html, text }).catch(() => {});

  notifyLead(`Beta agreement signed — ${entry.reference}`, [
    ...copy,
    existingAccount
      ? `An account already existed for ${data.email}; no new account was created.`
      : `Account created for ${data.email} (approved; agreement step skipped).`,
    "Next: the Benefit Monitor sends the welcome email with the first appointment, what to have ready, and the secure upload channel.",
  ]).catch(() => {});

  return NextResponse.json({
    ok: true,
    email: data.email,
    message: existingAccount
      ? "Your signature is recorded and a copy is on its way to your email. You already have a Bene-Watch account, so sign in with it. Your Benefit Monitor will email your first appointment and how to share records securely."
      : "Your signature is recorded and a copy is on its way to your email. Sign in with the email and password you just created. Your Benefit Monitor will email your first appointment and how to share records securely.",
  });
}
