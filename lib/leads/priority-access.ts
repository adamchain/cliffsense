import { z } from "zod";
import {
  BETA_AGREEMENT_ACK_IDS,
  BETA_AGREEMENT_CAPACITIES,
  BETA_AGREEMENT_VERSION,
  type BetaAgreementCapacity,
} from "@/lib/legal/beta-participant-agreement";

const capacityIds = BETA_AGREEMENT_CAPACITIES.map((item) => item.id) as [
  BetaAgreementCapacity,
  ...BetaAgreementCapacity[],
];

/** The December 5, 2026 Beta Participant Agreement signed with each registration. */
export const PRIORITY_ACCESS_NOTICE_VERSION = BETA_AGREEMENT_VERSION;

export const BENEFIT_OPTIONS = [
  { id: "medicaid", label: "Non-MAGI Medicaid" },
  { id: "medicaid_expansion", label: "MAGI Medicaid Expansion" },
  { id: "waiver", label: "Medicaid waiver" },
  { id: "mawd", label: "MAWD" },
  { id: "snap", label: "SNAP" },
  { id: "ssi", label: "SSI" },
  { id: "ssdi_dac", label: "SSDI / DAC" },
  { id: "msp_qmb", label: "Medicare Savings Programs / QMB" },
  { id: "other", label: "Other" },
] as const;

export const ROLE_OPTIONS = [
  { id: "self", label: "I manage my own benefits" },
  { id: "caregiver", label: "I am an authorized caregiver or representative" },
  { id: "family_unestablished", label: "I help a family member but my authority is not yet established" },
] as const;

export const WORK_OPTIONS = [
  { id: "wages", label: "Beneficiary currently receives wages" },
  { id: "expects_change", label: "Expects new work, a raise, or an hours change" },
  { id: "not_working", label: "Not working" },
  { id: "unsure", label: "Not sure / prefer not to say" },
] as const;

export const EVENT_OPTIONS = [
  { id: "renewal", label: "Renewal or recertification" },
  { id: "notice", label: "Reporting or verification notice" },
  { id: "financial_change", label: "Pay, hours, or other financial change" },
  { id: "unusual_deposit", label: "Unusual bank deposit or transfer" },
  { id: "caregiver_transition", label: "Caregiver transition" },
  { id: "none", label: "No expected event" },
  { id: "unsure", label: "Unsure" },
] as const;

export const TRI_OPTIONS = [
  { id: "yes", label: "Yes" },
  { id: "maybe", label: "Maybe" },
  { id: "no", label: "No" },
] as const;

const benefitIds = BENEFIT_OPTIONS.map((o) => o.id) as [
  (typeof BENEFIT_OPTIONS)[number]["id"],
  ...(typeof BENEFIT_OPTIONS)[number]["id"][],
];
const roleIds = ROLE_OPTIONS.map((o) => o.id) as [
  (typeof ROLE_OPTIONS)[number]["id"],
  ...(typeof ROLE_OPTIONS)[number]["id"][],
];
const workIds = WORK_OPTIONS.map((o) => o.id) as [
  (typeof WORK_OPTIONS)[number]["id"],
  ...(typeof WORK_OPTIONS)[number]["id"][],
];
const eventIds = EVENT_OPTIONS.map((o) => o.id) as [
  (typeof EVENT_OPTIONS)[number]["id"],
  ...(typeof EVENT_OPTIONS)[number]["id"][],
];
const triIds = TRI_OPTIONS.map((o) => o.id) as [
  (typeof TRI_OPTIONS)[number]["id"],
  ...(typeof TRI_OPTIONS)[number]["id"][],
];

const STREET_ADDRESS =
  /\b(street|avenue|ave|road|drive|lane|boulevard|blvd|court|apartment|apt|suite|p\.?o\.?\s*box)\b/i;

/** ZIP or county only. A street address is more than this registration should hold. */
export function looksLikeStreetAddress(value: string): boolean {
  const v = value.trim();
  if (!v) return false;
  if (/[\r\n]/.test(v)) return true;
  return /\d/.test(v) && STREET_ADDRESS.test(v);
}

const screeningSchema = z.object({
  role: z.enum(roleIds),
  adult: z.literal(true),
  benefits: z.array(z.enum(benefitIds)).min(1),
  work: z.enum(workIds),
  events: z.array(z.enum(eventIds)).min(1),
  financialAlertInterest: z.enum(triIds),
  feedbackCommitment: z.enum(triIds),
});

