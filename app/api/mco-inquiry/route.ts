import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import InstitutionalInquiry from "@/lib/db/models/InstitutionalInquiry";
import { appUrl, sendEmail } from "@/lib/email/mailer";
import { renderEmail } from "@/lib/email/template";
import { MCO_NOTICE_VERSION, parseMcoInquiry } from "@/lib/leads/mco-inquiry";
import { notifyLead } from "@/lib/leads/notify";
import { enforceRateLimit } from "@/lib/security/rate-limit";

const OPEN_STAGES = new Set(["received", "acknowledged"]);

export async function POST(req: Request) {
  const limited = enforceRateLimit(req, "mco-inquiry", 8, 15 * 60 * 1000);
  if (limited) return limited;

  const parsed = parseMcoInquiry(await req.json().catch(() => ({})));
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  if (parsed.spam) {
    return NextResponse.json({
      ok: true,
      acknowledgment: "Thanks. If this was a real inquiry, check the form and submit it again.",
    });
  }

  const data = parsed.data;
  await connectDB();
  const existing = await InstitutionalInquiry.findOne({
    email: data.email,
    organization: data.organization,
  }).sort({ createdAt: -1 });
  const keepStage = existing && !OPEN_STAGES.has(existing.stage);
  const reference = existing?.reference || `MCO-${randomBytes(4).toString("hex").toUpperCase()}`;
  const fields = {
    reference,
    organization: data.organization,
    orgType: data.orgType,
    contactName: data.contactName,
    title: data.title,
    email: data.email,
    phone: data.phone,
    contactRole: data.contactRole,
    interests: data.interests,
    geography: data.geography,
    population: data.population,
    cohortBand: data.cohortBand,
    note: data.note,
    contactMethod: data.contactMethod,
    discussionWindow: data.discussionWindow,
    marketingOptIn: data.marketingOptIn,
    privacyVersion: MCO_NOTICE_VERSION,
    referral: data.referral,
    stage: keepStage ? existing.stage : "received",
  };

  const saved = existing
    ? await InstitutionalInquiry.findByIdAndUpdate(existing._id, fields, { new: true })
    : await InstitutionalInquiry.create(fields);

  if (!saved) {
    return NextResponse.json(
      { error: "We could not save your inquiry. Nothing was submitted." },
      { status: 500 },
    );
  }

  const { html, text } = renderEmail({
    heading: "MCO pilot inquiry received",
    preheader: "We received your Bene-Watch institutional inquiry",
    tone: "info",
    paragraphs: [
      `Hello ${data.contactName},`,
      data.acknowledgment,
      `Reference: ${reference}`,
      "Please do not reply with identifiable beneficiary or member records.",
      `Questions: ${appUrl()}/contact`,
    ],
  });
  sendEmail({
    to: data.email,
    subject: "Bene-Watch — MCO pilot inquiry received",
    html,
    text,
  }).catch(() => {});

  notifyLead(`MCO Pilot Inquiry — ${data.organization}`, [
    `${data.contactName}, ${data.title} <${data.email}>`,
    `Organization: ${data.organization} (${data.orgType}). Role: ${data.contactRole}.`,
    `Interests: ${data.interests.join(", ")}.`,
    data.note ? `Note: ${data.note}` : "No note.",
    `Reference ${reference}. Stage: ${fields.stage}. This is not a pilot agreement.`,
  ]).catch(() => {});

  return NextResponse.json(
    { ok: true, acknowledgment: data.acknowledgment, reference },
    { status: existing ? 200 : 201 },
  );
}
