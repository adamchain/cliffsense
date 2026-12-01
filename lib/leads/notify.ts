import { renderEmail } from "@/lib/email/template";
import { sendEmail } from "@/lib/email/mailer";

function recipients(): { to: string; cc?: string } {
  const to = process.env.LEAD_NOTIFY_EMAIL?.trim() || "frank@bene-watch.com";
  const cc = process.env.LEAD_NOTIFY_CC?.trim() || "adam@bene-watch.com";
  return cc && cc.toLowerCase() !== to.toLowerCase() ? { to, cc } : { to };
}

export async function notifyLead(subject: string, paragraphs: string[]): Promise<void> {
  const { html, text } = renderEmail({
    heading: subject,
    preheader: subject,
    tone: "info",
    paragraphs,
  });
  const { to, cc } = recipients();
  await sendEmail({ to, cc, subject, html, text });
}
