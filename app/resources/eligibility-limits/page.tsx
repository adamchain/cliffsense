import Link from "next/link";
import { SntEstimator } from "@/components/benefits/snt-estimator";
import { SalarySntScenarios } from "@/components/benefits/salary-snt-scenarios";
import { EligibilityLossCatalog } from "@/components/benefits/eligibility-loss-catalog";
import { PolicyScreen } from "@/components/policy/policy-screen";

type Row = { label: string; value: string; note?: string };

function RefTable({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-base font-medium text-[var(--color-cs-text)]">{title}</h2>
      <div className="mt-3 overflow-x-auto rounded border border-[var(--color-cs-border)] bg-white">
        <table className="w-full border-collapse text-left text-[13px]">
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-[var(--color-cs-border)] last:border-0 align-top">
                <td className="px-3 py-2 text-[var(--color-cs-text-secondary)]">{r.label}</td>
                <td className="px-3 py-2 font-medium tabular-nums text-[var(--color-cs-text)] whitespace-nowrap">
                  {r.value}
                </td>
                <td className="px-3 py-2 text-[12px] text-[var(--color-cs-text-secondary)]">{r.note ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function EligibilityLimitsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 font-sans text-[var(--color-cs-text)]">
      <Link href="/resources" className="text-[13px] text-[var(--color-cs-brand)] hover:underline">
        ← Definitions and Resources
      </Link>
      <h1 className="mt-2 text-2xl font-medium">2026 eligibility limits</h1>
      <p className="mt-3 text-[13px] leading-relaxed text-[var(--color-cs-text-secondary)]">
        Reference figures for 2026 (federal and Pennsylvania). These are informational ceilings only — SSA, PA DHS, and
        your county assistance office make the actual eligibility determinations. Always confirm with a benefits
        counselor before acting.
      </p>

      <div className="mt-6 rounded border border-[var(--color-cs-brand)] bg-[var(--color-cs-nav-hover)] px-4 py-3 text-[13px]">
        <span className="font-medium text-[var(--color-cs-text)]">Reporting clocks differ by program.</span>{" "}
        <span className="text-[var(--color-cs-text-secondary)]">
          Your renewal date is only one deadline. Some benefits also require reports between renewals or prompt
          notice when your circumstances change. Bene-Watch helps you track each obligation separately. SSI financial
          changes are due by the 10th of the next month, and a disability review is a different notice. SSDI and DAC
          work reports are prompt. Medicaid financial renewals, waiver service reviews, and QMB renewals are separate.
          Extra Help is deemed while Medicaid, SSI, or QMB continues. SNAP ordinary SAR households file PA 564 between
          recertifications. Elderly or disabled households with earned income still have interim reports on a 24-month
          certification. ESAP households with no earned income do not file PA 564. Disability alone is not an exemption.
        </span>
      </div>

      <RefTable
        title="Social Security (SSDI / DAC)"
        rows={[
          {
            label: "SSDI — Substantial Gainful Activity (SGA), non-blind",
            value: "$1,690 / mo",
            note: "Gross earned income only. Earning above this (after the Trial Work Period / EPE) can end SSDI cash benefits.",
          },
          {
            label: "DAC (Disabled Adult Child)",
            value: "No earned-income cap",
            note: "Disability must have begun before age 22; recipient generally unmarried; parent on SS/SSDI or deceased. SGA still governs whether the disability is considered ongoing.",
          },
        ]}
      />

      <RefTable
        title="Medicare Part D Extra Help (LIS) — 2026"
        rows={[
          { label: "Annual income", value: "$23,940 / yr", note: "One person, $1,995 a month. A couple income limit is not on file. The $20 disregard is already included. Reaching the limit does not qualify." },
          { label: "Resource (asset) limit", value: "$18,090", note: "One person. A couple must be below $36,100. Automatic with Medicaid, QMB, or SSI." },
        ]}
      />

      <RefTable
        title="Pennsylvania Medicaid & Waiver — 2026"
        rows={[
          {
            label: "HCBS / CHC Waiver — income",
            value: "$2,982 / mo",
            note: "Gross countable income. Equal to $2,982 still qualifies. Not used when the person receives SSI. A DAC benefit is left out.",
          },
          { label: "HCBS / CHC Waiver — assets", value: "$8,000", note: "One person: $2,000 plus a $6,000 disregard. Not used on SSI. A married couple's protected share is set at assessment." },
          {
            label: "MAGI Medicaid — assets",
            value: "No asset test",
            note: "Adults 19–64: $1,836 a month for one person, $2,489 for two. Income equal to the limit still qualifies. Not used when the person receives SSI.",
          },
          { label: "Full Medicaid (ABD / Healthy Horizons) — income", value: "$1,330 / mo", note: "One person. Two is $1,804. SSI-countable income. The SSI payment and a DAC benefit are left out. SSDI counts." },
          { label: "Full Medicaid (ABD) — assets", value: "$2,000", note: "$3,000 for two or more. $8,000 if Medicaid was entered through a waiver. Not tested under age 21." },
          {
            label: "MAWD (Workers with Disabilities) — countable income",
            value: "$3,325 / mo",
            note: "One person. Two is $4,509. Countable income, not a gross paycheck. Workers with Job Success uses 600% ($7,980 for one person).",
          },
          {
            label: "MAWD — assets",
            value: "$10,000",
            note: "Any household size. Exactly at $10,000 still qualifies. No asset cap once Workers with Job Success is recorded.",
          },
          { label: "QMB (Medicare Savings) — income", value: "$1,350 / mo", note: "One person. A couple is $1,824. The $20 disregard is already included. Income equal to the limit still qualifies." },
          { label: "QMB — resources", value: "$9,950", note: "One person. A couple is $14,910. Exactly at the limit still qualifies." },
        ]}
      />

      <RefTable
        title="Pennsylvania SNAP — gross monthly income (200% FPL), 2025–2026"
        rows={[
          { label: "Household of 1", value: "$2,610 / mo" },
          { label: "Household of 2", value: "$3,534 / mo" },
          { label: "Household of 3", value: "$4,458 / mo" },
          { label: "Household of 4", value: "$5,360 / mo" },
          { label: "Household of 5", value: "$6,284 / mo" },
          { label: "Household of 6", value: "$7,208 / mo", note: "Add ~$924 per additional person." },
          {
            label: "Resource limit",
            value: "$4,250",
            note: "Only if the household has an elderly/disabled member and fails the gross-income test; otherwise no asset limit.",
          },
        ]}
      />

      <RefTable
        title="SSI & Special Needs Trust distributions — 2026"
        rows={[
          {
            label: "SSI Federal Benefit Rate (FBR)",
            value: "$994 / mo",
            note: "Individual ($1,491 for an eligible couple). SSI pays the FBR minus countable income.",
          },
          {
            label: "SNT cash into a personal bank account",
            value: "Counts",
            note: "For SSI, money inside a qualifying SNT is usually excluded as a resource. Cash deposited to checking or savings is generally unearned income that month. This SSI treatment is not a rule for every other program.",
          },
          {
            label: "Shelter paid to a vendor (ISM)",
            value: "Capped ~$331 / mo",
            note: "Rent, mortgage, property tax, gas, electric, water. Counted at the Presumed Maximum Value (PMV = ⅓ FBR + $20 ≈ $351.33), so a $1,500 rent payment lowers the check by only ~$331.33 — leaving ~$662.67 plus fully-paid housing.",
          },
          {
            label: "Food / non-shelter paid to a vendor",
            value: "$0 impact",
            note: "For SSI, food and many non-shelter vendor payments have been outside in-kind support since Sept 30, 2024 (89 FR 21246). That does not decide Medicaid or other programs, and it does not make every vendor payment benefit-safe.",
          },
        ]}
      />

      <SntEstimator />

      <p className="mt-3 text-[12px] leading-relaxed text-[var(--color-cs-text-secondary)]">
        Remember the formula, not the figure: <span className="font-medium text-[var(--color-cs-text)]">PMV = (⅓ × FBR) + $20</span>.
        Only the FBR changes each January with the COLA, and the cap follows from it. These figures illustrate SSI only.
        Cash paid to the beneficiary is generally treated differently from many direct vendor payments, and some direct
        shelter payments can still reduce the SSI check. Other programs follow their own rules. Bene-Watch does not
        decide whether a trust payment is permissible or whether it affects eligibility.
      </p>

      <p className="mt-3 text-[12px] text-[var(--color-cs-text-secondary)]">
        Note: SNT (Special Needs Trust) and ABLE account balances are excluded from countable <em>assets</em> across these
        programs — separate from the <em>income</em> rules above, which govern how trust <em>payments</em> affect the monthly SSI check.
      </p>

      <PolicyScreen />

      <p className="mt-8 text-[13px] leading-relaxed text-[var(--color-cs-text-secondary)]">
        The salary and trust examples below are SSI illustrations. They are not a determination, and they do not apply
        automatically to Medicaid, SNAP, or another program.
      </p>
      <SalarySntScenarios />

      <EligibilityLossCatalog />

      <section className="mt-8">
        <h2 className="text-base font-medium text-[var(--color-cs-text)]">Official program links</h2>
        <ul className="mt-3 space-y-2 text-sm text-[var(--color-cs-brand)]">
          <li>
            <a className="hover:underline" href="https://www.ssa.gov/oact/cola/sga.html">
              SSA — Substantial Gainful Activity (SGA)
            </a>
          </li>
          <li>
            <a className="hover:underline" href="https://www.ssa.gov/medicare/part-d-extra-help">
              Medicare Part D — Extra Help (LIS)
            </a>
          </li>
          <li>
            <a className="hover:underline" href="https://www.dhs.pa.gov/">
              Pennsylvania Department of Human Services
            </a>
          </li>
          <li>
            <a className="hover:underline" href="https://www.pahealthlaw.org/">
              Pennsylvania Health Law Project
            </a>
          </li>
          <li>
            <a className="hover:underline" href="https://www.fns.usda.gov/snap">
              SNAP (USDA)
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
