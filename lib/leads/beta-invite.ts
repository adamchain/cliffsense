import { randomBytes } from "crypto";
import { z } from "zod";
import {
  BETA_AGREEMENT_ACK_IDS,
  BETA_AGREEMENT_CAPACITIES,
  PILOT_PLAN_FIELDS,
  type BetaAgreementCapacity,
  type PilotPlan,
} from "@/lib/legal/beta-participant-agreement";

/** Invitation links stay open long enough to review the plan with the family. */
export const BETA_INVITE_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function newBetaInviteToken(): string {
  return randomBytes(24).toString("hex");
}

/** Section 12 as staff entered it. Unknown keys are dropped; each answer is trimmed and capped. */
export function pilotPlanFromForm(read: (key: string) => unknown): PilotPlan {
  const plan: PilotPlan = {};
  for (const field of PILOT_PLAN_FIELDS) {
    const value = String(read(`plan_${field.id}`) ?? "").trim().slice(0, 1000);
    if (value) plan[field.id] = value;
  }
  return plan;
}

export function pilotPlanComplete(plan: PilotPlan): boolean {
  return PILOT_PLAN_FIELDS.every((field) => Boolean(plan[field.id]?.trim()));
}

export function pilotPlanLines(plan: PilotPlan): string[] {
  return PILOT_PLAN_FIELDS.map((field) => `${field.label}: ${plan[field.id]?.trim() || "—"}`);
}

const capacityIds = BETA_AGREEMENT_CAPACITIES.map((item) => item.id) as [
  BetaAgreementCapacity,
  ...BetaAgreementCapacity[],
];

const acceptSchema = z.object({
  token: z.string().min(10).max(200),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(200),
  signature: z.string().trim().min(2).max(120),
  capacity: z.enum(capacityIds),
  beneficiaryName: z.string().trim().max(120).optional().default(""),
  acknowledgments: z.array(z.string()),
});

export type BetaInviteAcceptance = z.infer<typeof acceptSchema>;

export function parseBetaInviteAcceptance(
  input: unknown,
): { ok: true; data: BetaInviteAcceptance } | { ok: false; error: string } {
  const parsed = acceptSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Enter your email, a password of at least 8 characters, your signing capacity, and type your full legal name.",
    };
  }
  const data = parsed.data;
  if (!BETA_AGREEMENT_ACK_IDS.every((id) => data.acknowledgments.includes(id))) {
    return { ok: false, error: "Check each acknowledgment before you sign." };
  }
  if (data.capacity === "authorized_representative" && !data.beneficiaryName) {
    return { ok: false, error: "Enter the beneficiary’s name when you sign as an authorized representative." };
  }
  return { ok: true, data: { ...data, email: data.email.toLowerCase(), acknowledgments: [...BETA_AGREEMENT_ACK_IDS] } };
}
