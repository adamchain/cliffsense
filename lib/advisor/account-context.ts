import type { Types } from "mongoose";
import BankConnection from "@/lib/db/models/BankConnection";
import Beneficiary from "@/lib/db/models/Beneficiary";
import Transaction from "@/lib/db/models/Transaction";
import { formatPlainUsdFromCents, formatSignedUsd } from "@/lib/format/money";
import { programLabel } from "@/lib/benefits/program-meta";
import { qmbIncomeBudget } from "@/lib/benefits/qmb-limits";
import {
  grossMonthlyIncomeCents,
  monthlyIncomeBreakdownCents,
  ssiCountableMonthlyIncomeCents,
  utcMonthPrefix,
  type TxLike,
} from "@/lib/thresholds/metrics";
import { loadThresholdDashboardPayload } from "@/lib/thresholds/threshold-dashboard";
import { categoryLabel } from "@/lib/advisor/actions";

/** Cap on the number of recent transactions included in the advisor context. */
const RECENT_TX_LIMIT = 40;

const STATUS_LABEL: Record<string, string> = {
  ok: "on track",
  watch: "approaching limit",
  concern: "may be OVER the limit",
};

/**
 * Builds a compact, token-bounded plain-text snapshot of the beneficiary's
 * Bene-Watch financial picture for the AI advisor: enrolled programs, this
 * month's income breakdown (earned vs unearned with exclusions), account
 * balances, category mix, live limit/threshold status, and recent transactions.
 *
 * This is the user's own data, surfaced to the user's own advisor so it can give
 * grounded, personalized answers instead of telling the user to go read a screen.
 * Returns null if there's no beneficiary (advisor falls back to generic mode).
 */
