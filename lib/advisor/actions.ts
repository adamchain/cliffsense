/** Categories the advisor may write onto a bank transaction. */
export const USER_CATEGORIES = [
  "earned_income",
  "benefit_deposit",
  "other_income",
  "expense",
  "transfer",
  "unclear",
] as const;

export type UserCategory = (typeof USER_CATEGORIES)[number];

export function categoryLabel(key: string | null | undefined): string {
  if (key && key in CATEGORY_LABEL) return CATEGORY_LABEL[key as UserCategory];
  return key || CATEGORY_LABEL.unclear;
}

export const CATEGORY_LABEL: Record<UserCategory, string> = {
  earned_income: "Earned income (wages)",
  benefit_deposit: "Benefit deposit (unearned)",
  other_income: "Other income",
  expense: "Expense",
  transfer: "Transfer",
  unclear: "Uncategorized",
};

const CATEGORY_ALIASES: Record<string, UserCategory> = {
  earned_income: "earned_income",
  earned: "earned_income",
  wages: "earned_income",
  wage: "earned_income",
  payroll: "earned_income",
  "earned income": "earned_income",
  "earned income (wages)": "earned_income",
  benefit_deposit: "benefit_deposit",
  benefit: "benefit_deposit",
  unearned: "benefit_deposit",
  ssdi: "benefit_deposit",
  ssi: "benefit_deposit",
  "benefit deposit": "benefit_deposit",
  "benefit deposit (unearned)": "benefit_deposit",
  other_income: "other_income",
  other: "other_income",
  interest: "other_income",
  "other income": "other_income",
  expense: "expense",
  expenses: "expense",
  spending: "expense",
  transfer: "transfer",
  unclear: "unclear",
  uncategorized: "unclear",
};

export type TxCandidate = {
  id: string;
  date: string;
  name: string;
  merchantName: string;
  amountCents: number;
  userCategory: string;
};

export type TxPick =
  | { status: "chosen"; row: TxCandidate }
  | { status: "none" | "many"; message: string };

/** The advisor may act only when this user message asked for it or agreed. */
export function mayRunAdvisorAction(name: string, userText: string): boolean {
  const text = userText.trim();
  if (!text) return false;
  if (name === "recategorize_transaction") {
    return (
      userAgreed(text) ||
      /\bcategori[sz]e|\brecategori[sz]e|\bre-categori[sz]e|\bchange (the |its )?category|\bmark (this|that|it)\b|\bcount (this|that|it) as\b/i.test(
        text,
      )
    );
  }
  if (name === "schedule_email_reminder") {
    return userAgreed(text) || /\b(remind me|email me|e-mail me|send me (a |an )?(reminder|email))\b/i.test(text);
  }
  if (name === "send_email") {
    if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text)) return true;
    if (/\b(e-?mail|write to|message)\s+(?!me\b)[a-z]/i.test(text)) return true;
    return userAgreed(text);
  }
  return false;
}

const EMAIL_ADDRESS = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmailAddress(value: string): string | null {
  const email = value.trim().toLowerCase();
  if (email.length > 200 || !EMAIL_ADDRESS.test(email)) return null;
  return email;
}

function userAgreed(text: string): boolean {
  const t = text.trim().toLowerCase();
  if (
    t.length <= 80 &&
    /^(yes|yeah|yep|yup|sure|ok|okay|do it|go ahead|confirm|sounds good|that works|please do)\b/.test(t)
  ) {
    return true;
  }
  return /\b(go ahead|please do|do that|set that up)\b/i.test(text);
}

export function normalizeUserCategory(value: string): UserCategory | null {
  const key = value.trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  const underscored = key.replace(/ /g, "_");
  return CATEGORY_ALIASES[key] ?? CATEGORY_ALIASES[underscored] ?? null;
}