export type ScreeningAnswers = z.infer<typeof screeningSchema>;

const inputSchema = z.object({
  email: z.string().trim().email().max(254),
  name: z.string().trim().max(120).optional().default(""),
  zipOrCounty: z.string().trim().max(80).optional().default(""),
  programInterests: z.array(z.enum(benefitIds)).max(BENEFIT_OPTIONS.length).optional().default([]),
  betaInterest: z.enum(["yes", "possibly", "no"]).optional().default("no"),
  screening: z.unknown().optional(),
  signature: z.string().trim().min(2).max(120),
  capacity: z.enum(capacityIds),
  acknowledgments: z.array(z.string()),
  marketingOptIn: z.boolean().optional().default(false),
  referral: z.string().trim().max(120).optional().default(""),
  companyWebsite: z.string().max(200).optional().default(""),
});

export type BetaInterest = "yes" | "possibly" | "no";

export type PriorityAccessRecord = {
  email: string;
  name: string;
  signature: string;
  capacity: BetaAgreementCapacity;
  acknowledgments: string[];
  zipOrCounty: string;
  programInterests: ScreeningAnswers["benefits"];
  betaInterest: BetaInterest;
  screening: ScreeningAnswers | null;
  marketingOptIn: boolean;
  referral: string;
  privacyVersion: string;
  subscriptionStatus: "interested";
  betaStatus: "screening" | "info_requested" | "updates_only";
  acknowledgment: string;
};

export type PriorityAccessParse =
  | { ok: true; spam: true }
  | { ok: true; spam: false; data: PriorityAccessRecord }
  | { ok: false; error: string };

function acknowledgmentFor(interest: BetaInterest): string {
  if (interest === "yes") {
    return "You are on the free Bene-Watch Priority Access List, and we have received your request to be considered for beta testing. The beta has limited places and participants are selected based on current testing needs. You have not been enrolled in the beta or a paid subscription. We will contact you if an appropriate place becomes available; no payment information is required.";
  }
  if (interest === "possibly") {
    return "You are on the free Bene-Watch Priority Access List. We will send more information about the limited beta. You have not been enrolled in the beta or a paid subscription, and this choice does not start a beta application. No payment information is required.";
  }
  return "You are on the free Bene-Watch Priority Access List for subscription updates. You have not been enrolled in the beta or a paid subscription. No payment information is required.";
}

export function parsePriorityAccess(input: unknown): PriorityAccessParse {
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Check the email address, the beta choice, and type your name to sign." };
  }
  const value = parsed.data;
  if (value.companyWebsite.trim()) {
    return { ok: true, spam: true };
  }
  if (value.zipOrCounty && looksLikeStreetAddress(value.zipOrCounty)) {
    return { ok: false, error: "Enter a ZIP code or county only, not a street address." };
  }
  if (!BETA_AGREEMENT_ACK_IDS.every((id) => value.acknowledgments.includes(id))) {
    return { ok: false, error: "Check each acknowledgment before you sign." };
  }

  let screening: ScreeningAnswers | null = null;
  if (value.betaInterest === "yes") {
    if (!value.zipOrCounty) {
      return { ok: false, error: "A Pennsylvania ZIP code or county is required to be considered for the beta." };
    }
    const screened = screeningSchema.safeParse(value.screening);
    if (!screened.success) {
      return {
        ok: false,
        error: "Answer all seven beta questions. You must be at least 18 to apply.",
      };
    }
    screening = screened.data;
  }

  const betaStatus =
    value.betaInterest === "yes"
      ? "screening"
      : value.betaInterest === "possibly"
        ? "info_requested"
        : "updates_only";

  return {
    ok: true,
    spam: false,
    data: {
      email: value.email.toLowerCase(),
      name: value.name || value.signature,
      signature: value.signature,
      capacity: value.capacity,
      acknowledgments: [...BETA_AGREEMENT_ACK_IDS],
      zipOrCounty: value.zipOrCounty,
      programInterests: value.programInterests,
      betaInterest: value.betaInterest,
      screening,
      marketingOptIn: value.marketingOptIn,
      referral: value.referral,
      privacyVersion: PRIORITY_ACCESS_NOTICE_VERSION,
      subscriptionStatus: "interested",
      betaStatus,
      acknowledgment: acknowledgmentFor(value.betaInterest),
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
