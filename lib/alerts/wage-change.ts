import { extraHelpIsAutomatic } from "@/lib/benefits/extra-help-limits";
import { snapGross130Cents } from "@/lib/benefits/snap-limits";
import { utcMonthPrefix } from "@/lib/thresholds/metrics";

export { snapGross130Cents } from "@/lib/benefits/snap-limits";

const MIN_NEW_WORK_CENTS = 50_00;
const MIN_PAYCHECK_DELTA_CENTS = 100_00;
const PAYCHECK_RATIO = 1.1;
/** Don't call a quiet month "stopped work" until most of the month has passed. */
const STOPPED_WORK_DAY = 21;

export type WageChangeKind = "new_work" | "increase" | "decrease" | "stopped";

export type WageDeposit = {
  /** YYYY-MM-DD */
  date: string;
  /** Positive net cents. */
  amountCents: number;
  payerKey: string;
};

export function priorMonthPrefix(monthPrefix: string): string {
  const [y, m] = monthPrefix.split("-").map(Number);
  if (!y || !m) return monthPrefix;
  return utcMonthPrefix(new Date(Date.UTC(y, m - 2, 15))).prefix;
}

/**
 * Compare paychecks, not month totals. A 3-paycheck month against a 2-paycheck
 * month is not a raise when the average check is unchanged. A new payer, a
 * return to work, a smaller check, and a month with no pay after the 21st are
 * separate signals.
 */
export function detectWageChange(input: {
  monthPrefix: string;
  deposits: WageDeposit[];
  now: Date;
  /** Account already had transactions before this month, wages or otherwise. */
  hasHistoryBeforeMonth?: boolean;
}): WageChangeKind | null {
  const priorPrefix = priorMonthPrefix(input.monthPrefix);
  const current = input.deposits.filter((d) => d.date.startsWith(input.monthPrefix));
  const prior = input.deposits.filter((d) => d.date.startsWith(priorPrefix));
  const older = input.deposits.filter((d) => d.date.slice(0, 7) < input.monthPrefix);
  const olderPayers = new Set(older.map((d) => d.payerKey).filter(Boolean));
  const hasHistory = input.hasHistoryBeforeMonth ?? older.length > 0;

  const newPayerCents = sum(
    current.filter((d) => d.payerKey && !olderPayers.has(d.payerKey)),
  );
  if (hasHistory && newPayerCents >= MIN_NEW_WORK_CENTS) return "new_work";

  const currentTotal = sum(current);
  const priorTotal = sum(prior);
  if (prior.length > 0 && current.length === 0 && input.now.getUTCDate() >= STOPPED_WORK_DAY) {
    return "stopped";
  }

  if (prior.length === 0 && currentTotal >= MIN_NEW_WORK_CENTS && older.length > 0) {
    return "new_work";
  }

  if (prior.length === 0 || current.length === 0) return null;

  const priorAvg = priorTotal / prior.length;
  const currentAvg = currentTotal / current.length;
  const delta = currentAvg - priorAvg;
  if (currentAvg > priorAvg * PAYCHECK_RATIO && delta >= MIN_PAYCHECK_DELTA_CENTS) return "increase";
  if (priorAvg > currentAvg * PAYCHECK_RATIO && -delta >= MIN_PAYCHECK_DELTA_CENTS) return "decrease";
  return null;
}

const WAGE_REPORT_KEYS = new Set([
  "SSI",
  "SSDI",
  "DAC",
  "MEDICAID",
  "MEDICAIDABD",
  "MEDICAIDMAGI",
  "MEDICAIDWAIVER",
  "MAWD",
  "QMB",
  "EXTRAHELP",
  "LIS",
]);

