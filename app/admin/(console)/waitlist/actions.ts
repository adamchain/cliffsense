"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";
import { connectDB } from "@/lib/db/mongodb";
import Waitlist from "@/lib/db/models/Waitlist";
import { appUrl, sendEmail } from "@/lib/email/mailer";
import { renderEmail } from "@/lib/email/template";
import { BETA_INVITE_TTL_MS, newBetaInviteToken, pilotPlanFromForm } from "@/lib/leads/beta-invite";

const BETA_STATUSES = [
  "",
  "updates_only",
  "info_requested",
  "screening",
  "shortlisted",
  "invited",
  "consented",
  "enrolled",
  "not_selected",
  "closed",
] as const;

export async function setHouseholdBetaStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const betaStatus = String(formData.get("betaStatus") ?? "");
  if (!BETA_STATUSES.includes(betaStatus as (typeof BETA_STATUSES)[number])) return;
  await connectDB();
  await Waitlist.findByIdAndUpdate(id, { betaStatus });
  revalidatePath("/admin/waitlist");
}

export async function deleteHouseholdLead(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await connectDB();
  await Waitlist.findByIdAndDelete(id);
  revalidatePath("/admin/waitlist");
}

/**
 * Offer a selected household a beta place. Saves the Section 12 plan agreed with
 * the family, opens a signing link, and emails it when the family gave an email.
 * The family signs once from that link; nothing is signed here.
 */
export async function sendBetaInvitation(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const plan = pilotPlanFromForm((key) => formData.get(key));
  await connectDB();
  const entry = await Waitlist.findById(id);
  if (!entry || entry.agreementSignedAt) return;

  const reuse = entry.betaInvite && !entry.betaInvite.usedAt && entry.betaInvite.expiresAt.getTime() > Date.now();
  const token = reuse ? entry.betaInvite!.token : newBetaInviteToken();
  const now = new Date();
  entry.set("betaInvite", {
    token,
    plan,
    invitedAt: now,
    expiresAt: new Date(now.getTime() + BETA_INVITE_TTL_MS),
    usedAt: null,
  });
  entry.betaStatus = "invited";
  await entry.save();

  if (formData.get("sendEmail") === "on" && entry.email) {
    const link = `${appUrl()}/beta-invite/${token}`;
    const { html, text } = renderEmail({
      heading: "Your place in the Bene-Watch beta",
      preheader: "Review your pilot plan and the agreement",
      tone: "info",
      paragraphs: [
        entry.name ? `Hello ${entry.name},` : "Hello,",
        "We’re offering your household a place in the Bene-Watch Pennsylvania beta. The pilot lasts about 90 days.",
        "Use the link below to review the Beta Participant Agreement and the pilot plan we discussed (Section 12). If it looks right, sign once at the end and create your sign-in. You’ll get a copy by email.",
        "You don’t have to join. If anything in the plan needs to change, reply or call us before you sign.",
        "Please don’t send benefit records yet. After you sign, your Benefit Monitor will send your first appointment and how to share records securely.",
      ],
      cta: { label: "Review and sign", url: link },
    });
    await sendEmail({ to: entry.email, subject: "Your invitation to the Bene-Watch beta", html, text }).catch(() => {});
  }
  revalidatePath("/admin/waitlist");
}
