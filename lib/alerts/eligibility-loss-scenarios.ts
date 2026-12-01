import { enrolledMatchesProgram } from "@/lib/programs";

/**
 * Limit-based eligibility-loss warning scenarios derived from Frank Rapoport’s
 * PA benefits guides (Eligibility Guide V3, SummaryEligibilityLimits V3, Graham
 * Guardrail) and the Jul 2026 product asks. Used for live alert copy and
 * Settings alert-type prefs. Named prevention stories with 6-step action plans
 * live in eligibility-loss-personas.ts. Auto-detectable rows are evaluated in
 * evaluate-scenario-alerts.ts.
 */

export type ScenarioAlertTrigger = "cliff" | "reporting" | "snt" | "able";

export type EligibilityLossScenario = {
  id: string;
  /** Short title shown in alerts / catalog. */
  title: string;
  /** Programs this cliff mainly affects. */
  programs: string[];
  /** Notification-pref bucket. */
  trigger: ScenarioAlertTrigger;
  level: "warning" | "breach" | "info";
  /** One-line loss risk. */
  risk: string;
  /** What to do / report. */
  action: string;
  /** When true, evaluate-scenario-alerts may emit a live alert. */
  autoDetect: boolean;
};

export const ELIGIBILITY_LOSS_SCENARIOS: EligibilityLossScenario[] = [
  // —— SSDI / DAC ——
  {
    id: "ssdi_sga_after_twp",
    title: "SSDI cash cliff after Trial Work Period",
    programs: ["SSDI"],
    trigger: "cliff",
    level: "breach",
    risk: "After nine Trial Work Period months are recorded, gross earnings at or above SGA ($1,690/mo non-blind, 2026) can suspend the SSDI check for that month. Impairment-related work expenses and a subsidy can still bring countable earnings under SGA.",
    action: "Report work start, stop, hours, duties, and pay to SSA promptly. SSDI has no fixed 10th-of-the-month wage calendar. Ask about the extended period of eligibility, work expenses, and MAWD if Medicaid is at risk.",
    autoDetect: true,
  },
  {
    id: "ssdi_twp_service_month",
    title: "Trial Work Period service month",
    programs: ["SSDI"],
    trigger: "cliff",
    level: "warning",
    risk: "Gross earnings of $1,210 or more (2026) count as a Trial Work Period service month, including a month at or above SGA. SSDI cash continues until nine service months are recorded. Work expenses and a subsidy can bring countable earnings under the line. A stored count of zero means none are recorded yet.",
    action: "Record Trial Work Period months already used. Report work changes to SSA promptly. SSDI has no fixed 10th-of-the-month wage calendar.",
    autoDetect: true,
  },
  {
    id: "dac_sga_disability",
    title: "DAC — earnings threaten disability status",
    programs: ["DAC"],
    trigger: "cliff",
    level: "warning",
    risk: "DAC has no trial work period and no separate wage cap. Estimated gross earnings at or above SGA ($1,690/mo non-blind, 2026) can end the disability finding and stop DAC. Work expenses and a subsidy can still bring countable earnings under SGA. The blind SGA figure is not used until statutory blindness is recorded.",
    action: "Report work to SSA promptly. Keep medical evidence current. Marriage can also end DAC unless the spouse is another Title II beneficiary.",
    autoDetect: true,
  },
  {
    id: "dac_marriage",
    title: "DAC ended by marriage",
    programs: ["DAC"],
    trigger: "reporting",
    level: "warning",
    risk: "Marriage generally ends DAC unless the spouse is also a Title II beneficiary. Bene-Watch cannot see the spouse's benefit.",
    action: "Report the marriage to SSA promptly. DAC has no fixed 10th-of-the-month calendar. Screen other cash and medical pathways before relying on DAC continuing.",
    autoDetect: false,
  },
  {
    id: "ssdi_medical_improvement",
    title: "Medical improvement / stopping treatment",
    programs: ["SSDI", "DAC"],
    trigger: "reporting",
    level: "info",
    risk: "Medical improvement or stopping prescribed treatment can trigger a continuing-disability review.",
    action: "Report medical changes to SSA. Keep treating-source records in the Vault under Proof of disability.",
    autoDetect: false,
  },

  // —— SSI ——
  {
    id: "ssi_countable_income_fbr",
    title: "SSI cash reduced to $0 near FBR",
    programs: ["SSI"],
    trigger: "cliff",
    level: "breach",
    risk: "When countable income reaches the Federal Benefit Rate ($994 individual or $1,491 couple, 2026), the SSI check falls to $0. The SSI payment itself is not counted as that income.",
    action: "Review earned vs unearned counting ($20 / $65 / ½, and the student exclusion under 22). Report income changes to SSA by the 10th of the next month.",
    autoDetect: true,
  },
  {
    id: "ssi_resources_2k",
    title: "SSI resource limit ($2,000 individual / $3,000 couple)",
    programs: ["SSI"],
    trigger: "cliff",
    level: "breach",
    risk: "Countable resources over $2,000 ($3,000 for an eligible couple) can suspend SSI. Being exactly at the limit does not. Home, one car, a properly structured SNT, and ABLE are usually excluded.",
    action: "Move excess to ABLE/SNT when appropriate. Report resource changes; confirm exclusions with SSA.",
    autoDetect: true,
  },
  {
    id: "ssi_snt_cash",
    title: "SNT cash paid to the beneficiary",
    programs: ["SSI"],
    trigger: "snt",
    level: "breach",
    risk: "Cash from an SNT is unearned income — dollar-for-dollar after the $20 general exclusion.",
    action: "Avoid cash distributions. Prefer vendor payments. Report any cash received to SSA.",
    autoDetect: true,
  },
  {
    id: "ssi_snt_shelter_ism",
    title: "SNT shelter → ISM (PMV cap)",
    programs: ["SSI"],
    trigger: "snt",
    level: "warning",
    risk: "Rent/mortgage/property tax/gas/electric/water paid by an SNT to a vendor is ISM, capped at PMV (⅓ FBR + $20 ≈ $351.33 in 2026; ~$331 net reduction).",
    action: "Budget for the capped SSI reduction. Use the SNT estimator on Limits → SSI. Food/internet/phone/cable/tuition to vendors are excluded.",
    autoDetect: false,
  },
  {
    id: "ssi_able_100k",
    title: "ABLE balance over $100,000",
    programs: ["SSI", "ABLE"],
    trigger: "able",
    level: "breach",
    risk: "SSI cash suspends while ABLE countable cash exceeds $100,000; Medicaid can continue.",
    action: "Watch ABLE statements in the Vault. Plan distributions before crossing $100k if SSI cash is needed.",
    autoDetect: true,
  },
  {
    id: "ssi_age18_redetermination",
    title: "Age-18 SSI adult redetermination",
    programs: ["SSI"],
    trigger: "cliff",
    level: "warning",
    risk: "At 18, SSA applies the adult disability standard. Losing SSI can also end J-category Medicaid.",
    action: "Prepare adult function evidence (SSA-3373). Check MAGI Medicaid / MAWD / waiver as backups.",
    autoDetect: true,
  },
  {
    id: "ssi_student_exclusion_ends",
    title: "Student earned-income exclusion ends",
    programs: ["SSI"],
    trigger: "cliff",
    level: "warning",
    risk: "Student Earned Income Exclusion (up to $2,410/mo / $9,730/yr in 2026) ends when the student turns 22 or leaves school.",
    action: "Recalculate countable wages without the exclusion. Report school status changes to SSA.",
    autoDetect: true,
  },

  // —— Medicaid ABD / Waiver / MAWD ——
  {
    id: "abd_income_limit",
    title: "ABD / Healthy Horizons income limit",
    programs: ["MedicaidABD"],
    trigger: "cliff",
    level: "warning",
    risk: "Healthy Horizons income is 100% of the poverty guideline for the household: $1,330 for one person, $1,804 for two, then $2,277, $2,750, $3,224, and $3,697. The test uses SSI-countable income. The SSI payment and a DAC benefit are left out. SSDI still counts.",
    action: "Report the change to the County Assistance Office by the 10th of the month after the change. Someone over the limit may still qualify by spending down to the medically needy level, or through a waiver or MAWD.",
    autoDetect: true,
  },
  {
    id: "abd_resources_2k",
    title: "ABD Medicaid resource limit",
    programs: ["MedicaidABD"],
    trigger: "cliff",
    level: "warning",
    risk: "The resource limit is $2,000 for one person and $3,000 for two or more. A waiver case uses $8,000. Exactly at the limit still qualifies. This test does not apply when the person is under 21.",
    action: "Report a balance over the limit by the 10th of the month after the change. An ABLE account or a special needs trust can hold money that would otherwise count.",
    autoDetect: true,
  },
  {
    id: "waiver_income_2982",
    title: "HCBS / CHC Waiver income ceiling",
    programs: ["MedicaidWaiver"],
    trigger: "cliff",
    level: "warning",
    risk: "The 2026 waiver special income limit is $2,982 a month, 300% of the SSI rate. Income equal to $2,982 still qualifies. The test is gross countable income: wages and SSDI count, and a DAC benefit is left out. This limit is not used when the person receives SSI.",
    action: "Report the change to the County Assistance Office by the 10th of the month after the change. Someone over this limit may still qualify for another Medicaid category, including MAWD if paid work continues.",
    autoDetect: true,
  },
  {
    id: "waiver_resources_8k",
    title: "HCBS / CHC waiver resource limit",
    programs: ["MedicaidWaiver"],
    trigger: "cliff",
    level: "warning",
    risk: "The waiver resource limit is $8,000 for one person: the $2,000 limit plus a $6,000 disregard. Exactly at $8,000 still qualifies. This limit is not used when the person receives SSI. A married couple’s protected share is set at the waiver assessment and is not this $8,000 figure.",
    action: "Report a balance over the limit by the 10th of the month after the change. Do not give assets away to get under the limit.",
    autoDetect: true,
  },
  {
    id: "ssdi_waiver_twilight",
    title: "SSDI lost, Waiver still safe (twilight zone)",
    programs: ["SSDI", "MedicaidWaiver"],
    trigger: "cliff",
    level: "warning",
    risk: "Earnings at SGA can suspend SSDI cash after nine recorded Trial Work Period months, or can end a DAC disability finding with no trial work period, while income is still under the $2,982 waiver limit.",
    action: "Report work to SSA promptly. Ask the CAO about MAWD to keep Medicaid or the waiver with a premium of about 5% of countable income.",
    autoDetect: true,
  },
  {
    id: "mawd_transition",
    title: "MAWD safety net when working",
    programs: ["MedicaidABD", "MedicaidWaiver", "MAWD"],
    trigger: "cliff",
    level: "info",
    risk: "MAWD allows higher income (250% FPL ≈ $3,325; up to 600% FPL after 12 months on Job Success) but requires paid work and a premium.",
    action: "If wages threaten SSDI, ABD, or a waiver, and the person is not already on MAWD, ask the County Assistance Office about MAWD before coverage gaps. Volunteer work does not qualify.",
    autoDetect: true,
  },
  {
    id: "mawd_income_limit",
    title: "MAWD countable income limit",
    programs: ["MAWD"],
    trigger: "cliff",
    level: "warning",
    risk: "MAWD countable income is 250% of the poverty guideline: $3,325 for one person and $4,509 for two. Workers with Job Success uses 600%: $7,980 for one person and $10,820 for two. This is countable income, not a gross paycheck.",
    action: "Report the change to the County Assistance Office by the 10th of the month after the change. Paid work has to continue. The standard premium is about 5% of countable income.",
    autoDetect: true,
  },
  {
    id: "mawd_resources_10k",
    title: "MAWD resource limit",
    programs: ["MAWD"],
    trigger: "cliff",
    level: "warning",
    risk: "Countable resources must be $10,000 or less, for any household size. Exactly at $10,000 still qualifies. Once Workers with Job Success is recorded, assets are no longer capped at $10,000.",
    action: "Report a balance over the limit by the 10th of the month after the change. Do not give assets away to get under the limit.",
    autoDetect: true,
  },

  // —— MAGI ——
  {
    id: "lucas_magi_income",
    title: "MAGI Medicaid income limit",
    programs: ["MedicaidMAGI"],
    trigger: "cliff",
    level: "warning",
    risk: "HealthChoices for adults age 19–64 is 138% of the poverty guideline: $1,836 a month for one person and $2,489 for two. Income equal to the limit still qualifies. There is no asset test. This limit is not used when the person receives SSI.",
    action: "Report the change to the County Assistance Office by the 10th of the month after the change. Children, pregnancy coverage, and someone age 65 or older follow different income lines.",
    autoDetect: true,
  },
  {
    id: "magi_work_requirements_2027",
    title: "MAGI Medicaid 80-hour work rule (2027)",
    programs: ["MedicaidMAGI"],
    trigger: "reporting",
    level: "warning",
    risk: "The deck projects that from Jan 1, 2027 expansion adults 19–64 may have to report 80 hrs/mo or an exemption, or risk disenrollment. Not treated as current law until verified.",
    action: "Use Resources → 2026–2027 policy screen. Keep timesheets in Vault → Work & activity. Do not auto-report noncompliance from this app.",
    autoDetect: false,
  },
  {
    id: "magi_semiannual_renewal_2027",
    title: "MAGI semi-annual renewal (2027)",
    programs: ["MedicaidMAGI"],
    trigger: "reporting",
    level: "warning",
    risk: "The deck projects 6-month MAGI renewals in 2027. Missing a renewal can end coverage even when still eligible. Not treated as current law until verified.",
    action: "Track COMPASS due dates. Confirm whether this person’s category stays on a different schedule.",
    autoDetect: false,
  },
  {
    id: "immigrant_restrictions_2026",
    title: "Immigrant-eligibility restriction (projected Oct 2026)",
    programs: ["MedicaidMAGI", "SNAP"],
    trigger: "reporting",
    level: "warning",
    risk: "The deck describes October 2026 category restrictions. A closure notice is not proof of ineligibility or that status was classified correctly.",
    action: "Do not treat this as current PA law until verified. Get the actual notice, submit status documents, and screen emergency Medicaid, pregnancy, CHIP, Marketplace, and food resources.",
    autoDetect: false,
  },

  // —— QMB / Extra Help ——
  {
    id: "qmb_income_resources",
    title: "QMB — Income change requires review",
    programs: ["QMB"],
    trigger: "cliff",
    level: "warning",
    risk: "The 2026 QMB income limit is $1,350 a month for one person and $1,824 for a couple. That figure already includes the $20 disregard. Income equal to the limit still qualifies. QMB pays Medicare premiums and cost-sharing. It is separate from full Medicaid.",
    action: "Review whether this QMB category requires a report. If it does, the report is due by the 10th of the month after the change. A waiver enrollment does not decide the QMB income calculation.",
    autoDetect: true,
  },
  {
    id: "qmb_resources",
    title: "QMB resource limit",
    programs: ["QMB"],
    trigger: "cliff",
    level: "warning",
    risk: "The 2026 QMB resource limit is $9,950 for one person and $14,910 for a couple. Exactly at the limit still qualifies. SSDI has no asset test, and that does not carry over to QMB.",
    action: "Report a balance over the limit by the 10th of the month after the change. Do not give assets away to get under the limit.",
    autoDetect: true,
  },
  {
    id: "extra_help_income",
    title: "Medicare Extra Help income limit",
    programs: ["ExtraHelp"],
    trigger: "cliff",
    level: "warning",
    risk: "The 2026 full Extra Help individual annual income limit is $23,940, which is $1,995 a month when a monthly comparison is required. Income must be below that amount. A couple income limit is not on file. SSDI, a DAC benefit, and wages count. Someone with Medicaid, QMB, or SSI gets Extra Help automatically.",
    action: "Report the change to SSA by the 10th of the next month.",
    autoDetect: true,
  },
  {
    id: "extra_help_resources",
    title: "Medicare Extra Help resource limit",
    programs: ["ExtraHelp"],
    trigger: "cliff",
    level: "warning",
    risk: "2026 Extra Help resources must be below $18,090 for one person and below $36,100 for a couple. Those amounts include the burial allowance. Someone with Medicaid, QMB, or SSI gets Extra Help automatically.",
    action: "Report a balance that reaches the limit to SSA by the 10th of the next month. Do not give assets away to get under the limit.",
    autoDetect: true,
  },

  // —— SNAP ——
  {
    id: "snap_gross_200_fpl",
    title: "SNAP — Income change requires review",
    programs: ["SNAP"],
    trigger: "cliff",
    level: "warning",
    risk: "Pennsylvania's SNAP gross screening guide is 200% of the poverty line. Reaching it is not an automatic loss of SNAP. The 130% line is a separate reporting review.",
    action: "Review deductions and household facts. Do not use the 200% guide as the reporting deadline.",
    autoDetect: false,
  },
  {
    id: "snap_report_130_fpl",
    title: "SNAP — Income change requires review",
    programs: ["SNAP"],
    trigger: "reporting",
    level: "warning",
    risk: "Gross income over 130% of the poverty line can require a simplified-reporting review. It does not by itself threaten SNAP. The Pennsylvania screening guide is 200% of the poverty line.",
    action: "Review whether a report is required. If simplified reporting applies, it is due by the 10th of the month after the change, not 10 days from the alert.",
    autoDetect: true,
  },
  {
    id: "snap_elderly_resources",
    title: "SNAP resources after the 200% gross test",
    programs: ["SNAP"],
    trigger: "cliff",
    level: "warning",
    risk: "Most households at or under 200% FPL have no SNAP resource test. $4,750 applies when a member is age 60 or older, or disabled, and gross income is already over the household's 200% line.",
    action: "Confirm age or disability and the gross-income figure before treating savings as a SNAP resource. Ordinary checking balances under 200% are not a SNAP resource limit.",
    autoDetect: true,
  },
  {
    id: "snap_gambling_winnings",
    title: "SNAP substantial gambling or lottery winnings",
    programs: ["SNAP"],
    trigger: "reporting",
    level: "breach",
    risk: "Lottery or gambling winnings of $4,750 or more from a single game must be reported and can end SNAP for every household, including one that is otherwise under 200% FPL.",
    action: "Report the winnings to COMPASS within 10 days of receipt. A large deposit that is not described as lottery or gambling is not treated as this trigger.",
    autoDetect: true,
  },
  {
    id: "snap_work_exemption_lost",
    title: "SNAP work exemption lost",
    programs: ["SNAP"],
    trigger: "reporting",
    level: "warning",
    risk: "Losing disability status, a child turning 14, or a repealed exemption can expose someone to SNAP time limits. Hours, school, and caregiving are not visible in bank deposits, and the expanded rule is still unverified.",
    action: "Use the policy screen to check remaining exemptions. An ABAWD's hours falling below 80 a month is a 10-day report, and this data cannot see those hours. Do not report noncompliance from age alone.",
    autoDetect: false,
  },

  // —— Cross-cutting reporting ——
  {
    id: "reporting_wage_change_10day",
    title: "Wage change — reporting clock",
    programs: ["SSI", "SSDI", "DAC", "MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "SNAP", "QMB", "ExtraHelp"],
    trigger: "reporting",
    level: "warning",
    risk: "A new job, a raise, a pay cut, or stopped work can be reportable. SNAP simplified reporting does not require an ordinary raise that stays under 130% FPL.",
    action: "File with the agency that requires this change. Keep gross pay stubs. Project SSI, SSDI, SNAP, and each Medicaid category separately before changing hours.",
    autoDetect: true,
  },
  {
    id: "reporting_lump_sum",
    title: "Lump-sum / inheritance / settlement",
    programs: ["SSI", "MedicaidABD"],
    trigger: "reporting",
    level: "breach",
    risk: "A lump sum is income in the month it arrives. Money still held the next month is a resource, and it can put the total over $2,000 for one person or $3,000 for two or more.",
    action: "Report to SSA by the 10th of the next month for SSI, and to COMPASS by the 10th of the month after the change for Medicaid. Ask counsel about a first-party SNT or ABLE before the money sits in checking.",
    autoDetect: true,
  },
  {
    id: "reporting_household_change",
    title: "Household composition change",
    programs: ["SSI", "MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "QMB", "ExtraHelp", "SNAP"],
    trigger: "reporting",
    level: "warning",
    risk: "Someone moving in or out, a child turning 22, or a spouse joining can change Medicaid household size and SSI deeming. Under SNAP simplified reporting, a member moving in usually waits for the semi-annual report.",
    action: "Report to SSA by the 10th of the next month for SSI and Extra Help, and to COMPASS by the 10th of the month after the change for Medicaid. For SNAP, report now only if the case is on change reporting.",
    autoDetect: false,
  },
  {
    id: "ssdi_snt_shelter_ok",
    title: "SNT shelter while on SSDI (not SSI)",
    programs: ["SSDI"],
    trigger: "snt",
    level: "info",
    risk: "SSDI has no ISM reduction — vendor-paid shelter/food from a third-party SNT generally does not count as personal income if the trust stays titled owner.",
    action: "Still report wages. Do not assume the same rule if the person also receives SSI.",
    autoDetect: false,
  },
  {
    id: "overpayment_unreported_change",
    title: "Overpayment from late reporting",
    programs: ["SSI", "SSDI", "DAC", "MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "SNAP", "QMB", "ExtraHelp"],
    trigger: "reporting",
    level: "warning",
    risk: "A reporting deadline on the calendar has passed and is still open. Late reports commonly create overpayment demands even when the person remains eligible after recalculation.",
    action: "Report the change now and keep dated proof of what was filed. Appeal an incorrect overpayment and request waiver when the facts support it.",
    autoDetect: true,
  },
  {
    id: "ssi_1619b_medicaid_while_zero",
    title: "1619(b) — Medicaid while SSI cash is $0",
    programs: ["SSI", "MedicaidABD"],
    trigger: "cliff",
    level: "info",
    risk: "When earned income zeros the SSI check, 1619(b) can keep Medicaid if other 1619(b) tests are met — losing SSI cash is not automatically losing medical coverage.",
    action: "Ask SSA/CAO whether 1619(b) applies before assuming Medicaid ends with the cash benefit.",
    autoDetect: true,
  },
  {
    id: "medicaid_renewal_packet",
    title: "Medicaid renewal packet due",
    programs: ["MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "QMB"],
    trigger: "reporting",
    level: "warning",
    risk: "PA DHS mails a reminder ~90 days before renewal; a pink packet arrives closer to the due date. Missing it ends coverage until re-approved.",
    action: "Check the exact date in COMPASS. Upload the completed packet to Vault → Agency correspondence.",
    autoDetect: false,
  },
];

export const SCENARIO_ALERT_TRIGGERS: ScenarioAlertTrigger[] = ["cliff", "reporting", "snt", "able"];

export function scenarioById(id: string): EligibilityLossScenario | undefined {
  return ELIGIBILITY_LOSS_SCENARIOS.find((s) => s.id === id);
}

export function scenariosForPrograms(programs: string[]): EligibilityLossScenario[] {
  return ELIGIBILITY_LOSS_SCENARIOS.filter((s) =>
    s.programs.some((p) => enrolledMatchesProgram(programs, p)),
  );
}
