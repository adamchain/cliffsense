import type { Types } from "mongoose";
import { assertBeneficiaryWriteAccess } from "@/lib/beneficiaries/access";
import { logActivity } from "@/lib/activity/log-activity";
import Transaction from "@/lib/db/models/Transaction";
import Task from "@/lib/db/models/Task";
import User from "@/lib/db/models/User";
import { resolveRecipients } from "@/lib/email/recipients";
import { sendEmail } from "@/lib/email/mailer";
import { escapeHtml } from "@/lib/email/template";
import { formatSignedUsd } from "@/lib/format/money";
import { rateLimit } from "@/lib/security/rate-limit";
import { evaluateThresholdsForBeneficiary } from "@/lib/thresholds/evaluate-thresholds";
import {
  CATEGORY_LABEL,
  categoryLabel,
  formatReminderDay,
  mayRunAdvisorAction,
  normalizeEmailAddress,
  normalizeUserCategory,
  parseReminderWhen,
  pickTransaction,
  type TxCandidate,
  type UserCategory,
} from "@/lib/advisor/actions";

const ASK_FIRST =
  "Not done. Ask the user first, and call this tool only after they agree or directly ask for it.";

export async function performAdvisorAction(input: {
  name: string;
  raw: unknown;
  userId: string;
  beneficiaryId: Types.ObjectId | null;
  userText: string;
}): Promise<string> {
  if (!mayRunAdvisorAction(input.name, input.userText)) return ASK_FIRST;
  if (input.name === "send_email") return sendToSomeone(input.raw, input.userId);
  if (!input.beneficiaryId) return "Not done. No beneficiary profile is selected.";
  const allowed = await assertBeneficiaryWriteAccess(input.userId, input.beneficiaryId.toString());
  if (!allowed) return "Not done. You don't have permission to change this account.";

  if (input.name === "recategorize_transaction") {
    return recategorize(input.raw, input.userId, input.beneficiaryId);
  }
  if (input.name === "schedule_email_reminder") {
    return scheduleReminder(input.raw, input.userId, input.beneficiaryId);
  }
  return "Not done. That action is not available.";
}

async function recategorize(raw: unknown, userId: string, beneficiaryId: Types.ObjectId): Promise<string> {
  const body = asRecord(raw);
  const category = normalizeUserCategory(textField(body, "category", "new_category", "newCategory"));
  if (!category) {
    return "Not done. Category must be earned income, a benefit deposit, other income, an expense, a transfer, or uncategorized.";
  }

  const rows = await Transaction.find({ beneficiaryId })
    .select({ date: 1, name: 1, merchantName: 1, amountCents: 1, userCategory: 1 })
    .sort({ date: -1 })
    .limit(250)
    .lean();
  const candidates: TxCandidate[] = rows.map((row) => ({
    id: row._id.toString(),
    date: row.date,
    name: row.name ?? "",
    merchantName: row.merchantName ?? "",
    amountCents: row.amountCents,
    userCategory: row.userCategory ?? "unclear",
  }));
  const picked = pickTransaction(candidates, {
    transactionId: textField(body, "transactionId") || undefined,
    query: textField(body, "query", "description") || undefined,
    date: textField(body, "date") || undefined,
    amount: textField(body, "amount") || undefined,
  });
  if (picked.status !== "chosen") return `Not done. ${picked.message}`;

  const tx = await Transaction.findOne({ _id: picked.row.id, beneficiaryId });
  if (!tx) return "Not done. That transaction is not on this account.";
  const previous = (tx.userCategory || "unclear") as UserCategory;
  const label = tx.merchantName || tx.name || "Transaction";
  const amount = formatSignedUsd(tx.amountCents);
  if (previous === category) {
    return `Already categorized. ${tx.date} ${label} (${amount}) is already ${CATEGORY_LABEL[category]}. I left it.`;
  }

  tx.userCategory = category;
  tx.lastUserEditedAt = new Date();
  await tx.save();
  await logActivity({
    userId,
    beneficiaryId,
    category: "transaction",
    action: "transaction.recategorized",
    resourceType: "transaction",
    resourceId: tx._id.toString(),
    details: { from: previous, to: category, via: "advisor" },
  });
  try {
    await evaluateThresholdsForBeneficiary({ beneficiaryId, actorUserId: userId });
  } catch (error) {
    console.warn("evaluateThresholdsForBeneficiary after advisor recategorize", error);
  }
  const fromLabel = categoryLabel(previous);
  return `Recategorized ${tx.date} ${label} (${amount}) from ${fromLabel} to ${CATEGORY_LABEL[category]}.`;
}