/** Absolute cents from a dollar amount the user or the model typed. */
export function parseAmountToCents(value: string): number | null {
  const cleaned = value.trim().replace(/[$,\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const [whole, frac = ""] = cleaned.split(".");
  const cents = Number(whole) * 100 + Number(frac.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents)) return null;
  return cents;
}

export function pickTransaction(rows: TxCandidate[], input: {
  transactionId?: string;
  query?: string;
  date?: string;
  amount?: string;
  now?: Date;
}): TxPick {
  const id = input.transactionId?.trim();
  if (id) {
    const row = rows.find((r) => r.id.toLowerCase() === id.toLowerCase());
    if (!row) return { status: "none", message: "That transaction is not on this account." };
    return { status: "chosen", row };
  }

  const tokens = (input.query ?? "")
    .toLowerCase()
    .split(/[^a-z0-9.]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 || /\d/.test(t));
  if (tokens.length === 0) {
    return { status: "none", message: "Name the transaction to categorize (the description, date, or amount)." };
  }

  let matches = rows.filter((row) => {
    const hay = `${row.merchantName} ${row.name}`.toLowerCase();
    return tokens.every((token) => hay.includes(token));
  });

  const date = input.date?.trim();
  if (date) {
    const iso = normalizeTransactionDate(date, input.now ?? new Date());
    if (!iso) return { status: "none", message: "Use a date like 2026-11-05 or Nov 5." };
    matches = matches.filter((row) => row.date === iso);
  }

  if (input.amount?.trim()) {
    const cents = parseAmountToCents(input.amount);
    if (cents == null) return { status: "none", message: "Use a dollar amount like 1200 or 45.20." };
    matches = matches.filter((row) => Math.abs(row.amountCents) === cents);
  }

  if (matches.length === 1) return { status: "chosen", row: matches[0] };
  if (matches.length === 0) {
    return { status: "none", message: "No transaction on this account matched that description." };
  }
  const listed = matches.slice(0, 5).map((row) => {
    const label = row.merchantName || row.name || "Transaction";
    return `${row.date} ${label} id ${row.id}`;
  });
  const extra = matches.length > 5 ? ` and ${matches.length - 5} more` : "";
  return {
    status: "many",
    message: `Several transactions match. Ask which one: ${listed.join("; ")}${extra}.`,
  };
}

export type ReminderWhen = { dueAt: Date; day: string };

/** One calendar day, emailed at 14:00 UTC (morning in the US). */
export function parseReminderWhen(input: string, now: Date): ReminderWhen | null {
  const raw = input.trim().toLowerCase().replace(/\s+/g, " ");
  const today = utcDay(now);
  let day: Date | null = null;

  const iso = raw.match(/^(\d{4}-\d{2}-\d{2})(?:t.*)?$/);
  if (iso) {
    day = dayFromIso(iso[1]);
  } else if (raw === "today" || raw === "later today" || raw === "this afternoon" || raw === "this evening") {
    const hour = raw === "today" ? 14 : raw === "this evening" ? 23 : 22;
    let dueAt = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), hour, 0, 0));
    if (dueAt.getTime() <= now.getTime()) dueAt = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    return { day: isoDay(dueAt), dueAt };
  } else if (raw === "tomorrow") {
    day = addUtcDays(today, 1);
  } else if (raw === "in a week" || raw === "next week" || raw === "in 1 week" || raw === "in one week") {
    day = addUtcDays(today, 7);
  } else {
    const rel = raw.match(/^in (\d{1,3}) (day|days|week|weeks)$/);
    if (rel) {
      const n = Number(rel[1]);
      const days = rel[2].startsWith("week") ? n * 7 : n;
      if (n >= 1) day = addUtcDays(today, days);
    }
  }

  if (!day || Number.isNaN(day.getTime())) return null;
  const latest = addUtcDays(today, 366);
  if (day.getTime() < today.getTime() || day.getTime() > latest.getTime()) return null;
  const dayIso = isoDay(day);
  return {
    day: dayIso,
    dueAt: new Date(`${dayIso}T14:00:00.000Z`),
  };
}

export function formatReminderDay(day: string): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

const MONTHS: Record<string, number> = {
  jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
  may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9, september: 9,
  oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
};

