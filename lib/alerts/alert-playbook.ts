import { CLOSURE_CODE_NOTES, personaById } from "@/lib/alerts/eligibility-loss-personas";
import { ELIGIBILITY_LOSS_SCENARIOS } from "@/lib/alerts/eligibility-loss-scenarios";
import { wageAlertCopy } from "@/lib/alerts/wage-change";
import { ruleForProgram } from "@/lib/reporting/program-rules";

export type ClosureCode = "042" | "440" | "474";

/** Seven-field intervention attached to a live alert. */
export type AlertPlaybook = {
  id: string;
  title: string;
  /** (1) Program requiring review. */
  programs: string[];
  /** (2) Triggering rule. */
  triggeringRule: string;
  /** (3) Deadline / effective-date note — not a computed case date unless stated. */
  effectiveDateNote: string;
  /** (4) Action that cures or limits the loss. */
  cureAction: string;
  /** (5) Documents to gather. */
  documents: string[];
  /** (6) Next category or coverage if this one cannot continue. */
  alternativePathway: string;
  /** (7) Appeal and continued-benefit protection. */
  appealNote: string;
  /** Named 6-step plan from the 30-scenario brief, if any. */
  personaId?: string;
  closureCodes?: ClosureCode[];
};

export const REPORT_BY_10TH =
  "Use the reporting clock for the program named on this alert. Do not borrow another program's deadline. A notice with its own due date controls.";

const SNAP_ONLY_CLOCK =
  "This deadline is for SNAP only. When simplified reporting applies, a report is due by the 10th of the month after the change. This is not 10 days from the alert. A date on a SNAP notice controls.";

const SNAP_ONLY_NEXT =
  "If the monthly SNAP amount may change, review the 20% earned-income deduction, medical expenses over $35, shelter, and household members. This follow-up is for SNAP only.";

const SNAP_ONLY_APPEAL =
  "Appeal instructions apply only after a SNAP notice is issued, and only for the appeal date on that notice. This is not an appeal of another program.";

export const DEFAULT_ALTERNATIVE_PATHWAY =
  "Screen for another Medicaid category (including MAWD or a waiver), a Medicare Savings Program, Marketplace coverage, or SNAP adjustments before the current benefit ends.";

export const APPEAL_AND_CONTINUE =
  "If an adverse notice has already issued, appeal by the date on that notice. Request continued cash, medical coverage, or services by any shorter continuation deadline on the same notice — it is often earlier than the appeal deadline. File a new application in parallel if reopening is uncertain.";

export const VERIFY_FUTURE_POLICY =
  "First confirm the rule is in effect for this person, category, and certification period. 2026–2027 policy dates, Pennsylvania waivers, exemptions, and delayed starts must be verified before treating a projected rule as current law.";

export const INFORMATIONAL_ONLY =
  "Informational only — Bene-Watch does not determine eligibility. Confirm with SSA, the County Assistance Office, COMPASS, or a qualified benefits counselor.";

const DEFAULT_DOCS = [
  "Current pay stubs or benefit award letters",
  "Bank statements covering the month in question",
  "Any DHS/SSA notice and proof of what was already submitted",
];

function pb(
  id: string,
  title: string,
  programs: string[],
  triggeringRule: string,
  cureAction: string,
  extra: Partial<AlertPlaybook> = {},
): AlertPlaybook {
  return {
    id,
    title,
    programs,
    triggeringRule,
    effectiveDateNote: extra.effectiveDateNote ?? REPORT_BY_10TH,
    cureAction,
    documents: extra.documents ?? DEFAULT_DOCS,
    alternativePathway: extra.alternativePathway ?? DEFAULT_ALTERNATIVE_PATHWAY,
    appealNote: extra.appealNote ?? APPEAL_AND_CONTINUE,
    personaId: extra.personaId,
    closureCodes: extra.closureCodes,
  };
}