export async function buildAdvisorAccountContext(
  beneficiaryId: Types.ObjectId,
): Promise<string | null> {
  const beneficiary = await Beneficiary.findById(beneficiaryId).lean();
  if (!beneficiary) return null;

  const now = new Date();
  const { prefix } = utcMonthPrefix(now);

  const [dash, connections, txRows, recentRows] = await Promise.all([
    loadThresholdDashboardPayload(beneficiaryId),
    BankConnection.find({ beneficiaryId, status: "active" })
      .select({ institutionName: 1, accounts: 1 })
      .lean(),
    Transaction.find({
      beneficiaryId,
      date: { $gte: `${prefix}-01`, $lte: `${prefix}-31` },
    })
      .select({
        date: 1,
        name: 1,
        merchantName: 1,
        amountCents: 1,
        userCategory: 1,
        pending: 1,
        excludedFromThresholds: 1,
      })
      .sort({ date: -1 })
      .lean(),
    Transaction.find({ beneficiaryId })
      .select({
        date: 1,
        name: 1,
        merchantName: 1,
        amountCents: 1,
        userCategory: 1,
        category: 1,
        pending: 1,
        excludedFromThresholds: 1,
      })
      .sort({ date: -1, _id: -1 })
      .limit(RECENT_TX_LIMIT)
      .lean(),
  ]);

  const programs = (beneficiary.benefitsEnrolled ?? []).map((b) => b.program).filter(Boolean);
  const state = (beneficiary.state as string) || "—";
  const householdSize = Math.max(1, beneficiary.householdSize ?? 1);

  // Income breakdown (earned vs unearned, with SSI exclusions applied).
  const txLike: TxLike[] = txRows.map((t) => ({
    date: t.date,
    amountCents: t.amountCents,
    userCategory: t.userCategory,
    pending: Boolean(t.pending),
    excludedFromThresholds: Boolean(t.excludedFromThresholds),
    name: t.name ?? "",
    merchantName: t.merchantName ?? "",
  }));
  const irweCents = Math.max(0, dash.irweMonthlyCents ?? 0);
  const irweAuto = Boolean(dash.irweAuto);
  const breakdown = monthlyIncomeBreakdownCents(txLike, prefix);
  const grossMonthly = grossMonthlyIncomeCents(breakdown);
  const ssiCountable = ssiCountableMonthlyIncomeCents(breakdown, { irweCents });
  const qmbBudget = qmbIncomeBudget({
    breakdown,
    programs,
    deposits: txLike
      .filter((t) => String(t.date).slice(0, 7) === prefix && t.userCategory === "benefit_deposit")
      .map((t) => ({ amountCents: t.amountCents, name: t.name || t.merchantName })),
    irweCents,
  });
  const qmbIncome = qmbBudget.splitKnown ? qmbBudget.countableCents : null;

  // Category mix for this month (count + summed magnitude).
  const catTotals = new Map<string, { count: number; cents: number }>();
  for (const t of txRows) {
    const key = t.userCategory ?? "unclear";
    const g = catTotals.get(key) ?? { count: 0, cents: 0 };
    g.count += 1;
    g.cents += Math.abs(t.amountCents);
    catTotals.set(key, g);
  }

  const lines: string[] = [];
  lines.push(`LIVE ACCOUNT CONTEXT for this user (current month ${prefix}). Use these real figures.`);
  lines.push("");
  lines.push(
    `Profile: state ${state}, household size ${householdSize}. Enrolled programs: ${
      programs.length ? programs.map((p) => programLabel(String(p))).join(", ") : "none selected"
    }.`,
  );

  // --- Income breakdown ---
  lines.push("");
  lines.push("Income this month (from categorized bank deposits):");
  lines.push(
    `- Earned wages: ${formatPlainUsdFromCents(breakdown.earnedNetCents)} net deposited, ≈ ${formatPlainUsdFromCents(
      breakdown.earnedGrossCents,
    )} grossed up to pre-tax (benefit programs count gross).`,
  );
  lines.push(
    `- Unearned benefit deposits (SSDI/SS/etc.): ${formatPlainUsdFromCents(breakdown.benefitCents)}.`,
  );
  lines.push(`- Other income (interest, etc.): ${formatPlainUsdFromCents(breakdown.otherCents)}.`);
  lines.push(
    `- Total gross monthly income (SNAP-style, all countable): ${formatPlainUsdFromCents(grossMonthly)}.`,
  );
  lines.push(
    `- ${
      irweAuto
        ? `Work expenses filled from pharmacy, transportation, and medical charges in Money: ${formatPlainUsdFromCents(irweCents)}.`
        : `Impairment-related work expenses entered: ${formatPlainUsdFromCents(irweCents)}.`
    } ${
      irweCents > 0
        ? "This amount is subtracted from earned income after the $65 and before the one-half. It is also taken off dollar-for-dollar before an SSDI substantial-gainful-activity comparison. It is not used for the Trial Work Period."
        : "None entered, so IRWE was not subtracted. The user can enter a monthly amount on the SSDI, SSI, or QMB page."
    }`,
  );
  lines.push(
    `- SSI/ABD/MAWD countable income AFTER the $20 general exclusion (unearned first), the $65 earned exclusion, IRWE, and halving remaining wages: ${formatPlainUsdFromCents(
      ssiCountable,
    )}. This $20 subtraction is for these programs only.`,
  );
  lines.push(
    qmbIncome == null
      ? "- QMB income: SSDI and a Disabled Adult Child benefit are both enrolled and the deposits are not identified separately. Do not add those deposits together and do not say the person is over QMB. Ask which deposit is own-record SSDI and which is DAC. The published screen ($1,350 one person / $1,824 a couple in 2026) already includes the $20, so do not subtract $20 again. Wages, once identified, subtract the first $65, then impairment-related work expenses, then half of what remains (55 Pa. Code § 140.282)."
      : `- QMB countable income: ${formatPlainUsdFromCents(qmbIncome)}. Identified DAC deposits left out: ${formatPlainUsdFromCents(qmbBudget.dacExcludedCents)}. Countable wages after $65, then work expenses, then one-half: ${formatPlainUsdFromCents(qmbBudget.earnedCountableCents)}. The $20 was not subtracted. The published QMB screen ($1,350 one person / $1,824 a couple in 2026) already includes it. Do not tell the user this comparison means QMB was lost. The QMB pathway for a DAC benefit is not verified.`,
  );
  if (
    programs.some((p) => String(p).toUpperCase() === "DAC") &&
    programs.some((p) => String(p).toUpperCase() === "QMB")
  ) {
    lines.push(
      "- This person is enrolled in DAC and QMB. Do not apply the waiver or Healthy Horizons DAC exclusion to the QMB figure. Do not say the QMB figure is over or under the QMB limit. The QMB category is not recorded, and the benefit deposits are not identified as DAC or SSDI. Say the QMB income treatment is unverified.",
    );
  }
  lines.push(
    "- SNAP deposits and ABLE distributions are left out when the bank description identifies them. Infrequent or irregular income is not detected automatically.",
  );
  lines.push(
    `- Projected earned income by month-end (incl. recurring payroll): ${formatPlainUsdFromCents(
      dash.metrics.projectedEarnedIncomeCents,
    )}.`,
  );

  // --- Balances ---
  lines.push("");
  if (connections.length === 0) {
    lines.push("Account balances: no active bank connection linked.");
  } else {
    lines.push("Account balances:");
    for (const c of connections) {
      for (const a of c.accounts ?? []) {
        const name = a.name || a.subtype || a.type || "Account";
        const mask = a.mask ? ` ••${a.mask}` : "";
        lines.push(
          `- ${c.institutionName || "Bank"} — ${name}${mask} (${a.type || "?"}/${
            a.subtype || "?"
          }): ${formatPlainUsdFromCents(a.currentBalanceCents ?? 0)}.`,
        );
      }
    }
    lines.push(
      `- Highest checking/savings balance (used for SSI/Medicaid resource limits): ${formatPlainUsdFromCents(
        dash.metrics.maxDepositoryBalanceCents,
      )}.`,
    );
  }

  // --- Category mix ---
  if (catTotals.size > 0) {
    lines.push("");
    lines.push("This month's transaction categories:");
    for (const [key, g] of catTotals) {
      lines.push(
        `- ${categoryLabel(key)}: ${g.count} transaction${g.count === 1 ? "" : "s"}, ${formatPlainUsdFromCents(
          g.cents,
        )} total.`,
      );
    }
  }

  // --- Limit / threshold status ---
  lines.push("");
  if (dash.rows.length === 0) {
    lines.push("Limit status: no reference limits attached yet.");
  } else {
    lines.push("Reference limit status (estimates, not determinations):");
    for (const r of dash.rows) {
      if (!r.attached) continue;
      const cur = r.currentValueCents != null ? formatPlainUsdFromCents(r.currentValueCents) : "n/a";
      lines.push(
        `- [${r.program ?? "—"}] ${r.label}: your ${cur} vs limit ${formatPlainUsdFromCents(
          r.limitCents,
        )} → ${STATUS_LABEL[r.status] ?? r.status}.`,
      );
    }
  }

  // --- Recent transactions (bounded, any month) ---
  if (recentRows.length > 0) {
    lines.push("");
    lines.push(
      `Recent transactions (${recentRows.length} newest, any month; negative = money in). Dates below are exact:`,
    );
    for (const t of recentRows) {
      const label = t.merchantName || t.name || "Transaction";
      const bankLabel = "category" in t && t.category ? `bank called it ${t.category}` : null;
      const flags = [
        categoryLabel(t.userCategory),
        bankLabel,
        t.pending ? "pending" : null,
        t.excludedFromThresholds ? "excluded from limits" : null,
      ]
        .filter(Boolean)
        .join(", ");
      lines.push(`- id ${t._id} | ${t.date} ${label}: ${formatSignedUsd(t.amountCents)} (${flags}).`);
    }
  }

  lines.push("");
  lines.push(
    "When the user asks how their income is categorized, which exclusions apply, or whether they're near a limit, ANSWER FROM THE FIGURES ABOVE — cite the actual amounts. Do not tell them to go check a screen; you can see their data. Still remind them these are estimates and the agency makes the final determination.",
  );

  return lines.join("\n");
}
