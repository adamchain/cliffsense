import type { Types } from "mongoose";
import BankConnection from "@/lib/db/models/BankConnection";
import Beneficiary from "@/lib/db/models/Beneficiary";
import RecurringStream from "@/lib/db/models/RecurringStream";
import Threshold from "@/lib/db/models/Threshold";
import Transaction from "@/lib/db/models/Transaction";
import { isMarriedStatus } from "@/lib/alerts/evaluate-scenario-alerts";
import {
  detectWageChange,
  programsThatMustReportWageChange,
  type WageChangeKind,
} from "@/lib/alerts/wage-change";
import { abdIncomeLimitCents, abdResourceLimitCents } from "@/lib/benefits/abd-limits";
import {
  enrolledWorkersWithJobSuccess,
  mawdIncomeLimitCents,
  mawdJobSuccessIncomeLimitCents,
} from "@/lib/benefits/mawd-limits";
import {
  extraHelpIncomeBeforeGeneralExclusionCents,
  extraHelpIncomeLimitCents,
  extraHelpIsAutomatic,
  extraHelpResourceLimitCents,
} from "@/lib/benefits/extra-help-limits";
import { magiAdultAgeApplies, magiAdultIncomeLimitCents } from "@/lib/benefits/magi-limits";
import { qmbIncomeBudget, qmbIncomeLimitCents, qmbResourceLimitCents } from "@/lib/benefits/qmb-limits";
import { waiverGrossCountableCents } from "@/lib/benefits/waiver-limits";
import {
  abdCountableCents,
  adjustedSsiCountable,
  ssiBenefitCentsToExclude,
  studentEarnedIncomeExclusionCents,
} from "@/lib/benefits/ssi";
import { ageFromDateOfBirth } from "@/lib/policy/screen";
import {
  oneTimeOtherIncomeCents,
  passesSnapHouseholdRule,
  snapGrossDisplayStatus,
  snapStoredGrossLimitCents,
} from "@/lib/benefits/snap-limits";
import { expandEnrolledProgramKeys } from "@/lib/programs";
import { ensureSystemThresholdsSeeded } from "@/lib/thresholds/ensure-system-thresholds";
import { reapplyAutoCategoriesForBeneficiary } from "@/lib/transactions/reapply-auto-categories";
import { syncAutoIrweFromExpenses } from "@/lib/transactions/sync-auto-irwe";
import {
  endOfUtcMonth,
  grossMonthlyIncomeCents,
  grossUpEarnedCents,
  benefitDepositsInMonth,
  countableResourceBalanceCents,
  earnedNetBeforeMonthInYearCents,
  earningsAfterIrweCents,
  breakdownForProgram,
  monthlyIncomeBreakdownCents,
  noncountableIncomeInflow,
  projectRecurringEarnedRestOfMonthCents,
  ssiCountableMonthlyIncomeCents,
  sumEarnedInflowTransactionsCents,
  utcMonthPrefix,
} from "@/lib/thresholds/metrics";
import { buildLimitSources, emptyLimitSources, type LimitSources } from "@/lib/thresholds/limit-sources";

function matchesState(thresholdState: string | null | undefined, beneficiaryState: string): boolean {
  const s = (thresholdState ?? "").trim();
  if (!s) return true;
  return s === (beneficiaryState ?? "").trim().toUpperCase();
}

function passesHouseholdRule(systemKey: string | undefined, householdSize: number): boolean {
  if (!systemKey) return true;
  if (systemKey === "ssi_resources_couple_2025" || systemKey === "ssi_countable_income_couple_2026") {
    return householdSize >= 2;
  }
  if (systemKey === "ssi_resources_individual_2025" || systemKey === "ssi_countable_income_2026") {
    return householdSize < 2;
  }
  const snapHousehold = passesSnapHouseholdRule(systemKey, householdSize);
  if (snapHousehold != null) return snapHousehold;
  return true;
}

function incomeBreach(value: number, limitCents: number): boolean {
  return value >= limitCents;
}

function incomeWarn(value: number, limitCents: number, warnAt: number): boolean {
  return value >= Math.floor(limitCents * warnAt);
}

function assetBreach(value: number, limitCents: number): boolean {
  return value > limitCents;
}

function assetWarn(value: number, limitCents: number, warnAt: number): boolean {
  return value > Math.floor(limitCents * warnAt);
}