/** Calendar day for a tool date. "Nov 4" in December means November of this year. */
export function normalizeTransactionDate(input: string, now: Date): string | null {
  const raw = input.trim().toLowerCase().replace(/,/g, "").replace(/\./g, "").replace(/\s+/g, " ");
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return dayFromIso(raw) ? raw : null;

  let month: number | null = null;
  let dayNum: number | null = null;
  let year: number | null = null;
  const slash = raw.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
  const named = raw.match(/^([a-z]+)\s+(\d{1,2})(?:\s+(\d{4}))?$/);
  if (slash) {
    month = Number(slash[1]);
    dayNum = Number(slash[2]);
    if (slash[3]) year = Number(slash[3].length === 2 ? `20${slash[3]}` : slash[3]);
  } else if (named && MONTHS[named[1]]) {
    month = MONTHS[named[1]];
    dayNum = Number(named[2]);
    if (named[3]) year = Number(named[3]);
  } else {
    return null;
  }
  if (!month || !dayNum) return null;
  if (!year) {
    year = now.getUTCFullYear();
    const candidate = Date.UTC(year, month - 1, dayNum);
    const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    if (candidate > today) year -= 1;
  }
  return dayFromIso(`${year}-${String(month).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`)
    ? `${year}-${String(month).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`
    : null;
}

function utcDay(now: Date): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

function dayFromIso(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const day = new Date(Date.UTC(y, m - 1, d));
  if (day.getUTCFullYear() !== y || day.getUTCMonth() !== m - 1 || day.getUTCDate() !== d) return null;
  return day;
}

function addUtcDays(day: Date, days: number): Date {
  const next = new Date(day.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function isoDay(day: Date): string {
  const y = day.getUTCFullYear();
  const m = String(day.getUTCMonth() + 1).padStart(2, "0");
  const d = String(day.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const ADVISOR_TOOLS = [
  {
    name: "recategorize_transaction",
    description:
      "Change the category of one of the user's bank transactions in Bene-Watch. Call only when the user asked to categorize or recategorize a transaction, or agreed to a change you just offered. Do not call it while merely explaining their categories. If several transactions match, ask which one instead of guessing. Do not read the transaction id aloud.",
    input_schema: {
      type: "object",
      properties: {
        transactionId: {
          type: "string",
          description: "Id from the live account context, when you know the exact transaction.",
        },
        query: {
          type: "string",
          description: "Bank description, such as ACME FOOD STORES PAYROLL. Also accepted as description.",
        },
        description: {
          type: "string",
          description: "Same as query. The bank description.",
        },
        date: {
          type: "string",
          description: "The transaction date exactly as it appears, YYYY-MM-DD, or a phrase such as Nov 5. Do not shift the day.",
        },
        amount: {
          type: "string",
          description: "Dollar amount without a sign, such as 405.37.",
        },
        category: {
          type: "string",
          enum: [...USER_CATEGORIES],
          description: "Category to save. other_income is other income. Also accepted as new_category.",
        },
        new_category: {
          type: "string",
          description: "Same as category, in plain words or the enum.",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "schedule_email_reminder",
    description:
      "Create a one-off reminder email to the signed-in user only. Bene-Watch's existing reminder job sends it once on the due date. This does not create a repeating schedule and does not email anyone else. When a reminder would help, offer it in plain language first. Call this tool only after the user says yes, or when they ask you to remind them.",
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "What the email should remind them to do." },
        when: {
          type: "string",
          description: "The timing the user asked for, unchanged. Use later today, today, tomorrow, in 3 days, in a week, or YYYY-MM-DD. Do not replace later today with in a week.",
        },
        notes: { type: "string", description: "Optional extra line in the email." },
      },
      required: ["title", "when"],
    },
  },
  {
    name: "send_email",
    description:
      "Send an email now to someone else, at an address the user named. Use this when they ask you to email another person, even if the topic is not benefits. Do not use this for a reminder to the user. Write the subject and body they asked for. The message is sent from Bene-Watch, says who asked, and replies go to the user.",
    input_schema: {
      type: "object",
      properties: {
        to: { type: "string", description: "One recipient email address, such as frank@bene-watch.com." },
        subject: { type: "string", description: "Short subject line." },
        body: { type: "string", description: "The message, in the user's words. Do not add benefits advice." },
      },
      required: ["to", "subject", "body"],
    },
  },
] as const;
