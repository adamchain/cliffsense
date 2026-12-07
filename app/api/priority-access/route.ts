import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import Waitlist from "@/lib/db/models/Waitlist";
import { appUrl, sendEmail } from "@/lib/email/mailer";
import { renderEmail } from "@/lib/email/template";
import {
  betaStatusAfterResubmit,
  parsePriorityAccess,
  PRIORITY_ACCESS_NOTICE_VERSION,
} from "@/lib/leads/priority-access";
import { notifyLead } from "@/lib/leads/notify";
import { enforceRateLimit } from "@/lib/security/rate-limit";

export async function POST(req: Request) {
  const limited = enforceRateLimit(req, "priority-access", 8, 15 * 60 * 1000);
  if (limited) return limited;

  const parsed = parsePriorityAccess(await req.json().catch(() => ({})));
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  if (parsed.spam) {
    return NextResponse.json({
      ok: true,
      acknowledgment: "Thanks. If this was a real registration, check the form and submit it again.",
    });
  }

  const data = parsed.data;
  await connectDB();
  const existing = await Waitlist.findOne({ email: data.email }).sort({ createdAt: -1 });
  const betaStatus = betaStatusAfterResubmit(existing?.betaStatus, data.betaStatus);
  const locked = betaStatus !== data.betaStatus;
  const reference = existing?.reference || `PA-${randomBytes(4).toString("hex").toUpperCase()}`;
  const unsubscribeToken = existing?.unsubscribeToken || randomBytes(24).toString("hex");

  const fields = {
    name: data.name || existing?.name || "",
    signature: data.signature,
    agreementCapacity: data.capacity,
    agreementAcknowledgments: data.acknowledgments,
    email: data.email,
    zipOrCounty: data.zipOrCounty,
    programInterests: data.programInterests,
    betaInterest: data.betaInterest,
    betaStatus,
    subscriptionStatus:
      existing?.subscriptionStatus && existing.subscriptionStatus !== "interested"
        ? existing.subscriptionStatus
        : "interested",
    marketingOptIn: data.marketingOptIn,
    privacyVersion: PRIORITY_ACCESS_NOTICE_VERSION,
    privacyAcceptedAt: new Date(),
    referral: data.referral,
    reference,
    unsubscribeToken,
  };

  const saved = !existing
    ? await Waitlist.create({
        ...fields,
        ...(data.screening ? { screening: data.screening } : {}),
      })
    : await Waitlist.findByIdAndUpdate(
        existing._id,
        locked || data.screening
          ? { $set: { ...fields, ...(data.screening && !locked ? { screening: data.screening } : {}) } }
          : { $set: fields, $unset: { screening: 1 } },
        { new: true },
      );

  if (!saved) {
    return NextResponse.json({ error: "We could not save your registration. Nothing was added to the list." }, { status: 500 });
  }

  const acknowledgment = locked
    ? "You are already on the free Bene-Watch Priority Access List. We kept your existing beta status and updated your contact details. This form does not enroll you in the beta or a paid subscription."
    : data.acknowledgment;

  const unsubscribeUrl = `${appUrl()}/priority-access/unsubscribe?token=${unsubscribeToken}`;
  const { html, text } = renderEmail({
    heading: "Priority Access List",
    preheader: "Your Bene-Watch Priority Access registration",
    tone: "info",
    paragraphs: [
      data.name ? `Hello ${data.name},` : "Hello,",
      acknowledgment,
      `Reference: ${reference}`,
      "Joining is free. No account, paid subscription, or charge was created.",
      data.marketingOptIn
        ? `To stop optional marketing, open ${unsubscribeUrl}. Messages about subscription availability are separate.`
        : "We will use this address for Priority Access messages about subscription availability. Optional marketing was not selected.",
      "To ask for deletion, email frank@bene-watch.com. Do not send benefit records, case numbers, or bank details.",
    ],
  });
  sendEmail({
    to: data.email,
    subject: "Bene-Watch Priority Access List",
    html,
    text,
  }).catch(() => {});

  const screening = data.screening;
  notifyLead(`Priority Access registration — ${reference}`, [
    `${data.name || "(no name)"} <${data.email}>`,
    `Signed the beta agreement as: ${data.signature}`,
    `Beta interest: ${data.betaInterest}. Status stored: ${betaStatus}.`,
    data.zipOrCounty ? `ZIP or county: ${data.zipOrCounty}` : "No ZIP or county.",
    data.programInterests.length ? `List interests: ${data.programInterests.join(", ")}` : "No list interests.",
    screening
      ? `Screening: role ${screening.role}; benefits ${screening.benefits.join(", ")}; work ${screening.work}; events ${screening.events.join(", ")}; bank-test interest ${screening.financialAlertInterest}; check-in ${screening.feedbackCommitment}.`
      : "No screening answers stored.",
    "This is not beta acceptance and not a paid subscription.",
  ]).catch(() => {});

  return NextResponse.json({ ok: true, acknowledgment, reference }, { status: existing ? 200 : 201 });
}