export type ThresholdUiStatus = "ok" | "watch" | "concern";

export type ThresholdDashboardRow = {
  _id: string;
  scope: string;
  systemKey: string | null;
  attached: boolean;
  program: string | null;
  thresholdType: string;
  label: string;
  description: string;
  sourceUrl: string;
  limitCents: number;
  warnAtPercent: number;
  effectiveFrom: string;
  effectiveTo: string | null;
  currentValueCents: number | null;
  projectedValueCents: number | null;
  status: ThresholdUiStatus;
  /** Why a watch status is not simply "near the eligibility limit". */
  statusNote?: "snap_report_130" | "wage_report" | "reference" | null;
};

export async function loadThresholdDashboardPayload(
  beneficiaryId: Types.ObjectId,
  options?: { skipCategorySync?: boolean },
): Promise<{
  programsEnrolled: string[];
  monthPrefix: string;
  priorMonthPrefix: string;
  metrics: {
    currentEarnedIncomeCents: number;
    projectedEarnedIncomeCents: number;
    priorMonthEarnedIncomeCents: number;
    maxDepositoryBalanceCents: number;
  };
  limitSources: LimitSources;
  rows: ThresholdDashboardRow[];
  /** Why a wage-change report is showing, when one is. */
  wageChangeKind: WageChangeKind | null;
  /** Monthly impairment-related work expenses used in the income math. */
  irweMonthlyCents: number;
  /** True when that amount was calculated from pharmacy, transportation, and medical charges. */
  irweAuto: boolean;
  /** Payees that made up the calculated work-expense amount. */
  irweWorkExpenseNote: string;
}> {
  await ensureSystemThresholdsSeeded();

  const emptyMetrics = {
    currentEarnedIncomeCents: 0,
    projectedEarnedIncomeCents: 0,
    priorMonthEarnedIncomeCents: 0,
    maxDepositoryBalanceCents: 0,
  };

  const beneficiary = await Beneficiary.findById(beneficiaryId).lean();
  if (!beneficiary) {
    return {
      programsEnrolled: [],
      monthPrefix: "",
      priorMonthPrefix: "",
      metrics: emptyMetrics,
      limitSources: emptyLimitSources(),
      rows: [],
      wageChangeKind: null,
      irweMonthlyCents: 0,
      irweAuto: false,
      irweWorkExpenseNote: "",
    };
  }

  const programs = (beneficiary.benefitsEnrolled ?? []).map((b) => b.program).filter(Boolean);
  const programKeys = expandEnrolledProgramKeys(programs);
  const now = new Date();
  const { prefix, y, m } = utcMonthPrefix(now);
  const priorPrefix = utcMonthPrefix(new Date(Date.UTC(y, m - 2, 15))).prefix;
  const monthEnd = endOfUtcMonth(y, m);
  const benState = (beneficiary.state as string) ?? "";
  const householdSize = Math.max(1, beneficiary.householdSize ?? 1);
  const detachedKeys = new Set<string>(
    (beneficiary.detachedThresholdKeys as string[] | undefined) ?? [],
  );

  if (programs.length === 0) {
    return {
      programsEnrolled: [],
      monthPrefix: prefix,
      priorMonthPrefix: priorPrefix,
      metrics: emptyMetrics,
      limitSources: emptyLimitSources(),
      rows: [],
      wageChangeKind: null,
      irweMonthlyCents: 0,
      irweAuto: false,
      irweWorkExpenseNote: "",
    };
  }

  // Re-tag imports, then fill work expenses from pharmacy, transportation, and medical charges.
  // The badge check skips that write so opening a page does not retag the ledger.
  const irweSync = options?.skipCategorySync
    ? { monthlyCents: Number(beneficiary.irweMonthlyCents ?? 0), source: "stored" as const }
    : await (async () => {
        await reapplyAutoCategoriesForBeneficiary(beneficiaryId);
        return syncAutoIrweFromExpenses(beneficiaryId);
      })();
  const irweCents = irweSync.monthlyCents;

  const [txRows, recurringRows, connections, thresholdRows] = await Promise.all([
    Transaction.find({
      beneficiaryId,
      date: {
        $gte: `${priorPrefix}-01` < `${y}-01-01` ? `${priorPrefix}-01` : `${y}-01-01`,
        $lte: `${prefix}-31`,
      },
    })
      .select({
        date: 1,
        amountCents: 1,
        userCategory: 1,
        pending: 1,
        excludedFromThresholds: 1,
        excludedPrograms: 1,
        name: 1,
        merchantName: 1,
      })
      .lean(),
    RecurringStream.find({ beneficiaryId })
      .select({
        type: 1,
        userCategory: 1,
        isConfirmed: 1,
        frequency: 1,
        averageAmountCents: 1,
        predictedNextDate: 1,
        excludedFromThresholds: 1,
      })
      .lean(),
    BankConnection.find({ beneficiaryId, status: "active" }).select({ accounts: 1 }).lean(),
    Threshold.find({
      $and: [
        {
          $or: [{ scope: "system", program: { $in: programKeys } }, { scope: "user", beneficiaryId }],
        },
        { effectiveFrom: { $lte: now } },
        { $or: [{ effectiveTo: null }, { effectiveTo: { $gte: now } }] },
      ],
    }).lean(),
  ]);

  const txMapped = txRows.map((t) => ({
    date: t.date,
    amountCents: t.amountCents,
    userCategory: t.userCategory,
    pending: Boolean(t.pending),
    excludedFromThresholds: Boolean(t.excludedFromThresholds),
    excludedPrograms: Array.isArray(t.excludedPrograms) ? t.excludedPrograms.map(String) : [],
    name: t.name ?? "",
    merchantName: t.merchantName ?? "",
  }));
  const txSum = sumEarnedInflowTransactionsCents(txMapped, prefix);
  const priorMonthEarned = sumEarnedInflowTransactionsCents(txMapped, priorPrefix);
  const recurringExtra = projectRecurringEarnedRestOfMonthCents(
    recurringRows.map((r) => ({
      type: r.type,
      userCategory: r.userCategory,
      isConfirmed: Boolean(r.isConfirmed),
      frequency: r.frequency,
      averageAmountCents: r.averageAmountCents,
      predictedNextDate: r.predictedNextDate ?? "",
      excludedFromThresholds: Boolean(r.excludedFromThresholds),
    })),
    now,
    monthEnd,
  );
  const currentEarned = txSum;
  const projectedEarned = txSum + recurringExtra;

  // Full income breakdown (earned / benefit / other) from the user's categorized
  // deposits, plus a projected view where earned income includes the rest-of-month
  // recurring payroll. Drives the gross- and countable-income limit valuations.
  const breakdown = monthlyIncomeBreakdownCents(txMapped, prefix);
  const projectedBreakdown = {
    ...breakdown,
    earnedNetCents: projectedEarned,
    earnedGrossCents: grossUpEarnedCents(projectedEarned),
  };

  const accountsFlat: { type: string; subtype?: string; name?: string; currentBalanceCents: number }[] = [];
  for (const c of connections) {
    for (const a of c.accounts ?? []) {
      accountsFlat.push({
        type: a.type ?? "",
        subtype: a.subtype ?? "",
        name: a.name ?? "",
        currentBalanceCents: a.currentBalanceCents ?? 0,
      });
    }
  }
  const maxAsset = countableResourceBalanceCents(accountsFlat);
  const limitSources = buildLimitSources(
    txRows.map((t) => ({
      id: String(t._id),
      date: String(t.date),
      amountCents: Number(t.amountCents),
      userCategory: String(t.userCategory ?? ""),
      pending: Boolean(t.pending),
      excludedFromThresholds: Boolean(t.excludedFromThresholds),
      excludedPrograms: Array.isArray(t.excludedPrograms) ? t.excludedPrograms.map(String) : [],
      name: t.name ? String(t.name) : "",
      merchantName: t.merchantName ? String(t.merchantName) : "",
    })),
    accountsFlat,
    prefix,
  );
  const age = ageFromDateOfBirth(beneficiary.dateOfBirth as Date | string | null | undefined, now);
  const benefitDeposits = benefitDepositsInMonth(txMapped, prefix);
  const ytdEarnedBefore = grossUpEarnedCents(earnedNetBeforeMonthInYearCents(txMapped, prefix));
  const excludeUnearnedCents = ssiBenefitCentsToExclude({ programs, householdSize, deposits: benefitDeposits });
  const projectedSsiCountable = ssiCountableMonthlyIncomeCents(projectedBreakdown, {
    excludeUnearnedCents,
    studentExclusionCents: studentEarnedIncomeExclusionCents({
      age,
      earnedGrossThisMonthCents: projectedBreakdown.earnedGrossCents,
      earnedGrossYearToDateBeforeMonthCents: ytdEarnedBefore,
    }),
    irweCents,
  });
  const onSsi = programs.some((p) => String(p).toUpperCase() === "SSI");
  const mawdJobSuccess = enrolledWorkersWithJobSuccess(beneficiary.benefitsEnrolled ?? []);
  const married = isMarriedStatus((beneficiary.opening as { maritalStatus?: string } | null)?.maritalStatus);

  const earnedDeposits = txMapped.flatMap((t) => {
    if (t.pending || t.excludedFromThresholds || noncountableIncomeInflow(t)) return [];
    if (t.userCategory !== "earned_income" || t.amountCents >= 0) return [];
    const payerKey = String(t.merchantName || t.name || "")
      .trim()
      .toLowerCase();
    return [{ date: String(t.date), amountCents: Math.abs(t.amountCents), payerKey }];
  });
  const wageKind = detectWageChange({
    monthPrefix: prefix,
    deposits: earnedDeposits,
    now,
    hasHistoryBeforeMonth: txMapped.some((t) => String(t.date).slice(0, 7) < prefix),
  });
  const snapGrossForReport = Math.max(
    0,
    grossMonthlyIncomeCents(monthlyIncomeBreakdownCents(txMapped, prefix, { program: "SNAP" })) -
      oneTimeOtherIncomeCents(txMapped, prefix),
  );
  const wageReportKeys = new Set(
    (wageKind
      ? programsThatMustReportWageChange(programs, wageKind, snapGrossForReport, householdSize)
      : []
    ).map((program) => program.toUpperCase().replace(/[^A-Z0-9]/g, "")),
  );

  const rows: ThresholdDashboardRow[] = [];

  for (const th of thresholdRows) {
    if (!matchesState(th.state as string | null, benState)) continue;
    const sk = (th as { systemKey?: string }).systemKey;
    if (!passesHouseholdRule(sk, householdSize)) continue;
    const attached = !(th.scope === "system" && sk ? detachedKeys.has(sk) : false);
    const programName = String(th.program ?? "");
    const programBreakdown = programName
      ? monthlyIncomeBreakdownCents(txMapped, prefix, { program: programName })
      : breakdown;
    const programDeposits = programName ? benefitDepositsInMonth(txMapped, prefix, programName) : benefitDeposits;
    const programProjected = breakdownForProgram(projectedBreakdown, breakdown, programBreakdown);

    let currentValue: number | null = null;
    let projectedValue: number | null = null;

    switch (th.thresholdType) {
      case "monthly_earned_income":
        // Trial Work Period uses gross wages. SGA subtracts IRWE dollar-for-dollar.
        currentValue = programBreakdown.earnedGrossCents;
        projectedValue = programProjected.earnedGrossCents;
        if (sk && /sga/i.test(sk)) {
          currentValue = earningsAfterIrweCents(currentValue, irweCents);
          projectedValue = earningsAfterIrweCents(projectedValue ?? 0, irweCents);
        }
        break;
      case "monthly_gross_income":
        // SNAP gross-income test: wages, benefits, and recurring other income.
        // A one-time lump sum of $1,500 or more is left out.
        currentValue = grossMonthlyIncomeCents(programBreakdown);
        projectedValue = grossMonthlyIncomeCents(programProjected);
        if (String(th.program ?? "").toUpperCase() === "SNAP") {
          const lump = oneTimeOtherIncomeCents(txMapped, prefix);
          currentValue = Math.max(0, currentValue - lump);
          projectedValue = Math.max(0, (projectedValue ?? 0) - lump);
        }
        break;
      case "monthly_unearned_income":
        // SSI, ABD, and MAWD use the $20, then $65, IRWE, and one-half.
        // QMB and Extra Help replace this below and do not subtract the $20.
        if (String(th.program ?? "").toUpperCase() === "SSI") {
          currentValue = adjustedSsiCountable({
            breakdown: programBreakdown,
            programs,
            householdSize,
            benefitDeposits: programDeposits,
            age,
            earnedGrossYearToDateBeforeMonthCents: ytdEarnedBefore,
            irweCents,
          }).countable;
          projectedValue = projectedSsiCountable;
        } else if (String(th.program ?? "").toUpperCase() === "MEDICAIDABD") {
          currentValue = abdCountableCents({
            breakdown: programBreakdown,
            programs,
            householdSize,
            deposits: programDeposits,
            irweCents,
          });
          projectedValue = abdCountableCents({
            breakdown: programProjected,
            programs,
            householdSize,
            deposits: programDeposits,
            irweCents,
          });
        } else {
          currentValue = ssiCountableMonthlyIncomeCents(programBreakdown, { irweCents });
          projectedValue = ssiCountableMonthlyIncomeCents(programProjected, { irweCents });
        }
        break;
      case "asset_balance":
        currentValue = maxAsset;
        projectedValue = null;
        break;
      default:
        // annual_income / transaction_amount / custom: surfaced in the library
        // with their limit + source, but not auto-evaluated against a live metric.
        currentValue = null;
        projectedValue = null;
        break;
    }

    let limitCents = snapStoredGrossLimitCents(sk, th.limitCents as number, householdSize);
    if (sk === "pa_medicaid_abd_income_2026") {
      limitCents = abdIncomeLimitCents(householdSize);
    } else if (sk === "pa_medicaid_abd_resources_2026") {
      const resourceLimit = abdResourceLimitCents({
        householdSize,
        onWaiver: programs.some((p) => p.toUpperCase() === "MEDICAIDWAIVER"),
        age,
      });
      if (resourceLimit == null || programs.some((p) => String(p).toUpperCase() === "MEDICAIDWAIVER")) {
        currentValue = null;
        projectedValue = null;
      }
      if (resourceLimit != null) limitCents = resourceLimit;
    } else if (sk === "pa_waiver_income_2026") {
      if (onSsi) {
        currentValue = null;
        projectedValue = null;
      } else {
        currentValue = waiverGrossCountableCents({
          breakdown: programBreakdown,
          programs,
          deposits: programDeposits,
        });
        projectedValue = waiverGrossCountableCents({
          breakdown: programProjected,
          programs,
          deposits: programDeposits,
        });
      }
    } else if (sk === "pa_waiver_resources_2026" && (onSsi || married)) {
      currentValue = null;
      projectedValue = null;
    } else if (sk === "pa_mawd_income_2026") {
      if (mawdJobSuccess) {
        currentValue = null;
        projectedValue = null;
      } else {
        limitCents = mawdIncomeLimitCents(householdSize);
      }
    } else if (sk === "pa_mawd_job_success_income_2026") {
      if (!mawdJobSuccess) {
        currentValue = null;
        projectedValue = null;
      } else {
        limitCents = mawdJobSuccessIncomeLimitCents(householdSize);
      }
    } else if (sk === "pa_mawd_resources_2026" && mawdJobSuccess) {
      currentValue = null;
      projectedValue = null;
    } else if (sk === "pa_medicaid_magi_adult_2026") {
      limitCents = magiAdultIncomeLimitCents(householdSize);
      if (onSsi || !magiAdultAgeApplies(age)) {
        currentValue = null;
        projectedValue = null;
      }
    } else if (sk === "pa_qmb_income_2026") {
      limitCents = qmbIncomeLimitCents(householdSize);
      const qmbNow = qmbIncomeBudget({
        breakdown: programBreakdown,
        programs,
        deposits: programDeposits,
        irweCents,
      });
      const qmbLater = qmbIncomeBudget({
        breakdown: programProjected,
        programs,
        deposits: programDeposits,
        irweCents,
      });
      if (!qmbNow.splitKnown) {
        currentValue = null;
        projectedValue = null;
      } else {
        currentValue = qmbNow.countableCents;
        projectedValue = qmbLater.splitKnown ? qmbLater.countableCents : null;
      }
    } else if (sk === "pa_qmb_resources_2026") {
      limitCents = qmbResourceLimitCents(householdSize);
    } else if (sk === "extra_help_lis_income_monthly_2026") {
      const extraLimit = extraHelpIncomeLimitCents(householdSize);
      if (extraLimit == null) {
        currentValue = null;
        projectedValue = null;
      } else {
        limitCents = extraLimit;
      }
      if (extraHelpIsAutomatic(programs)) {
        currentValue = null;
        projectedValue = null;
      } else {
        currentValue = extraHelpIncomeBeforeGeneralExclusionCents(programBreakdown, { irweCents });
        projectedValue = extraHelpIncomeBeforeGeneralExclusionCents(programProjected, { irweCents });
      }
    } else if (sk === "extra_help_lis_resources_2026") {
      limitCents = extraHelpResourceLimitCents(householdSize);
      if (extraHelpIsAutomatic(programs)) {
        currentValue = null;
        projectedValue = null;
      }
    }
    const warnAt = typeof th.warnAtPercent === "number" ? th.warnAtPercent : 0.85;
    const isAsset = th.thresholdType === "asset_balance";
    let breachNow = isAsset
      ? assetBreach(currentValue ?? 0, limitCents)
      : incomeBreach(currentValue ?? 0, limitCents);
    let warnNow = isAsset
      ? assetWarn(currentValue ?? 0, limitCents, warnAt)
      : incomeWarn(currentValue ?? 0, limitCents, warnAt);
    let predictive =
      projectedValue != null &&
      !isAsset &&
      incomeBreach(projectedValue, limitCents) &&
      !breachNow;
    if (sk === "extra_help_lis_resources_2026") {
      const value = currentValue ?? 0;
      breachNow = value >= limitCents;
      warnNow = value >= Math.floor(limitCents * warnAt) && value < limitCents;
      predictive = false;
    }
    if (sk === "pa_waiver_income_2026" || sk === "pa_medicaid_magi_adult_2026" || sk === "pa_qmb_income_2026") {
      const value = currentValue ?? 0;
      breachNow = value > limitCents;
      warnNow = value >= Math.floor(limitCents * warnAt) && value <= limitCents;
      predictive = projectedValue != null && projectedValue > limitCents && !breachNow;
    }

    let status: ThresholdUiStatus = "ok";
    let statusNote: "snap_report_130" | "wage_report" | "reference" | null = null;
    if (sk === "pa_medicaid_mnil_2026") {
      statusNote = "reference";
    }
    if (!attached) status = "ok"; // detached limits are not evaluated
    else if (breachNow) status = "concern";
    else if (predictive || warnNow) status = "watch";

    if (
      attached &&
      String(th.program ?? "").toUpperCase() === "SNAP" &&
      th.thresholdType === "monthly_gross_income"
    ) {
      const snap = snapGrossDisplayStatus({
        currentCents: currentValue,
        eligibilityLimitCents: limitCents,
        householdSize,
        warnAt,
        attached,
      });
      if (snap.status === "concern") status = "concern";
      else if (snap.reportingDue) {
        status = "watch";
        statusNote = "snap_report_130";
      } else if (snap.status === "watch" && status === "ok") {
        status = "watch";
      }
    }

    const programKey = String(th.program ?? "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    if (statusNote === "reference") {
      status = "ok";
    } else if (attached && status === "ok" && wageReportKeys.has(programKey)) {
      status = "watch";
      statusNote = "wage_report";
    }

    rows.push({
      _id: String(th._id),
      scope: th.scope as string,
      systemKey: sk ?? null,
      attached,
      program: (th.program as string | null) ?? null,
      thresholdType: th.thresholdType as string,
      label: th.label as string,
      description: (th.description as string) ?? "",
      sourceUrl: (th.sourceUrl as string) ?? "",
      limitCents,
      warnAtPercent: warnAt,
      effectiveFrom: (th.effectiveFrom as Date).toISOString(),
      effectiveTo: th.effectiveTo ? (th.effectiveTo as Date).toISOString() : null,
      currentValueCents: currentValue,
      projectedValueCents: projectedValue,
      status,
      statusNote,
    });
  }

  return {
    programsEnrolled: programs as string[],
    monthPrefix: prefix,
    priorMonthPrefix: priorPrefix,
    metrics: {
      currentEarnedIncomeCents: currentEarned,
      projectedEarnedIncomeCents: projectedEarned,
      priorMonthEarnedIncomeCents: priorMonthEarned,
      maxDepositoryBalanceCents: maxAsset,
    },
    limitSources,
    rows,
    wageChangeKind: wageKind,
    irweMonthlyCents: irweCents,
    irweAuto: irweSync.source === "auto" && irweCents > 0,
    irweWorkExpenseNote: irweSync.source === "auto" ? irweSync.note : "",
  };
}
