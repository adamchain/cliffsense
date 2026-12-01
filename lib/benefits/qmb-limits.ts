import { dacBenefitCentsToExclude } from "@/lib/benefits/ssi";
import {
  countableEarnedAfterExclusionsCents,
  type MonthlyIncomeBreakdown,
} from "@/lib/thresholds/metrics";

/** 2026 QMB income. These amounts are 100% of the poverty guideline plus the $20 disregard. */
const QMB_INCOME_ONE_CENTS = 1350_00;
const QMB_INCOME_COUPLE_CENTS = 1824_00;

/** 2026 QMB resources. Exactly at the limit still qualifies. */
const QMB_RESOURCE_ONE_CENTS = 9950_00;
const QMB_RESOURCE_COUPLE_CENTS = 14910_00;

export function qmbIncomeLimitCents(householdSize: number): number {
  return householdSize >= 2 ? QMB_INCOME_COUPLE_CENTS : QMB_INCOME_ONE_CENTS;
}

export function qmbResourceLimitCents(householdSize: number): number {
  return householdSize >= 2 ? QMB_RESOURCE_COUPLE_CENTS : QMB_RESOURCE_ONE_CENTS;
}

/**
 * Income for the QMB test before the $20 disregard.
 * The published limit already includes that $20, so this figure must not subtract it again.
 * Earned income follows 55 Pa. Code § 140.282: the first $65, then impairment-related
 * work expenses, then one-half of what remains.
 * This helper does not remove a Disabled Adult Child benefit. Use qmbIncomeBudget for that.
 */
export function qmbIncomeBeforeGeneralExclusionCents(
  b: MonthlyIncomeBreakdown,
  options?: { irweCents?: number },
): number {
  const unearned = Math.max(0, b.benefitCents + b.otherCents);
  const earned = countableEarnedAfterExclusionsCents(b.earnedGrossCents, {
    irweCents: options?.irweCents,
  });
  return unearned + earned;
}

export type QmbIncomeBudget = {
  /** False when SSDI and DAC are both enrolled and no deposit is identified as DAC. */
  splitKnown: boolean;
  unearnedBeforeExclusionCents: number;
  dacExcludedCents: number;
  countableUnearnedCents: number;
  earnedGrossCents: number;
  earnedCountableCents: number;
  /** Meaningful only when splitKnown is true. The $20 is not subtracted; it is inside the published screen. */
  countableCents: number;
};

/**
 * QMB countable income. An identified Disabled Adult Child deposit is left out.
 * When SSDI and DAC are both enrolled and the deposits are not named, the
 * benefit total is not treated as countable income. Wages use § 140.282.
 * The $20 general exclusion is not subtracted, because the published screen already includes it.
 */
export function qmbIncomeBudget(input: {
  breakdown: MonthlyIncomeBreakdown;
  programs: string[];
  deposits: { amountCents: number; name?: string }[];
  irweCents?: number;
}): QmbIncomeBudget {
  const programs = input.programs.map((p) => p.toUpperCase());
  const benefit = Math.max(0, input.breakdown.benefitCents);
  const other = Math.max(0, input.breakdown.otherCents);
  const identified = dacBenefitCentsToExclude({
    programs: input.programs,
    deposits: input.deposits,
  });
  const splitUnknown =
    programs.includes("DAC") && programs.includes("SSDI") && identified <= 0 && benefit > 0;
  const dacExcluded = splitUnknown ? 0 : Math.min(benefit, Math.max(0, identified));
  const countableUnearned = Math.max(0, benefit + other - dacExcluded);
  const earnedGross = Math.max(0, input.breakdown.earnedGrossCents);
  const earnedCountable = countableEarnedAfterExclusionsCents(earnedGross, {
    irweCents: input.irweCents,
  });
  return {
    splitKnown: !splitUnknown,
    unearnedBeforeExclusionCents: benefit + other,
    dacExcludedCents: dacExcluded,
    countableUnearnedCents: splitUnknown ? 0 : countableUnearned,
    earnedGrossCents: earnedGross,
    earnedCountableCents: earnedCountable,
    countableCents: splitUnknown ? 0 : countableUnearned + earnedCountable,
  };
}

/** Important only when income is over the limit. Income equal to the limit still qualifies. */
export function qmbIncomeAlert(cents: number, limitCents: number): "warning" | "breach" | null {
  if (cents > limitCents) return "breach";
  if (cents >= Math.floor(limitCents * 0.85)) return "warning";
  return null;
}

/** Important only when resources are over the limit. */
export function qmbResourceAlert(cents: number, limitCents: number): "warning" | "breach" | null {
  if (cents > limitCents) return "breach";
  if (cents > Math.floor(limitCents * 0.85)) return "warning";
  return null;
}
