import { z } from "zod";

/**
 * Beta interest form (December 10, 2026 process).
 * Families send contact details and two screening answers only. No signature,
 * agreement or benefit records are collected here. Staff select households,
 * then send the Beta Participant Agreement by invitation.
 */
export const PRIORITY_ACCESS_NOTICE_VERSION = "interest-2026-12-10";

export const CONTACT_PREFERENCES = [
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
] as const;

export const INTEREST_ROLES = [
  { id: "beneficiary", label: "A beneficiary" },
  { id: "caregiver", label: "A caregiver or helper" },
  { id: "both", label: "Both" },
] as const;

export type ContactPreference = (typeof CONTACT_PREFERENCES)[number]["id"];
export type InterestRole = (typeof INTEREST_ROLES)[number]["id"];

const PHONE_DIGITS = /^\+?1?\d{10}$/;

/** Ten digits (US), with or without punctuation or a leading +1. */
export function normalizePhone(value: string): string | null {
  const digits = value.replace(/[\s().-]/g, "");
  if (!PHONE_DIGITS.test(digits)) return null;
  const ten = digits.replace(/^\+?1?(?=\d{10}$)/, "");
  return `${ten.slice(0, 3)}-${ten.slice(3, 6)}-${ten.slice(6)}`;
}

const inputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  contactPreference: z.enum(["email", "phone"]),
  email: z.string().trim().max(254).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  paResident: z.enum(["yes", "no"]),
  interestRole: z.enum(["beneficiary", "caregiver", "both"]),
  referral: z.string().trim().max(120).optional().default(""),
  companyWebsite: z.string().max(200).optional().default(""),
});

export type PriorityAccessRecord = {
  name: string;
  email: string;
  phone: string;
  contactPreference: ContactPreference;
  paResident: "yes" | "no";
  interestRole: InterestRole;
  referral: string;
  betaInterest: "yes";
  betaStatus: "screening";
  subscriptionStatus: "interested";
  privacyVersion: string;
  acknowledgment: string;
};

export type PriorityAccessParse =
  | { ok: true; spam: true }
  | { ok: true; spam: false; data: PriorityAccessRecord }
  | { ok: false; error: string };

export const INTEREST_ACKNOWLEDGMENT =
  "Thank you. We received your request to be considered for the Bene-Watch Pennsylvania beta. Places are limited. If we can offer your household a place, we will contact you to review the agreement and a check-in schedule that works for you before you decide whether to join. Nothing has been signed and no account was created. Please do not send benefit records until you enroll.";

export function parsePriorityAccess(input: unknown): PriorityAccessParse {
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Enter your name, how to reach you, whether the beneficiary lives in Pennsylvania, and how you are interested.",
    };
  }
  const value = parsed.data;
  if (value.companyWebsite.trim()) return { ok: true, spam: true };

  let email = "";
  let phone = "";
  if (value.email) {
    const checked = z.string().email().safeParse(value.email);
    if (!checked.success) return { ok: false, error: "Enter a valid email address." };
    email = checked.data.toLowerCase();
  }
  if (value.phone) {
    const normalized = normalizePhone(value.phone);
    if (!normalized) return { ok: false, error: "Enter a 10-digit phone number." };
    phone = normalized;
  }
  if (value.contactPreference === "email" && !email) {
    return { ok: false, error: "Enter your email address, or choose phone." };
  }
  if (value.contactPreference === "phone" && !phone) {
    return { ok: false, error: "Enter your phone number, or choose email." };
  }

  return {
    ok: true,
    spam: false,
    data: {
      name: value.name,
      email,
      phone,
      contactPreference: value.contactPreference,
      paResident: value.paResident,
      interestRole: value.interestRole,
      referral: value.referral,
      betaInterest: "yes",
      betaStatus: "screening",
      subscriptionStatus: "interested",
      privacyVersion: PRIORITY_ACCESS_NOTICE_VERSION,
      acknowledgment: INTEREST_ACKNOWLEDGMENT,
    },
  };
}

/** Statuses a later registration must not overwrite. Selection stays a human step. */
export const LOCKED_BETA_STATUSES = [
  "shortlisted",
  "invited",
  "consented",
  "enrolled",
  "closed",
  "not_selected",
] as const;

export function betaStatusAfterResubmit(
  current: string | null | undefined,
  next: PriorityAccessRecord["betaStatus"],
): string {
  if (current && (LOCKED_BETA_STATUSES as readonly string[]).includes(current)) return current;
  return next;
}
