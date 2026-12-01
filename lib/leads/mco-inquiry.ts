import { z } from "zod";

export const MCO_NOTICE_VERSION = "2026-11-23";

export const ORG_TYPES = [
  { id: "medicaid_mco", label: "Medicaid MCO" },
  { id: "chc", label: "Community HealthChoices plan" },
  { id: "health_system", label: "Health system" },
  { id: "nonprofit", label: "Nonprofit" },
  { id: "law_firm", label: "Law firm" },
  { id: "other", label: "Other" },
] as const;

export const CONTACT_ROLES = [
  { id: "decision_maker", label: "Organizational decision-maker" },
  { id: "pilot_lead", label: "Pilot lead" },
  { id: "advisor", label: "Advisor" },
] as const;

export const MCO_INTERESTS = [
  { id: "renewal", label: "Medicaid renewal and document follow-up" },
  { id: "financial_alerts", label: "Financial-change alerts (exploratory only)" },
  { id: "caregiver", label: "Caregiver continuity" },
  { id: "other", label: "Other" },
] as const;

export const CONTACT_METHODS = [
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "either", label: "Either" },
] as const;

const orgTypeIds = ORG_TYPES.map((o) => o.id) as [
  (typeof ORG_TYPES)[number]["id"],
  ...(typeof ORG_TYPES)[number]["id"][],
];
const roleIds = CONTACT_ROLES.map((o) => o.id) as [
  (typeof CONTACT_ROLES)[number]["id"],
  ...(typeof CONTACT_ROLES)[number]["id"][],
];
const interestIds = MCO_INTERESTS.map((o) => o.id) as [
  (typeof MCO_INTERESTS)[number]["id"],
  ...(typeof MCO_INTERESTS)[number]["id"][],
];
const methodIds = CONTACT_METHODS.map((o) => o.id) as [
  (typeof CONTACT_METHODS)[number]["id"],
  ...(typeof CONTACT_METHODS)[number]["id"][],
];

export const MCO_ACKNOWLEDGMENT =
  "Thank you for your interest in exploring a Bene-Watch institutional pilot. We have received your inquiry. A member of the team will review it and contact you about a possible discussion. This form does not enroll your organization in a pilot or create an agreement. Please do not reply with identifiable beneficiary or member records.";

const schema = z.object({
  organization: z.string().trim().min(2).max(160),
  orgType: z.enum(orgTypeIds),
  contactName: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  contactRole: z.enum(roleIds),
  interests: z.array(z.enum(interestIds)).min(1).max(MCO_INTERESTS.length),
  geography: z.string().trim().max(160).optional().default(""),
  population: z.string().trim().max(160).optional().default(""),
  cohortBand: z.string().trim().max(80).optional().default(""),
  note: z.string().trim().max(1000).optional().default(""),
  contactMethod: z.enum(methodIds).optional().default("email"),
  discussionWindow: z.string().trim().max(160).optional().default(""),
  privacyAccepted: z.literal(true),
  marketingOptIn: z.boolean().optional().default(false),
  referral: z.string().trim().max(120).optional().default(""),
  companyWebsite: z.string().max(200).optional().default(""),
});

export type McoInquiryRecord = Omit<z.infer<typeof schema>, "companyWebsite" | "privacyAccepted"> & {
  email: string;
  privacyVersion: string;
  stage: "received";
  acknowledgment: string;
};

export type McoInquiryParse =
  | { ok: true; spam: true }
  | { ok: true; spam: false; data: McoInquiryRecord }
  | { ok: false; error: string };

const MEMBER_RECORD =
  /\b(ssn|social security number|medicaid id|case number|diagnosis|member id|claim number|date of birth|dob)\b/i;

export function parseMcoInquiry(input: unknown): McoInquiryParse {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Organization, contact, work email, role, at least one interest, and the privacy acknowledgment are required.",
    };
  }
  const value = parsed.data;
  if (value.companyWebsite.trim()) return { ok: true, spam: true };
  const blob = [value.note, value.population, value.geography, value.organization].join("\n");
  if (MEMBER_RECORD.test(blob)) {
    return {
      ok: false,
      error: "Do not include member names, case numbers, claim identifiers, diagnoses, or other member records.",
    };
  }
  const { companyWebsite: _ignored, privacyAccepted: _accepted, ...rest } = value;
  return {
    ok: true,
    spam: false,
    data: {
      ...rest,
      email: value.email.toLowerCase(),
      privacyVersion: MCO_NOTICE_VERSION,
      stage: "received",
      acknowledgment: MCO_ACKNOWLEDGMENT,
    },
  };
}
