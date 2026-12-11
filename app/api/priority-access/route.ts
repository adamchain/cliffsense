import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import Waitlist from "@/lib/db/models/Waitlist";
import { sendEmail } from "@/lib/email/mailer";
import { renderEmail } from "@/lib/email/template";
import { betaStatusAfterResubmit, parsePriorityAccess } from "@/lib/leads/priority-access";
import { notifyLead } from "@/lib/leads/notify";
import { enforceRateLimit } from "@/lib/security/rate-limit";

const ROLE_LABEL: Record<string, string> = {
  beneficiary: "beneficiary",
  caregiver: "caregiver or helper",
  both: "beneficiary and caregiver",
};

/** Beta interest form. Saves contact and screening answers only; no agreement, account or records. */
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
      acknowledgment: "Thanks. If this was a real request, check the form and submit it again.",
    });
  }

  const data = parsed.data;
  await connectDB();
  const match = data.email ? { email: data.email } : { phone: data.phone };
  const existing = await Waitlist.findOne(match).sort({ createdAt: -1 });
  const betaStatus = betaStatusAfterResubmit(existing?.betaStatus, data.betaStatus);
  const reference = existing?.reference || `PA-${randomBytes(4).toString("hex").toUpperCase()}`;
  const unsubscribeToken = existing?.unsubscribeToken || randomBytes(24).toString("hex");

  const fields = {
    name: data.name,
    email: data.email || existing?.email || "",
    phone: data.phone || existing?.phone || "",
    contactPreference: data.contactPreference,
    paResident: data.paResident,
    interestRole: data.interestRole,
    betaInterest: data.betaInterest,
    betaStatus,
    subscriptionStatus: existing?.subscriptionStatus || data.subscriptionStatus,
    privacyVersion: data.privacyVersion,
    privacyAcceptedAt: new Date(),
    referral: data.referral || existing?.referral || "",
    reference,
    unsubscribeToken,
  };

  const saved = existing
    ? await Waitlist.findByIdAndUpdate(existing._id, { $set: fields }, { new: true })
    : await Waitlist.create(fields);
  if (!saved) {
    return NextResponse.json({ error: "We could not save your request. Please try again." }, { status: 500 });
  }

  const locked = betaStatus !== data.betaStatus;
  const acknowledgment = locked
    ? "We already have your request and updated your contact details. Your place in the selection process has not changed."
    : data.acknowledgment;

  if (data.email) {
    const { html, text } = renderEmail({
      heading: "Bene-Watch beta interest",
      preheader: "We received your request to be considered for the Pennsylvania beta",
      tone: "info",
      paragraphs: [
        `Hello ${data.name},`,
        acknowledgment,
        "The pilot lasts about 90 days. If selected, you’ll be asked to check in during the first week and about every two weeks afterward, and to share relevant benefit notices and updates through a secure channel. Around days 30 and 90, we’ll also ask what worked and what was difficult.",
        `Reference: ${reference}`,
        "To withdraw your request, email frank@bene-watch.com. Do not send benefit records, case numbers, or bank details by email.",
      ],
    });
    sendEmail({ to: data.email, subject: "Bene-Watch beta interest received", html, text }).catch(() => {});
  }

  notifyLead(`Beta interest form — ${reference}`, [
    `${data.name}`,
    `Prefers ${data.contactPreference}. Email: ${data.email || "—"}. Phone: ${data.phone || "—"}.`,
    `Beneficiary lives in Pennsylvania: ${data.paResident}.`,
    `Interested as: ${ROLE_LABEL[data.interestRole] ?? data.interestRole}.`,
    `Status stored: ${betaStatus}.`,
    "Select or decline in Admin → Priority Access. Send the agreement only after selection.",
  ]).catch(() => {});

  return NextResponse.json({ ok: true, acknowledgment, reference }, { status: existing ? 200 : 201 });
}