function programKey(program: string): string {
  return program.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/**
 * Programs that have to hear about this wage signal. SNAP is included only when
 * gross income is already over 130% FPL, and only for new work or an increase.
 */
export function programsThatMustReportWageChange(
  programs: string[],
  kind: WageChangeKind,
  grossMonthlyCents: number,
  householdSize: number,
): string[] {
  const overSnapLine = grossMonthlyCents > snapGross130Cents(householdSize);
  const out: string[] = [];
  for (const program of programs) {
    const key = programKey(program);
    if (!key || key === "SECTION8") continue;
    if (key === "SNAP") {
      if ((kind === "new_work" || kind === "increase") && overSnapLine) out.push(program);
      continue;
    }
    if ((key === "EXTRAHELP" || key === "LIS" || key.includes("EXTRA")) && extraHelpIsAutomatic(programs)) {
      continue;
    }
    if (WAGE_REPORT_KEYS.has(key) || key.includes("EXTRA")) out.push(program);
  }
  return out;
}

function sum(rows: WageDeposit[]): number {
  return rows.reduce((n, d) => n + d.amountCents, 0);
}

export type WageAlertCopy = {
  rule: string;
  deadline: string;
  cure: string;
  next: string;
  appeal: string;
};

/** Copy for one program's wage alert. It does not mention another program's deadline. */
export function wageAlertCopy(program: string): WageAlertCopy {
  const key = programKey(program);
  const appeal =
    "If an adverse notice for this program has already been issued, use the appeal date on that notice. This is not an appeal of a different program.";
  if (key === "SNAP") {
    return {
      rule: "This wage alert is for SNAP only. An ordinary raise that stays at or under 130% of the poverty line is not a simplified-reporting event. Income over 130% can be a reporting review. It is not a loss of SNAP. Pennsylvania's screening guide is 200%.",
      deadline:
        "When simplified reporting applies, the SNAP report is due by the 10th of the month after the month the line was crossed. This is not 10 days from the alert. A date on a SNAP notice controls.",
      cure: "Keep the gross pay stubs and review whether this SNAP case has to report the change.",
      next: "Review SNAP deductions, household members, and the reporting category.",
      appeal,
    };
  }
  if (key === "QMB") {
    return {
      rule: "This wage alert is for QMB only. Countable earned income subtracts the first $65, then impairment-related work expenses, then half of what remains, under 55 Pa. Code § 140.282. The $20 disregard is already inside the published QMB screen. A Disabled Adult Child benefit is not wages.",
      deadline:
        "When a QMB report is required, it is due by the 10th of the month after the change. A date on a QMB notice controls. This deadline is only for QMB.",
      cure: "Keep the gross pay stubs and calculate countable earned income before deciding whether QMB requires a report.",
      next: "Confirm the QMB category before treating the published screen as exceeded.",
      appeal,
    };
  }
  if (key === "SSI") {
    return {
      rule: "This wage alert is for SSI only. Countable earned income uses the $20 general exclusion if it was not already used, then the $65 exclusion, impairment-related work expenses, and half of the remainder.",
      deadline: "Report the change to SSA by the 10th of the month after the change. A date on an SSI notice controls.",
      cure: "Keep the gross pay stubs and project the SSI cash benefit from countable income.",
      next: "Project the SSI cash benefit from countable income.",
      appeal,
    };
  }
  if (key === "SSDI" || key === "DAC") {
    return {
      rule: `This wage alert is for ${key} only. Work activity is compared with the trial-work and substantial-gainful-activity amounts for this Title II benefit. Those amounts are not a QMB or SNAP income limit.`,
      deadline:
        "Report work and earnings to SSA promptly. There is no fixed 10th-of-the-month wage calendar for this Title II benefit.",
      cure: "Keep the pay stubs and the trial-work count for this benefit.",
      next: "Keep pay stubs and the trial-work count.",
      appeal,
    };
  }
  if (key === "EXTRAHELP" || key === "LIS" || key.includes("EXTRA")) {
    return {
      rule: "This wage alert is for Extra Help only. The 2026 individual annual income limit is $23,940. Someone with Medicaid, QMB, or SSI already has Extra Help and does not file a separate application.",
      deadline: "An Extra Help-only case reports the change to SSA by the 10th of the next month.",
      cure: "Keep the pay stubs. Someone who already has Medicaid, QMB, or SSI does not file a separate Extra Help application.",
      next: "This follow-up is for Extra Help only.",
      appeal,
    };
  }
  if (key === "MAWD") {
    return {
      rule: "This wage alert is for MAWD only. Countable income uses the $20 general exclusion, the $65 exclusion, impairment-related work expenses, and half of the remaining earned income.",
      deadline: "Report the change to the County Assistance Office by the 10th of the month after the change. This clock is for MAWD only.",
      cure: "Keep the pay stubs and confirm whether Workers with Job Success is the recorded MAWD band.",
      next: "Workers with Job Success uses a different income band.",
      appeal,
    };
  }
  if (key.startsWith("MEDICAID")) {
    return {
      rule: `This wage alert is for ${program} only. It does not decide SNAP, SSI, SSDI, QMB, or Extra Help.`,
      deadline:
        "Report the change to the County Assistance Office by the 10th of the month after the change. A date on this program's notice controls.",
      cure: "Keep the pay stubs and report this change only for this program.",
      next: `If this ${program} category cannot continue, review that category's own next step.`,
      appeal,
    };
  }
  return {
    rule: `This wage alert is for ${program} only. The wage change is not a finding about any other enrolled benefit.`,
    deadline: "Use the reporting date for this program. A date on its notice controls. Do not borrow another program's clock.",
    cure: "Keep the pay stubs and report this change only for this program.",
    next: `If this ${program} category cannot continue, review that program's own next step.`,
    appeal,
  };
}