async function scheduleReminder(raw: unknown, userId: string, beneficiaryId: Types.ObjectId): Promise<string> {
  const body = asRecord(raw);
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const when = typeof body.when === "string" ? body.when : "";
  const notes = typeof body.notes === "string" ? body.notes.trim().slice(0, 4000) : "";
  if (!title || title.length > 300) return "Not done. The reminder needs a short title.";
  const due = parseReminderWhen(when, new Date());
  if (!due) return "Not done. Use a date like 2026-12-11, or a phrase like \"in a week\".";

  const user = await User.findById(userId).select("email notificationPrefs").lean();
  const recipients = resolveRecipients(
    user?.email,
    user?.notificationPrefs as Parameters<typeof resolveRecipients>[1],
  );
  if (recipients.length === 0) {
    return "Not done. There is no email address on this account, so a reminder email cannot be sent.";
  }

  const dayStart = new Date(`${due.day}T00:00:00.000Z`);
  const dayEnd = new Date(`${due.day}T23:59:59.999Z`);
  const existing = await Task.findOne({
    beneficiaryId,
    createdByUserId: userId,
    kind: "reminder",
    status: "open",
    title,
    dueAt: { $gte: dayStart, $lte: dayEnd },
  })
    .select("_id")
    .lean();
  if (existing) {
    return `Already scheduled. An email reminder titled "${title}" is set for ${formatReminderDay(due.day)}.`;
  }

  const doc = await Task.create({
    beneficiaryId,
    createdByUserId: userId,
    kind: "reminder",
    title,
    notes,
    priority: "normal",
    status: "open",
    dueAt: due.dueAt,
    allDay: true,
    recurrence: null,
    linkedProgram: "",
    remindViaEmail: true,
  });
  await logActivity({
    userId,
    beneficiaryId,
    category: "task",
    action: "task.create",
    resourceType: "task",
    resourceId: doc._id.toString(),
    details: { kind: "reminder", via: "advisor", dueAt: due.dueAt.toISOString() },
  });
  return `Scheduled a one-off email reminder for ${formatReminderDay(due.day)}: "${title}". The reminder job sends it that day. It is also on Tasks. It does not repeat.`;
}

async function sendToSomeone(raw: unknown, userId: string): Promise<string> {
  const body = asRecord(raw);
  const to = normalizeEmailAddress(textField(body, "to", "email", "recipient"));
  if (!to) return "Not done. Include one email address, like frank@bene-watch.com.";
  const subject = textField(body, "subject").slice(0, 200);
  const message = textField(body, "body", "message", "text").slice(0, 4000);
  if (!subject || !message) return "Not done. The email needs a subject and a message.";

  const limited = rateLimit(`advisor-email:${userId}`, 8, 60 * 60 * 1000);
  if (!limited.ok) return "Not done. Too many emails were sent just now. Wait a bit and try again.";

  const user = await User.findById(userId).select("email name").lean();
  const fromEmail = user?.email?.trim().toLowerCase() || "";
  if (!fromEmail) return "Not done. This account has no email address to reply to.";
  const fromName = user?.name?.trim() || fromEmail;

  const paragraphs = message.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);
  const signoff = `Sent for ${fromName} (${fromEmail}) through Bene-Watch. Reply to this email to reach them.`;
  const text = `${paragraphs.join("\n\n")}\n\n— ${signoff}`;
  const html = [...paragraphs, signoff].map((part) => `<p>${escapeHtml(part)}</p>`).join("");
  const messageInput = { to, replyTo: fromEmail, subject, text, html };
  let result = await sendEmail({
    ...messageInput,
    cc: fromEmail === to ? undefined : fromEmail,
  });
  if (!result.ok && fromEmail !== to) result = await sendEmail(messageInput);
  if (!result.ok) return "Not done. The email could not be sent.";

  await logActivity({
    userId,
    category: "advisor",
    action: "advisor.email",
    details: { to, subject, skipped: Boolean(result.skipped) },
  });
  if (result.skipped) {
    return `The message to ${to} was accepted, but email delivery is not configured in this environment, so it was not actually sent.`;
  }
  return `Sent an email to ${to} with the subject "${subject}". A copy went to ${fromEmail}, and replies go there too.`;
}

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return value as Record<string, unknown>;
}

function textField(body: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = body[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}