/** Playbooks keyed by scenario id (and a few threshold-only ids). */
export const ALERT_PLAYBOOKS: Record<string, AlertPlaybook> = {
  generic_limit: pb(
    "generic_limit",
    "A stored benefit limit needs review",
    [],
    "Linked account activity is near a reference limit stored in Bene-Watch. Confirm which program the limit belongs to before treating it as an SSI, Medicaid, or SNAP rule.",
    "Open the program page, confirm the figures, and report a real change only to the agency that administers that program. Do not change work or spending solely on this alert.",
    {
      effectiveDateNote:
        "Use the due date for the program this limit belongs to. Do not apply the SSI 10th-of-the-month wage calendar to WIC, LIHEAP, ACA, VA, or an unrecognized program.",
    },
  ),

  tanf_limit: pb(
    "tanf_limit",
    "TANF figure needs a look",
    ["TANF"],
    "TANF cash uses a budget and a resource limit near $1,000. A modest wage change may not move the grant because of the earned-income disregard.",
    "Report budget-affecting income, employment, household, address, and resource changes to COMPASS. Minor changes can wait for the semi-annual report.",
    { effectiveDateNote: "Report budget-affecting changes within about 10 days. The semi-annual report uses the date printed on the form." },
  ),

  wic_limit: pb(
    "wic_limit",
    "WIC figure is checked at certification",
    ["WIC"],
    "WIC rechecks income at the certification appointment. Routine income changes between certifications are not an ongoing report.",
    "Keep the certification appointment. Tell the clinic if you move or leave the WIC category (for example a child turning 5).",
    { effectiveDateNote: "Use the certification appointment date. WIC has no monthly wage-reporting clock." },
  ),

  liheap_limit: pb(
    "liheap_limit",
    "LIHEAP has no monthly reporting clock",
    ["LIHEAP"],
    "After a LIHEAP award for the season, income changes are not an ongoing report. Crisis help is a separate application.",
    "Apply during the heating season. If the heat is off or a shutoff notice arrived, file a Crisis application rather than a wage report.",
    { effectiveDateNote: "Use the seasonal application deadline, or file a Crisis application when the emergency starts." },
  ),

  aca_limit: pb(
    "aca_limit",
    "Pennie income estimate may need an update",
    ["ACA"],
    "Marketplace advance credits follow the income estimate in Pennie. Assets do not count. A stored limit here is not an SSI or Medicaid wage clock.",
    "Update the Pennie income estimate when household income changes, and use a special enrollment period if other coverage changes.",
    { effectiveDateNote: "Update Pennie within 30 days of an income or household change. Open Enrollment has its own dates." },
  ),

  va_limit: pb(
    "va_limit",
    "VA figure needs a look",
    ["VA"],
    "Compensation does not use an income or asset test. Pension does: report income and net-worth changes when they happen.",
    "Confirm whether this benefit is compensation or pension. Report dependency and address changes for compensation. Report income and net worth for pension.",
    { effectiveDateNote: "Report VA changes when they happen. There is no SSI-style 10th-of-the-month wage calendar for compensation." },
  ),

  calendar_notice: pb(
    "calendar_notice",
    "Use the date on this calendar item",
    [],
    "This date comes from a notice or an item you added. It is not a stored bank-balance limit.",
    "Open the notice, gather what it asks for, and file or attend before the date on this calendar item.",
    { effectiveDateNote: "Use the due date shown on this calendar item." },
  ),

  appeal_continued_benefits: pb(
    "appeal_continued_benefits",
    "Appeal and continued benefits",
    [],
    "An appeal deadline and a continued-benefits deadline are often different dates. The continued-benefits request is often due sooner.",
    "Appeal by the date on the notice. Request continued cash, medical coverage, or services by any shorter continuation deadline on the same notice. File a new application in parallel if reopening is uncertain.",
    {
      effectiveDateNote:
        "Use the dates printed on the adverse notice. The continued-benefits deadline is often earlier than the appeal deadline.",
    },
  ),

  ssdi_sga_after_twp: pb(
    "ssdi_sga_after_twp",
    "SSDI cash may stop after the Trial Work Period",
    ["SSDI"],
    "After nine recorded Trial Work Period months, gross earnings at or above SGA ($1,690/mo non-blind, 2026) can suspend SSDI cash for that month. A monthly impairment-related work expense you enter is subtracted before that comparison. A subsidy is not. This estimate comes from bank deposits.",
    "Count Trial Work Period months from pay stubs. Document work expenses and any subsidy before treating one high month as a suspension. Report work to SSA promptly. SSDI has no fixed 10th-of-the-month wage calendar.",
    {
      personaId: "anthony_sga_after_twp",
      documents: [
        "Pay stubs for TWP and later months",
        "Employer letter on hours, subsidy, or special conditions",
        "IRWE receipts",
        "SSA work-history / award notices",
      ],
      alternativePathway:
        "Medicare may continue for a statutory period. Recalculate QMB separately. Screen MAWD if Medicaid is at risk.",
    },
  ),

  ssdi_twp_service_month: pb(
    "ssdi_twp_service_month",
    "This month may count as a Trial Work Period month",
    ["SSDI"],
    "Gross earnings of $1,210 or more (2026) count as a Trial Work Period service month, including a month at or above SGA. SSDI cash continues until nine service months are recorded. Work expenses and a subsidy can bring countable earnings under the line.",
    "Record the Trial Work Period months already used. Report work start, stop, hours, and pay to SSA promptly. SSDI has no fixed 10th-of-the-month wage calendar.",
    { personaId: "maria_earnings_double" },
  ),

  dac_sga_disability: pb(
    "dac_sga_disability",
    "DAC earnings may threaten the disability finding",
    ["DAC"],
    "DAC has no trial work period and no separate wage cap. Estimated gross earnings at or above SGA ($1,690/mo non-blind, 2026) can end the disability finding and stop DAC. Work expenses and a subsidy can still bring countable earnings under SGA. The blind SGA figure is not used until statutory blindness is recorded.",
    "Report work to SSA promptly. Keep medical evidence current. Do not assume marriage or wages are ignored.",
  ),

  dac_marriage: pb(
    "dac_marriage",
    "Marriage can end DAC",
    ["DAC"],
    "Marriage generally ends DAC unless the spouse is also a Title II beneficiary. Bene-Watch cannot see the spouse's benefit.",
    "Report the marriage to SSA promptly. DAC has no fixed 10th-of-the-month calendar. Screen other cash and medical pathways before relying on DAC continuing.",
    { personaId: "denise_marriage_deeming" },
  ),

  ssdi_medical_improvement: pb(
    "ssdi_medical_improvement",
    "Medical improvement / continuing disability review",
    ["SSDI", "DAC"],
    "SSA may cease benefits if a CDR finds medical improvement sufficient to work, or if required forms/exams are missed.",
    "Return every CDR form and exam request by the stated deadline. Collect treating-source records covering the review period.",
    {
      personaId: "howard_ssdi_medical_improvement",
      effectiveDateNote:
        "Use the deadlines on the CDR packet and any cessation notice. Continued-payment requests are often due sooner than the appeal.",
      documents: [
        "CDR forms and exam notices",
        "Treatment records for the review period",
        "Clinician statements on work capacity",
        "Prior favorable SSA findings",
      ],
    },
  ),

  ssi_countable_income_fbr: pb(
    "ssi_countable_income_fbr",
    "SSI cash may fall to $0 near the Federal Benefit Rate",
    ["SSI"],
    "When countable income reaches the FBR ($994 individual or $1,491 for an eligible couple, 2026), the SSI check can fall to $0. The SSI payment itself is not counted. Countable wages use the $20 / $65 / ½ rules, and the student exclusion while under 22.",
    "Project countable income before adding hours. Report wages to SSA by the 10th of the next month. Screen 1619(b), MAWD, or waiver Medicaid before assuming medical coverage ends with the cash check.",
    { personaId: "maria_earnings_double" },
  ),

  ssi_resources_2k: pb(
    "ssi_resources_2k",
    "SSI countable resources may exceed the limit",
    ["SSI"],
    "Countable resources over $2,000 ($3,000 for an eligible couple) can suspend SSI. Being exactly at the limit does not. Home, one car, a properly structured SNT, and ABLE are usually excluded; cash in checking generally is not.",
    "Do not give funds away or move them into another person's account. Ask counsel about ABLE or a first-party SNT before the next resource-measurement date. Report the change accurately.",
    {
      personaId: "sophia_inheritance_checking",
      documents: [
        "Statements showing the deposit and later balance",
        "Will, settlement, or gift letter",
        "ABLE or SNT documents if used",
        "Receipts for any same-month exempt purchases",
      ],
    },
  ),

  ssi_snt_cash: pb(
    "ssi_snt_cash",
    "Cash from an SNT is usually countable SSI income",
    ["SSI"],
    "Cash paid from a special needs trust to the beneficiary is unearned income (dollar-for-dollar after the $20 general exclusion).",
    "Stop or reverse a beneficiary-directed cash distribution if still possible. Prefer trustee-to-vendor payments, then calculate any SSI shelter (ISM) effect before paying rent.",
    {
      personaId: "david_snt_rent_cash",
      documents: [
        "Trust distribution record",
        "Bank deposit showing cash received",
        "Vendor/landlord invoice if paying third parties",
        "ABLE documents if a QDE transfer is considered",
      ],
    },
  ),

  ssi_snt_shelter_ism: pb(
    "ssi_snt_shelter_ism",
    "Vendor-paid rent or utilities can reduce SSI (ISM)",
    ["SSI"],
    "Rent, mortgage, property tax, gas, electric, or water paid by an SNT to a vendor is in-kind support, usually capped at the PMV (⅓ FBR + $20).",
    "Budget for the capped reduction. Food, internet, phone, cable, and tuition paid to vendors are generally excluded after the Sept 2024 food rule. Use the SSI SNT estimator on Resources.",
    { personaId: "david_snt_rent_cash" },
  ),

  ssi_able_100k: pb(
    "ssi_able_100k",
    "ABLE cash over $100,000 can suspend SSI cash",
    ["SSI", "ABLE"],
    "SSI cash suspends while ABLE countable cash exceeds $100,000; Medicaid can continue.",
    "Watch ABLE statements. Plan qualified distributions before crossing $100k if the SSI check is needed.",
    { documents: ["ABLE statements", "Distribution records", "Medicaid award letter"] },
  ),

  ssi_age18_redetermination: pb(
    "ssi_age18_redetermination",
    "Age-18 adult disability redetermination",
    ["SSI"],
    "At 18, SSA applies the adult disability standard. Losing SSI can also end SSI-linked Medicaid.",
    "Assemble adult function evidence well before the birthday. Appeal a denial and request continued SSI within any shorter continuation period. Apply for another Medicaid category before J-category coverage ends.",
    {
      personaId: "marcus_age18_cdr",
      documents: [
        "Diagnoses, testing, IEP, and school records",
        "SSA-3373 adult function report",
        "Provider statements on attendance, pace, safety, and supervision",
        "SSA and DHS notices",
      ],
    },
  ),

  ssi_student_exclusion_ends: pb(
    "ssi_student_exclusion_ends",
    "Student earned-income exclusion may no longer apply",
    ["SSI"],
    "The student earned-income exclusion ends when the student turns 22 or leaves school.",
    "Recalculate countable wages without the exclusion. Report school-status changes to SSA.",
  ),

  abd_income_limit: pb(
    "abd_income_limit",
    "ABD / Healthy Horizons income ceiling",
    ["MedicaidABD"],
    "Healthy Horizons income is 100% of the poverty guideline for the household: $1,330 for one person, $1,804 for two, then $2,277, $2,750, $3,224, and $3,697. Count SSI-countable income. Leave out the SSI payment and a DAC benefit. SSDI still counts.",
    "Report the change to the County Assistance Office by the 10th of the month after the change. Someone over the limit may still qualify by spending down to the medically needy level, or through a waiver or MAWD.",
  ),

  abd_resources_2k: pb(
    "abd_resources_2k",
    "ABD Medicaid resource limit",
    ["MedicaidABD"],
    "The resource limit is $2,000 for one person and $3,000 for two or more. A waiver case uses $8,000. Exactly at the limit still qualifies. This test does not apply when the person is under 21.",
    "Report a balance over the limit by the 10th of the month after the change. An ABLE account or a special needs trust can hold money that would otherwise count. Do not give assets away to get under the limit.",
    { personaId: "sophia_inheritance_checking" },
  ),

  waiver_income_2982: pb(
    "waiver_income_2982",
    "HCBS / CHC waiver income ceiling",
    ["MedicaidWaiver"],
    "The 2026 waiver special income limit is $2,982 a month, 300% of the SSI rate. Income equal to $2,982 still qualifies. Count gross income. Wages and SSDI count, and a DAC benefit is left out. This limit is not used when the person receives SSI.",
    "Report the change to the County Assistance Office by the 10th of the month after the change. Someone over this limit may still qualify for another Medicaid category, including MAWD if paid work continues.",
    {
      personaId: "noah_waiver_reassessment",
      documents: [
        "Pay stubs and SSDI letters",
        "Waiver approval / CHC enrollment",
        "Level-of-care or reassessment notices",
      ],
    },
  ),

  waiver_resources_8k: pb(
    "waiver_resources_8k",
    "HCBS / CHC waiver resource limit",
    ["MedicaidWaiver"],
    "The waiver resource limit is $8,000 for one person: the $2,000 limit plus a $6,000 disregard. Exactly at $8,000 still qualifies. This limit is not used when the person receives SSI. A married couple's protected share is set at the waiver assessment and is not this $8,000 figure.",
    "Report a balance over the limit by the 10th of the month after the change. Do not give assets away to get under the limit.",
    {
      documents: [
        "Recent bank statements",
        "Waiver approval / CHC enrollment",
        "ABLE or special needs trust statements, if any",
      ],
    },
  ),

  ssdi_waiver_twilight: pb(
    "ssdi_waiver_twilight",
    "SSDI cash may end while waiver income is still safe",
    ["SSDI", "MedicaidWaiver"],
    "Earnings at SGA can suspend SSDI cash after nine recorded Trial Work Period months, or can end a DAC disability finding with no trial work period, while income is still under the $2,982 waiver limit.",
    "Report work to SSA promptly. Ask the CAO about MAWD so medical coverage does not gap if SSDI cash stops.",
    { personaId: "maria_earnings_double" },
  ),

  mawd_transition: pb(
    "mawd_transition",
    "MAWD may keep Medicaid when wages rise — if paid work continues",
    ["MAWD", "MedicaidABD", "MedicaidWaiver"],
    "MAWD allows higher income (250% FPL ≈ $3,325; Job Success up to 600% FPL) but requires paid work and a premium (~5% of countable income). Volunteer work does not qualify.",
    "If wages threaten SSDI, ABD, or a waiver, and the person is not already on MAWD, apply before the current category closes. If work is ending, apply for another Medicaid category first — stopping work can end MAWD even when income and resources still fit.",
    {
      personaId: "priya_mawd_stops_work",
      documents: [
        "Proof of paid employment or self-employment",
        "Premium notice and payment receipt",
        "Alternate-category application if work is ending",
      ],
    },
  ),

  mawd_income_limit: pb(
    "mawd_income_limit",
    "MAWD countable income limit",
    ["MAWD"],
    "MAWD countable income is 250% of the poverty guideline: $3,325 for one person and $4,509 for two. Workers with Job Success uses 600%: $7,980 for one person and $10,820 for two. This is countable income, not a gross paycheck.",
    "Report the change to the County Assistance Office by the 10th of the month after the change. Paid work has to continue. The standard premium is about 5% of countable income.",
  ),

  mawd_resources_10k: pb(
    "mawd_resources_10k",
    "MAWD resource limit",
    ["MAWD"],
    "Countable resources must be $10,000 or less, for any household size. Exactly at $10,000 still qualifies. Once Workers with Job Success is recorded, assets are no longer capped at $10,000.",
    "Report a balance over the limit by the 10th of the month after the change. Do not give assets away to get under the limit.",
  ),

  magi_work_requirements_2027: pb(
    "magi_work_requirements_2027",
    "MAGI Medicaid work-reporting (projected 2027)",
    ["MedicaidMAGI"],
    "Expansion adults 19–64 may have to show qualifying hours or an exemption, or risk disenrollment.",
    "Do not assume the deck's hours rule is already in force. If it applies, keep a monthly activity file (pay stubs, timesheets, employer letter) and screen exemptions before reporting noncompliance.",
    {
      personaId: "aisha_magi_work_proof",
      effectiveDateNote: VERIFY_FUTURE_POLICY,
      documents: ["Pay stubs and timesheets", "Employer hours letter", "Exemption evidence"],
    },
  ),

  magi_semiannual_renewal_2027: pb(
    "magi_semiannual_renewal_2027",
    "MAGI semi-annual renewal (projected 2027)",
    ["MedicaidMAGI"],
    "MAGI expansion adults may shift to 6-month renewals. Missing a renewal can end coverage even when still eligible.",
    "Track the COMPASS due date, submit the renewal and verifications, then call the CAO to confirm what is still missing.",
    {
      personaId: "elena_medicaid_renewal",
      effectiveDateNote: VERIFY_FUTURE_POLICY,
      closureCodes: ["042"],
    },
  ),

  immigrant_restrictions_2026: pb(
    "immigrant_restrictions_2026",
    "Immigrant-eligibility restriction (projected Oct 2026)",
    ["MedicaidMAGI", "SNAP"],
    "Coverage or SNAP may close because of a policy-driven category restriction, or because the agency misclassified immigration status.",
    "Obtain the actual notice. Submit current status documents. Have qualified immigration and benefits counsel check protected categories. Screen emergency Medicaid, pregnancy, CHIP, Marketplace, and food resources. Appeal and file a replacement application before the end date.",
    {
      personaId: "farah_immigrant_restriction",
      effectiveDateNote: VERIFY_FUTURE_POLICY,
      documents: [
        "Adverse notice with statutory basis and program",
        "Immigration status documents",
        "Replacement applications",
      ],
    },
  ),

  lucas_magi_income: pb(
    "lucas_magi_income",
    "MAGI Medicaid current monthly income",
    ["MedicaidMAGI"],
    "HealthChoices for adults age 19–64 is 138% of the poverty guideline: $1,836 a month for one person and $2,489 for two. Income equal to the limit still qualifies. There is no asset test. This limit is not used when the person receives SSI.",
    "Report the change to the County Assistance Office by the 10th of the month after the change. Children, pregnancy coverage, and someone age 65 or older follow different income lines.",
    { personaId: "lucas_magi_income" },
  ),

  qmb_income_resources: pb(
    "qmb_income_resources",
    "QMB — Income change requires review",
    ["QMB"],
    "QMB uses countable income, not the total deposited. The published screen already includes the $20 exclusion, so it is not subtracted again. An identified Disabled Adult Child deposit is left out; if SSDI and DAC are both enrolled and neither deposit is named, the deposits are not added together. Wages follow 55 Pa. Code § 140.282: subtract the first $65, then impairment-related work expenses, then half of what remains. That DAC treatment is not verified for every QMB pathway. The category has to be known before any limit is treated as exceeded.",
    "Review the income change and whether this QMB category requires a report. If a report is required, it is due by the 10th of the month after the change. Confirm the date on the current QMB notice. This is about QMB only.",
    {
      personaId: "george_gift_qmb_lis",
      effectiveDateNote:
        "When a QMB report is required, it is due by the 10th of the month after the change. A November change is due December 10. Use the date on the QMB notice. This deadline is only for QMB.",
      alternativePathway:
        "If a QMB notice says the benefit is ending, ask the County Assistance Office about the recorded category and about SLMB or QI. Keeping QMB can deem Extra Help. This follow-up is for QMB, not for another program.",
      documents: [
        "Medicare card and premium notices",
        "Income and resource proof",
        "Gift/settlement records if a lump sum arrived",
        "Proof of address updates with DHS and SSA",
      ],
    },
  ),

  qmb_resources: pb(
    "qmb_resources",
    "QMB resource limit",
    ["QMB"],
    "The 2026 QMB resource limit is $9,950 for one person and $14,910 for a couple. Exactly at the limit still qualifies. SSDI has no asset test, and that does not carry over to QMB.",
    "Review whether this QMB category must report the resource change. If a report is required, it is due by the 10th of the month after the change. Do not give assets away to get under a limit. This notice is about QMB only.",
    {
      personaId: "george_gift_qmb_lis",
      effectiveDateNote:
        "When a QMB resource report is required, it is due by the 10th of the month after the change. A November change is due December 10. Use the date on the QMB notice.",
      alternativePathway:
        "If QMB cannot continue, ask the County Assistance Office about SLMB or QI. Keeping QMB can deem Extra Help. Losing QMB can mean a separate Extra Help application.",
    },
  ),

  extra_help_income: pb(
    "extra_help_income",
    "Medicare Extra Help income limit",
    ["ExtraHelp"],
    "The 2026 full Extra Help individual annual income limit is $23,940, which is $1,995 a month when a monthly comparison is required. Income must be below that amount. A couple income limit is not on file. SSDI, a DAC benefit, and wages count. Someone with Medicaid, QMB, or SSI gets Extra Help automatically.",
    "Report the change to SSA by the 10th of the next month.",
    { personaId: "george_gift_qmb_lis" },
  ),

  extra_help_resources: pb(
    "extra_help_resources",
    "Medicare Extra Help resource limit",
    ["ExtraHelp"],
    "2026 Extra Help resources must be below $18,090 for one person and below $36,100 for a couple. Those amounts include the burial allowance. Someone with Medicaid, QMB, or SSI gets Extra Help automatically.",
    "Report a balance that reaches the limit to SSA by the 10th of the next month. Do not give assets away to get under the limit.",
    { personaId: "george_gift_qmb_lis" },
  ),

  snap_gross_200_fpl: pb(
    "snap_gross_200_fpl",
    "SNAP — Income change requires review",
    ["SNAP"],
    "Pennsylvania's SNAP gross screening guide is 200% of the poverty line for the household size, effective October 1, 2026 through September 30, 2027. Reaching that guide is not an automatic loss of SNAP. A household with an elderly or disabled member can still be reviewed on the net-income test. The 130% line is a separate reporting review, not this guide.",
    "Review income by source and the earned-income, medical, and shelter deductions. Do not treat this screening guide as a reporting deadline. If overtime was temporary, keep the later regular pay stubs.",
    {
      personaId: "nicole_overtime_churn",
      effectiveDateNote:
        "This 200% screening guide does not set a reporting date. A date on a SNAP notice controls.",
      alternativePathway:
        "If SNAP cannot continue, review SNAP deductions, household members, and the traditional net-income test. An adverse SNAP notice is reviewed on its own.",
      appealNote:
        "If a SNAP notice has already been issued, use the appeal date on that notice. A shorter continued-benefit date on the same SNAP notice is separate. This appeal path is for SNAP only.",
    },
  ),

  snap_report_130_fpl: pb(
    "snap_report_130_fpl",
    "SNAP — Income change requires review",
    ["SNAP"],
    "Gross income over 130% of the poverty line can be a simplified-reporting review. It does not by itself threaten SNAP. Pennsylvania's eligibility screening guide is 200% of the poverty line. Income exactly on the 130% line waits for the semi-annual report. Other notices can still create a separate duty.",
    "Review the household's reporting category and whether a report is required. If simplified reporting applies, the report is due by the 10th of the month after the month income went over the line. Keep pay stubs.",
    {
      effectiveDateNote:
        "When simplified reporting applies, the report is due by the 10th of the next month. A November change is due December 10. This is not 10 days from the alert. A date on a SNAP notice controls.",
      alternativePathway:
        "If the monthly SNAP amount may change, review the 20% earned-income deduction, medical expenses over $35, and shelter costs. This follow-up is for SNAP only.",
      appealNote:
        "Appeal instructions apply only after a SNAP notice is issued, and only for the date on that notice. This is not an appeal of another program.",
    },
  ),

  snap_elderly_resources: pb(
    "snap_elderly_resources",
    "SNAP resources may matter after the 200% gross test",
    ["SNAP"],
    "Most households at or under 200% FPL have no SNAP resource test. $4,750 applies when a member is age 60 or older, or disabled, and gross income is already over the household's 200% line.",
    "Confirm age or disability and the gross-income figure before moving savings. Ordinary checking balances while the household is at or under 200% are not a SNAP resource limit.",
    {
      effectiveDateNote: SNAP_ONLY_CLOCK,
      alternativePathway: SNAP_ONLY_NEXT,
      appealNote: SNAP_ONLY_APPEAL,
    },
  ),

  snap_gambling_winnings: pb(
    "snap_gambling_winnings",
    "Substantial lottery or gambling winnings",
    ["SNAP"],
    "Winnings of $4,750 or more from a single lottery or gambling game must be reported within 10 days of receipt and can end SNAP even when the household is otherwise under 200% FPL. That clock is separate from the 10th-of-the-month income report.",
    "Report the winnings to COMPASS within 10 days of receipt. Keep the ticket, payout record, and any statement showing how much is still left.",
    {
      effectiveDateNote:
        "Report the winnings within 10 days of receiving them. That clock starts on the day of receipt and is only for SNAP. It is not the 10th-of-the-month income report and it is not another program's deadline.",
      alternativePathway: SNAP_ONLY_NEXT,
      appealNote: SNAP_ONLY_APPEAL,
    },
  ),

  snap_sar_renewal: pb(
    "snap_sar_renewal",
    "SNAP interim report or recertification",
    ["SNAP"],
    "A missed PA 564 (closure code 440) suspends SNAP until that form is submitted. Closure code 474 means the certification period ended. Submitting one does not complete the other. ESAP households with no earned income do not file PA 564.",
    "Submit the form named on the notice by the date printed on that notice. Do not calculate a SAR due date from the renewal. Upload the proof that form asks for, then confirm the County Assistance Office received this obligation only.",
    {
      closureCodes: ["440", "474"],
      effectiveDateNote:
        "Use the date printed on the PA 564 or recertification notice. Do not calculate that date from another program's reporting clock.",
      alternativePathway: SNAP_ONLY_NEXT,
      appealNote: SNAP_ONLY_APPEAL,
      documents: [
        "Semi-annual report or recertification notice",
        "Income, household, and shelter proof",
        "COMPASS confirmation",
        "CAO call log",
      ],
    },
  ),

  snap_work_exemption_lost: pb(
    "snap_work_exemption_lost",
    "A SNAP work exemption may no longer apply",
    ["SNAP"],
    "Losing disability status, dropping required hours, a child turning 14, aging into a new work-rule band, or a repealed exemption (veteran / former foster youth, as described in the 2025–26 policy deck) can expose the household to time limits.",
    "Verify the current Pennsylvania rule and effective date. Screen every remaining exemption and good cause before treating the person as noncompliant. If no exemption applies, document qualifying activity each required period.",
    {
      personaId: "walter_snap_age_limit",
      effectiveDateNote: VERIFY_FUTURE_POLICY,
      alternativePathway: SNAP_ONLY_NEXT,
      appealNote: SNAP_ONLY_APPEAL,
      closureCodes: ["440", "474"],
    },
  ),

  reporting_wage_change_10day: pb(
    "reporting_wage_change_10day",
    "Wage change — reporting clock",
    ["SSI", "SSDI", "DAC", "MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "SNAP", "QMB", "ExtraHelp"],
    "A new job, a raise, a pay cut, or stopped work can be reportable. SNAP simplified reporting does not require an ordinary raise that stays under 130% FPL.",
    "File with the agency that requires this change. Keep gross pay stubs. Project SSI, SSDI, SNAP, and each Medicaid category separately before changing hours.",
    { personaId: "maria_earnings_double" },
  ),

  reporting_lump_sum: pb(
    "reporting_lump_sum",
    "Lump sum, inheritance, or settlement",
    ["SSI", "MedicaidABD"],
    "A lump sum can be income in the receipt month and a countable resource the next month. Spending later may fix resources but not the income event.",
    "Get benefits counsel before funds land. Do not give the money away or put it in another person's account. Same-month exempt purchases, a valid SNT, or ABLE may be options — complete them correctly and report accurately.",
    {
      personaId: "raymond_settlement",
      documents: [
        "Settlement, will, or gift documents",
        "Deposit record and later statements",
        "Trust, ABLE, or lien paperwork",
        "Receipts for same-month permitted spending",
      ],
    },
  ),

  reporting_household_change: pb(
    "reporting_household_change",
    "Household composition change",
    ["SSI", "MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "QMB", "ExtraHelp", "SNAP"],
    "Someone moving in or out, a child turning 22, or a spouse joining can change Medicaid household size and SSI deeming. A prenuptial agreement does not stop SSI deeming. Under SNAP simplified reporting, a member moving in usually waits for the semi-annual report.",
    "Report the change to SSA by the 10th of the next month for SSI and Extra Help, and to COMPASS by the 10th of the month after the change for Medicaid. For SNAP, report now only if the case is on change reporting; otherwise keep it for the semi-annual report.",
    { personaId: "denise_marriage_deeming" },
  ),

  ssdi_snt_shelter_ok: pb(
    "ssdi_snt_shelter_ok",
    "SNT shelter while on SSDI (not SSI)",
    ["SSDI"],
    "SSDI has no ISM reduction — vendor-paid shelter from a third-party SNT generally does not count as personal income if the trust stays titled owner.",
    "Still report wages. Do not assume the same rule if the person also receives SSI.",
    { personaId: "david_snt_rent_cash" },
  ),

  overpayment_unreported_change: pb(
    "overpayment_unreported_change",
    "Overpayment risk from late reporting",
    ["SSI", "SSDI", "DAC", "MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "SNAP", "QMB", "ExtraHelp"],
    "A reporting deadline on the calendar has passed and is still open. Late or missing reports commonly create overpayment demands even when the person remains eligible after recalculation.",
    "Report the change now and keep dated proof of what was filed. Appeal an incorrect overpayment and request waiver when the facts support it.",
  ),

  ssi_1619b_medicaid_while_zero: pb(
    "ssi_1619b_medicaid_while_zero",
    "1619(b) — Medicaid while SSI cash is $0",
    ["SSI", "MedicaidABD"],
    "When earned income zeros the SSI check, 1619(b) can keep Medicaid if other 1619(b) tests are met. Losing SSI cash is not automatically losing medical coverage.",
    "Ask SSA/CAO whether 1619(b) applies, and still screen MAWD or a waiver before a gap.",
    { personaId: "maria_earnings_double" },
  ),

  snap_interview: pb(
    "snap_interview",
    "SNAP or DHS interview",
    ["SNAP", "MedicaidMAGI"],
    "SNAP can close for failure to complete the interview even when the household remains eligible. Medicaid follows a separate process.",
    "Update the phone number on COMPASS and with the CAO, request a reschedule if the agency used an obsolete number, and upload proofs before the interview.",
    {
      personaId: "jamal_snap_interview",
      documents: [
        "Current COMPASS contact information",
        "Income, household, shelter, and utility proof",
        "Interview appointment notice",
        "Confirmation that the interview was completed",
      ],
    },
  ),

  verification_request: pb(
    "verification_request",
    "Agency verification request",
    ["MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "QMB", "SSI", "SNAP"],
    "Coverage can close for failure to verify even when balances remain under the resource limit. A screenshot often does not satisfy a request for a complete statement. DHS closure code 042 (failure to furnish information) is a Medicaid or SNAP case action. It is not an SSI code.",
    "Read the request literally, send every page of the statement or a bank letter, explain unusual deposits, and call before the deadline on the notice to confirm the file is complete.",
    {
      personaId: "grace_missing_bank_statement",
      effectiveDateNote:
        "Use the due date printed on the verification notice. That date controls. It is not the SSI 10th-of-the-month wage calendar.",
      documents: [
        "Complete bank statements for the requested period",
        "Written explanation of unusual deposits",
        "Proof of transmission",
        "CAO or SSA call log",
      ],
    },
  ),

  medicaid_renewal_packet: pb(
    "medicaid_renewal_packet",
    "Medicaid renewal packet due",
    ["MedicaidABD", "MedicaidMAGI", "MedicaidWaiver", "MAWD", "QMB"],
    "Coverage can close for failure to complete renewal or verification even when the person still meets the financial rules. A DHS closure code is a recorded case action, not proof of who caused a failure.",
    "Open COMPASS and every mailed notice. Submit the signed renewal and every requested document before the due date. Call the CAO to confirm what is still missing. If closed, ask about reconsideration and appeal; file a new application in parallel.",
    {
      personaId: "elena_medicaid_renewal",
      closureCodes: ["042", "474"],
      documents: [
        "Renewal form and COMPASS confirmation",
        "Requested bank statements (full pages, not screenshots)",
        "Income proof",
        "CAO call log (worker, date, instructions)",
      ],
    },
  ),
};

export type AlertPlaybookSource = {
  playbookId?: unknown;
  scenarioId?: unknown;
  program?: unknown;
  thresholdType?: unknown;
  trigger?: unknown;
  title?: unknown;
};

export function playbookIdForThreshold(program: string, thresholdType: string): string {
  const p = String(program ?? "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  const asset = thresholdType === "asset_balance";
  if (p === "SSI") return asset ? "ssi_resources_2k" : "ssi_countable_income_fbr";
  if (p === "SSDI") return "ssdi_sga_after_twp";
  if (p === "DAC") return "dac_sga_disability";
  if (p.includes("WAIVER") || p === "CHC") return asset ? "waiver_resources_8k" : "waiver_income_2982";
  if (p === "MAWD") return asset ? "mawd_resources_10k" : "mawd_income_limit";
  if (p === "QMB") return asset ? "qmb_resources" : "qmb_income_resources";
  if (p.includes("EXTRA") || p === "LIS") return asset ? "extra_help_resources" : "extra_help_income";
  if (p === "SNAP") return asset ? "snap_elderly_resources" : "snap_gross_200_fpl";
  if (p.includes("MAGI")) return "lucas_magi_income";
  if (p === "MEDICAID") return "generic_limit";
  if (p.includes("ABD")) return asset ? "abd_resources_2k" : "abd_income_limit";
  if (p === "ABLE") return "ssi_able_100k";
  if (p === "TANF") return "tanf_limit";
  if (p === "WIC") return "wic_limit";
  if (p === "LIHEAP") return "liheap_limit";
  if (p === "ACA") return "aca_limit";
  if (p === "VA") return "va_limit";
  return "generic_limit";
}

export function playbookById(id: string | undefined | null): AlertPlaybook | undefined {
  if (!id) return undefined;
  return ALERT_PLAYBOOKS[id];
}

export function resolveAlertPlaybook(source: AlertPlaybookSource): AlertPlaybook {
  const fromIds = [source.playbookId, source.scenarioId]
    .map((v) => (typeof v === "string" ? v : ""))
    .filter(Boolean);
  for (const id of fromIds) {
    const hit = ALERT_PLAYBOOKS[id];
    if (hit) return hit;
  }
  const program = typeof source.program === "string" ? source.program : "";
  const thresholdType = typeof source.thresholdType === "string" ? source.thresholdType : "";
  if (program) {
    return ALERT_PLAYBOOKS[playbookIdForThreshold(program, thresholdType)] ?? ALERT_PLAYBOOKS.generic_limit!;
  }
  return ALERT_PLAYBOOKS.generic_limit!;
}

export function playbookPersonaSteps(playbook: AlertPlaybook): string[] {
  if (!playbook.personaId) return [];
  return personaById(playbook.personaId)?.steps ?? [];
}

export function closureCodeNotes(playbook: AlertPlaybook): { code: ClosureCode; note: string }[] {
  return (playbook.closureCodes ?? []).map((code) => ({ code, note: CLOSURE_CODE_NOTES[code] }));
}

function programKey(program: string): string {
  return program.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function scopedPlaybookCopy(
  playbook: AlertPlaybook,
  programs?: string[],
): {
  programs: string[];
  triggeringRule: string;
  effectiveDateNote: string;
  cureAction: string;
  alternativePathway: string;
  appealNote: string;
} {
  const named = programs?.length ? programs : playbook.programs;
  const snapOnly = named.length > 0 && named.every((program) => programKey(program) === "SNAP");
  let triggeringRule = playbook.triggeringRule;
  let effectiveDateNote = playbook.effectiveDateNote;
  let cureAction = playbook.cureAction;
  let alternativePathway = playbook.alternativePathway;
  let appealNote = playbook.appealNote;
  if (named.length === 1 && playbook.id === "reporting_wage_change_10day") {
    const copy = wageAlertCopy(named[0] ?? "");
    triggeringRule = copy.rule;
    effectiveDateNote = copy.deadline;
    cureAction = copy.cure;
    alternativePathway = copy.next;
    appealNote = copy.appeal;
  } else if (snapOnly && playbook.effectiveDateNote === REPORT_BY_10TH) {
    effectiveDateNote = SNAP_ONLY_CLOCK;
  } else if (named.length === 1 && playbook.effectiveDateNote === REPORT_BY_10TH) {
    const rule = ruleForProgram(named[0] ?? "");
    if (rule) effectiveDateNote = `${rule.deadlineNote} This deadline is for ${named[0]} only.`;
  } else if (named.length > 1 && playbook.effectiveDateNote === REPORT_BY_10TH) {
    effectiveDateNote = named
      .map((program) => {
        const rule = ruleForProgram(program);
        return rule ? `${rule.short}: ${rule.deadlineNote}` : `${program}: use the date on that program's notice.`;
      })
      .join(" ");
  }
  if (snapOnly && playbook.alternativePathway === DEFAULT_ALTERNATIVE_PATHWAY) {
    alternativePathway = SNAP_ONLY_NEXT;
  }
  if (snapOnly && playbook.appealNote === APPEAL_AND_CONTINUE) {
    appealNote = SNAP_ONLY_APPEAL;
  }
  return { programs: named, triggeringRule, effectiveDateNote, cureAction, alternativePathway, appealNote };
}

export function playbookEmailParagraphs(playbook: AlertPlaybook, programs?: string[]): string[] {
  const scoped = scopedPlaybookCopy(playbook, programs);
  const programLine = scoped.programs.length ? scoped.programs.join(", ") : "See enrolled programs";
  const docs = playbook.documents.join("; ");
  const paras = [
    `${playbook.title}`,
    `Program requiring review: ${programLine}`,
    `Triggering rule: ${scoped.triggeringRule}`,
    `Deadline: ${scoped.effectiveDateNote}`,
    `What to do: ${scoped.cureAction}`,
    `Documents: ${docs}`,
    `If this category cannot continue: ${scoped.alternativePathway}`,
    `Appeal / continued benefits: ${scoped.appealNote}`,
  ];
  const codes = closureCodeNotes(playbook);
  if (codes.length) {
    paras.push(`Closure-code note: ${codes.map((c) => `${c.code} — ${c.note}`).join(" ")}`);
  }
  return paras;
}

export function playbookPushBody(playbook: AlertPlaybook): string {
  return `${playbook.cureAction} ${INFORMATIONAL_ONLY}`.slice(0, 180);
}

/** Every catalog scenario must have a playbook with the same id. */
export function scenarioPlaybookCoverage(): { missing: string[] } {
  const missing = ELIGIBILITY_LOSS_SCENARIOS.map((s) => s.id).filter((id) => !ALERT_PLAYBOOKS[id]);
  return { missing };
}
