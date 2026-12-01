import {
  countableEarnedAfterExclusionsCents,
  type MonthlyIncomeBreakdown,
} from "@/lib/thresholds/metrics";

/**
 * 2026 full Extra Help, individual. The November 17 guardrail states the annual
 * income limit as $23,940. $1,995 is that amount divided by 12, used only when a
 * monthly comparison is required. $2,015 and $24,180 are not the 2026 limit.
 * A couple income limit was not stated in that guardrail and is not stored here.
 */
export const EXTRA_HELP_ANNUAL_ONE_CENTS = 23940_00;
const EXTRA_HELP_INCOME_ONE_CENTS = 1995_00;

/** Resources must be below these amounts. The figures include the burial allowance. */
const EXTRA_HELP_RESOURCE_ONE_CENTS = 18090_00;
const EXTRA_HELP_RESOURCE_COUPLE_CENTS = 36100_00;

export function extraHelpIncomeLimitCents(householdSize: number): number | null {
  if (householdSize >= 2) return null;
  return EXTRA_HELP_INCOME_ONE_CENTS;
}

export function extraHelpResourceLimitCents(householdSize: number): number {
  return householdSize >= 2 ? EXTRA_HELP_RESOURCE_COUPLE_CENTS : EXTRA_HELP_RESOURCE_ONE_CENTS;
}

/**
 * Income before the $20 disregard. The published limit already includes that $20,
 * so this figure must not subtract it again. Earned income still gets the $65 exclusion, IRWE, and one-half.
 */
export function extraHelpIncomeBeforeGeneralExclusionCents(
  b: MonthlyIncomeBreakdown,
  options?: { irweCents?: number },
): number {
  const unearned = Math.max(0, b.benefitCents + b.otherCents);
  const earned = countableEarnedAfterExclusionsCents(b.earnedGrossCents, {
    irweCents: options?.irweCents,
  });
  return unearned + earned;
}

/** Medicaid, a Medicare Savings Program, or SSI makes Extra Help automatic. */
export function extraHelpIsAutomatic(programs: string[]): boolean {
  const keys = programs.map((p) => p.toUpperCase());
  return keys.some(
    (p) =>
      p === "SSI" ||
      p === "QMB" ||
      p === "MEDICAID" ||
      p === "MEDICAIDABD" ||
      p === "MEDICAIDMAGI" ||
      p === "MEDICAIDWAIVER" ||
      p === "MAWD",
  );
}

/** Important when income reaches the limit. The person must be below it. */
export function extraHelpIncomeAlert(cents: number, limitCents: number): "warning" | "breach" | null {
  if (cents >= limitCents) return "breach";
  if (cents >= Math.floor(limitCents * 0.85)) return "warning";
  return null;
}

/** Important when resources reach the limit. The person must be below it. */
export function extraHelpResourceAlert(cents: number, limitCents: number): "warning" | "breach" | null {
  if (cents >= limitCents) return "breach";
  if (cents >= Math.floor(limitCents * 0.85)) return "warning";
  return null;
}
