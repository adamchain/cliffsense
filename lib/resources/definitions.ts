/**
 * Definitions and Resources — public education pages.
 * Source: Frank's "Definitions and Resources v3" package (December 11, 2026), Part II.
 * Content is trusted, generated from that document; figures carry their own effective dates and citations.
 */
export type ResourceSection = { id: string; heading: string; html: string };
export type ResourcePage = {
  slug: string;
  title: string;
  short: string;
  group: string;
  summary: string;
  introHtml: string;
  sections: ResourceSection[];
  howItWorks: string;
};

export const RESOURCES_REVIEWED = "December 11, 2026";

export const RESOURCE_GROUPS: { name: string; slugs: string[] }[] = [
  {
    "name": "Social Security",
    "slugs": [
      "ssi",
      "ssdi",
      "dac"
    ]
  },
  {
    "name": "Pennsylvania Medicaid",
    "slugs": [
      "medicaid-magi",
      "medicaid-non-magi",
      "hcbs-waivers",
      "mawd",
      "workers-with-job-success"
    ]
  },
  {
    "name": "Medicare",
    "slugs": [
      "medicare",
      "medicare-savings-programs",
      "qmb",
      "slmb",
      "qi",
      "extra-help"
    ]
  },
  {
    "name": "Food Assistance",
    "slugs": [
      "snap"
    ]
  },
  {
    "name": "Financial Arrangements",
    "slugs": [
      "special-needs-trusts",
      "able-accounts"
    ]
  },
  {
    "name": "Caregiver Authority",
    "slugs": [
      "guardianship",
      "powers-of-attorney",
      "representative-payees",
      "authorized-representatives"
    ]
  }
];

export const RESOURCE_PAGES: ResourcePage[] = [
 {
  "slug": "ssi",
  "title": "SSI — Supplemental Security Income",
  "short": "SSI",
  "group": "Social Security",
  "summary": "SSI provides payments to qualifying aged, blind or disabled people with limited countable income and resources.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>SSI provides payments to qualifying aged, blind or disabled people with limited countable income and resources.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>SSI is available to people 65 or older, blind, or disabled who meet the household, income, resource, residence and citizenship or qualifying noncitizen rules. SSA reviews finances separately from medical disability. For most recipients, financial redeterminations occur every one to six years or when circumstances change. At 18 SSA applies the adult disability standard. <a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">[S03]</a> <a href=\"https://www.ssa.gov/ssi/text-redets-ussi.htm\" target=\"_blank\" rel=\"noopener\">[S07]</a> <a href=\"https://www.ssa.gov/ssi/spotlights/spot-deeming.htm\" target=\"_blank\" rel=\"noopener\">[S04]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>SSI</td>\n<td>Monthly federal maximum, individual/couple: 2026 $994/$1,491. January 2027 $1,029/$1,544. The January SSI payment arrives December 31, 2026. SSA announced a 3.6% COLA. Both years’ countable resource limits are $2,000/$3,000. Pennsylvania lists an ordinary 2026 state supplement of $22.10 for one or up to $33.30 for a couple; special living arrangements can change it. <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">[S01]</a> <a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">[S03]</a> <a href=\"https://www.ssa.gov/pubs/EN-17-008.pdf#page=90\" target=\"_blank\" rel=\"noopener\">[S08]</a> <a href=\"https://www.ssa.gov/faqs/en/questions/KA-01951.html\" target=\"_blank\" rel=\"noopener\">[S76]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=91\" target=\"_blank\" rel=\"noopener\">[S95]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Start with unearned income (including Title II), then apply the available $20 general exclusion. Apply any unused portion to wages, subtract the $65 earned exclusion, deduct allowed impairment-related work expenses, and count half the remainder. Eligible student earnings may be excluded first ($2,410/month, $9,730/year in 2026; $2,500/$10,080 in 2027). Blind work expenses and an approved PASS have separate ordering. Ineligible spouse and parent-to-minor deeming may apply. Assess countable resources at the first moment of the month; ordinarily exclude the home and one transportation vehicle. <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0500820500\" target=\"_blank\" rel=\"noopener\">[S02]</a> <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">[S01]</a> <a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">[S03]</a> <a href=\"https://www.ssa.gov/ssi/spotlights/spot-deeming.htm\" target=\"_blank\" rel=\"noopener\">[S04]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Single adult living independently, December 2026. $300 gross SSDI less the $20 general exclusion leaves $280. From $865 wages subtract $65 and count one-half of $800, or $400. Total countable income is $680. Federal SSI estimate is $994 − $680 = $314 before any PA supplement. With wages alone, $865 − $20 − $65 = $780, half counts, and $994 − $390 = $604.</p>\n<p>For a former SSI cash recipient who needs Medicaid to work, steady gross wages of $4,000 a month total $48,000 a year. That is $7,023 below Pennsylvania’s 2026 § 1619(b) threshold of $55,023. Verify prior SSI, continuing disability, resources and other SSA conditions. Above the state threshold, ask SSA about an individual threshold.</p>\n<p>Example CALC-SSI · PA-2026-12-11.1 Official sources: <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01</a> · <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0500820500\" target=\"_blank\" rel=\"noopener\">S02</a> · <a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">S03</a> · <a href=\"https://www.ssa.gov/ssi/spotlights/spot-deeming.htm\" target=\"_blank\" rel=\"noopener\">S04</a> · <a href=\"https://www.ssa.gov/disabilityresearch/wi/1619b.htm\" target=\"_blank\" rel=\"noopener\">S87</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Wages and other income; gifts and inheritances; bank balances and other resources; marriage and household changes; rent and shelter assistance; trust and ABLE transactions.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Report required changes and wages to SSA; respond to financial redeterminations, disability reviews and age-18 reviews; track notices and appeal deadlines.</p>\n<p>Report wages by the sixth of the next month under SSA’s monthly wage procedure. Other reportable changes are late after ten days following the end of the month of change. Save pay stubs and submission confirmation; respond separately to each eligibility or medical review. <a href=\"https://www.ssa.gov/ssi/reporting/wages\" target=\"_blank\" rel=\"noopener\">[S06]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/416/416-0714.htm\" target=\"_blank\" rel=\"noopener\">[S05]</a> <a href=\"https://www.ssa.gov/ssi/text-redets-ussi.htm\" target=\"_blank\" rel=\"noopener\">[S07]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>SSA award and payment notices, wage records, bank statements, housing records, medical evidence and submission receipts.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Excess countable resources, shelter supplied by someone else, deemed income or a medical cessation can change benefits. Failure to return a review form creates a separate procedural risk even when finances qualify. For workers losing cash SSI, screen § 1619(b) for continuing Medicaid, including prior SSI/Medicaid, disability, need for Medicaid to work, and state or individual earnings threshold. SSA lists $55,023 annually for Pennsylvania in its 2026 general table; a higher individualized threshold may apply. <a href=\"https://www.ssa.gov/pubs/EN-17-008.pdf#page=90\" target=\"_blank\" rel=\"noopener\">[S08]</a> <a href=\"https://www.ssa.gov/ssi/spotlights/spot-medicaid.htm\" target=\"_blank\" rel=\"noopener\">[S09]</a> <a href=\"https://www.ssa.gov/ssi/text-redets-ussi.htm\" target=\"_blank\" rel=\"noopener\">[S07]</a> <a href=\"https://www.ssa.gov/disabilityresearch/wi/1619b.htm\" target=\"_blank\" rel=\"noopener\">[S87]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Flag financial changes for review, organize records and track reporting and review dates. Identify possible Medicaid continuation questions if earnings affect SSI.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>What if I receive a $5,000 gift? Can I work? Can I keep Medicaid if SSI cash payments stop? What happens at age 18?</p>\n<p>Does a $5,000 gift end every benefit? Unrestricted cash generally affects SSI in the receipt month and, if retained, resources in the next month. A qualifying third-party ABLE contribution requires a different analysis. Food provided in kind ceased to count as in-kind support September 30, 2024; cash given to buy food can still count. <a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">[S03]</a> <a href=\"https://www.ssa.gov/pubs/EN-17-008.pdf#page=90\" target=\"_blank\" rel=\"noopener\">[S08]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">[S68]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>SSA — https://www.ssa.gov/ssi/</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">S03 SSA Pub. 05-11000, income and resources</a></p>\n<p><a href=\"https://www.ssa.gov/ssi/text-redets-ussi.htm\" target=\"_blank\" rel=\"noopener\">S07 SSA, SSI redeterminations, frequency and circumstances</a></p>\n<p><a href=\"https://www.ssa.gov/ssi/spotlights/spot-deeming.htm\" target=\"_blank\" rel=\"noopener\">S04 SSA SSI Spotlight, parental deeming and age 18</a></p>\n<p><a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01 SSA annual fact sheet, disability thresholds, SSI payment, resources and student exclusion</a></p>\n<p><a href=\"https://www.ssa.gov/pubs/EN-17-008.pdf#page=90\" target=\"_blank\" rel=\"noopener\">S08 SSA, Understanding SSI, in-kind support and maintenance</a></p>\n<p><a href=\"https://www.ssa.gov/faqs/en/questions/KA-01951.html\" target=\"_blank\" rel=\"noopener\">S76 SSA COLA FAQ, timing and amount</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=91\" target=\"_blank\" rel=\"noopener\">S95 PA DHS 2026–27 Blue Book, State Supplementary Payment, PDF p. 91</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.nsf/lnx/0500820500\" target=\"_blank\" rel=\"noopener\">S02 SSA POMS SI 00820.500, order of earned-income exclusions</a></p>\n<p><a href=\"https://www.ssa.gov/ssi/reporting/wages\" target=\"_blank\" rel=\"noopener\">S06 SSA, Report monthly wages, submission window</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/416/416-0714.htm\" target=\"_blank\" rel=\"noopener\">S05 20 C.F.R. § 416.714, late reporting</a></p>\n<p><a href=\"https://www.ssa.gov/ssi/spotlights/spot-medicaid.htm\" target=\"_blank\" rel=\"noopener\">S09 SSA, § 1619(b) continued Medicaid, conditions and individual threshold</a></p>\n<p><a href=\"https://www.ssa.gov/disabilityresearch/wi/1619b.htm\" target=\"_blank\" rel=\"noopener\">S87 SSA, Continued Medicaid Eligibility, Pennsylvania row of 2026 table</a></p>\n<p><a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">S68 SSA POMS SI 01130.740, excess balance and retained distributions</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "ssdi",
  "title": "SSDI — Social Security Disability Insurance",
  "short": "SSDI",
  "group": "Social Security",
  "summary": "SSDI provides disability benefits based on a qualifying worker’s Social Security record. It generally has no asset test.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>SSDI provides disability benefits based on a qualifying worker’s Social Security record. It generally has no asset test.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>SSDI requires insured status on the worker’s own record and qualifying disability. The recent-work test varies by age. The medical impairment must generally prevent SGA and have lasted or be expected to last at least 12 months or result in death. A five-full-month waiting period generally applies, with exceptions including ALS. SSA reviews continuing disability on its medical diary, commonly 6–18 months if improvement is expected, about three years if possible, or five to seven years if unlikely. A review notice sets the response date. <a href=\"https://www.ssa.gov/benefits/disability/qualify.html\" target=\"_blank\" rel=\"noopener\">[S10]</a> <a href=\"https://www.ssa.gov/pubs/EN-05-10053.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S17]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-0315.htm\" target=\"_blank\" rel=\"noopener\">[S96]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>SSDI</td>\n<td>2026 trial-work service-month amount $1,210; nonblind/blind substantial gainful activity (SGA) $1,690/$2,830. January 2027 $1,270 and $1,770/$2,950. Earnings over the trial amount count toward nine service months in a rolling 60-month period. Different service tests apply to self-employment, including more than 80 hours. <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">[S01]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">[S13]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>The worker’s earnings record and primary insurance amount determine the underlying benefit. Family assets, a spouse’s wages and ordinary gifts do not reduce SSDI under a household means test. Examine when work was performed, subsidies, special conditions and unreimbursed impairment-related expenses for SGA. Do not subtract SGA adjustments when counting employee trial months. <a href=\"https://www.ssa.gov/OACT/COLA/piaformula.html\" target=\"_blank\" rel=\"noopener\">[S12]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">[S13]</a> <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0410505010\" target=\"_blank\" rel=\"noopener\">[S15]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>In December 2026, gross wages of $1,900 exceed $1,210. If eight service months already fall in the rolling 60-month window, this is month nine and earnings alone leave the full scheduled check payable. In a separate December 2026 case already in the EPE, with the same wages, an accepted $150 employer subsidy and $160 unreimbursed impairment-related work expense leave $1,590, which is $100 below nonblind SGA. Without either adjustment, $1,900 is $210 above the guide.</p>\n<p>Example CALC-SSDI · PA-2026-12-11.1 Official sources: <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01</a> · <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">S13</a> · <a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">S14</a> · <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0410505010\" target=\"_blank\" rel=\"noopener\">S15</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Starting work, wages, hours, self-employment, disability status, Trial Work Period, Extended Period of Eligibility, work expenses and employer subsidies. A single earnings threshold is not an automatic cutoff.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Report work and earnings changes; respond to continuing disability reviews and requests for medical or employment evidence.</p>\n<p>Promptly report starting, stopping or changing work, duties, hours, employer or pay, and medical improvement. Keep SSA’s receipt, gross pay by month worked, employer evidence, SSA-821 for employees or SSA-820 for self-employment when requested, and SSA-3033 for employer support. A deposit alone cannot show hours or work month. <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1588.htm\" target=\"_blank\" rel=\"noopener\">[S16]</a> <a href=\"https://www.ssa.gov/disability/reporting/wages\" target=\"_blank\" rel=\"noopener\">[S18]</a> <a href=\"https://www.ssa.gov/forms/ssa-3033.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S19]</a> <a href=\"https://www.ssa.gov/forms/\" target=\"_blank\" rel=\"noopener\">[S100]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Award notices, Benefits Planning Query (BPQY), pay stubs, work reports, medical records and receipts.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Following the trial period, benefits can resume for qualifying below-SGA months in the reentitlement period. After entitlement ends due to work, expedited reinstatement may be available within five years if the same or a related impairment prevents SGA. Medicare can continue while cash is suspended. Missed review paperwork requires separate follow-up. <a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">[S14]</a> <a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">[S20]</a> <a href=\"https://www.ssa.gov/pubs/EN-05-10053.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S17]</a> <a href=\"https://www.ssa.gov/disability/restart\" target=\"_blank\" rel=\"noopener\">[S83]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Organize work history and disability review records, flag earnings questions and track SSA follow-up.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can I accept more hours? Have I used my Trial Work Period? Can I receive an inheritance? Can Medicare continue after cash benefits stop?</p>\n<p>Does one high paycheck end my SSDI? Identify the month worked and SSA’s work phase. Ask for a Benefits Planning Query and SSA work determination before counting a trial month or predicting suspension. <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">[S13]</a> <a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">[S14]</a> <a href=\"https://www.ssa.gov/disability/reporting/wages\" target=\"_blank\" rel=\"noopener\">[S18]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>SSA — https://www.ssa.gov/disability/</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.ssa.gov/benefits/disability/qualify.html\" target=\"_blank\" rel=\"noopener\">S10 SSA, Disability Benefits, disabled adult children and insured status</a></p>\n<p><a href=\"https://www.ssa.gov/pubs/EN-05-10053.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S17 SSA Pub. 05-10053, review intervals</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-0315.htm\" target=\"_blank\" rel=\"noopener\">S96 20 C.F.R. §§ 404.315, 404.1505, disability entitlement and duration</a></p>\n<p><a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01 SSA annual fact sheet, disability thresholds, SSI payment, resources and student exclusion</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">S13 20 C.F.R. § 404.1592(a), (b), (e), service-month test</a></p>\n<p><a href=\"https://www.ssa.gov/OACT/COLA/piaformula.html\" target=\"_blank\" rel=\"noopener\">S12 SSA, Primary Insurance Amount, bend-point formula</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.nsf/lnx/0410505010\" target=\"_blank\" rel=\"noopener\">S15 SSA POMS DI 10505.010, countable earnings, subsidies and IRWE</a></p>\n<p><a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">S14 SSA Red Book, Extended Period of Eligibility, reentitlement and grace months</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1588.htm\" target=\"_blank\" rel=\"noopener\">S16 20 C.F.R. § 404.1588(a), work and medical changes</a></p>\n<p><a href=\"https://www.ssa.gov/disability/reporting/wages\" target=\"_blank\" rel=\"noopener\">S18 SSA, Report changes to work and income, information and submission routes</a></p>\n<p><a href=\"https://www.ssa.gov/forms/ssa-3033.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S19 SSA-3033, Work Activity Questionnaire for employer</a></p>\n<p><a href=\"https://www.ssa.gov/forms/\" target=\"_blank\" rel=\"noopener\">S100 SSA forms directory, SSA-820-BK and SSA-821-BK</a></p>\n<p><a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">S20 SSA Red Book, Extended Medicare Coverage, duration</a></p>\n<p><a href=\"https://www.ssa.gov/disability/restart\" target=\"_blank\" rel=\"noopener\">S83 SSA, Get Disability back if your benefit ended, provisional benefits</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#scenarios"
 },
 {
  "slug": "dac",
  "title": "DAC — Disabled Adult Child benefits",
  "short": "DAC",
  "group": "Social Security",
  "summary": "Also called Childhood Disability Benefits, DAC is a Social Security benefit based on a qualifying parent’s record for eligible adults whose disability began before age 22.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Also called Childhood Disability Benefits, DAC is a Social Security benefit based on a qualifying parent’s record for eligible adults whose disability began before age 22.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>An adult child generally must be unmarried, age 18 or older, with disability beginning before 22, and have a qualifying parent who is entitled to retirement or disability benefits or died insured. Check marriage exceptions with SSA before assuming entitlement ends. <a href=\"https://www.ssa.gov/benefits/disability/qualify.html\" target=\"_blank\" rel=\"noopener\">[S10]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-0353.htm\" target=\"_blank\" rel=\"noopener\">[S11]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>DAC</td>\n<td>DAC uses the Title II disability work rules. There is no separate DAC dollar cap for wages, assets or a spouse’s resources. In 2026/2027 respectively the nonblind SGA amounts are $1,690/$1,770 and trial-work amounts $1,210/$1,270. Blind SGA and self-employment have separate tests. <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">[S01]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">[S13]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>A child’s unreduced amount generally starts at 50% of the living parent’s primary insurance amount or 75% of a deceased parent’s. Family maximum and simultaneous entitlement can reduce the amount payable on that record. Use the actual awards before allocating own-record SSDI and DAC. The parent’s bank deposit after Medicare withholding is an unsuitable base. <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-0353.htm\" target=\"_blank\" rel=\"noopener\">[S11]</a> <a href=\"https://www.ssa.gov/benefits/disability/qualify.html\" target=\"_blank\" rel=\"noopener\">[S10]</a> <a href=\"https://www.ssa.gov/OACT/COLA/piaformula.html\" target=\"_blank\" rel=\"noopener\">[S12]</a> <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0300615020\" target=\"_blank\" rel=\"noopener\">[S97]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Assume a living parent with $3,000 primary insurance amount and an eligible unmarried adult child. Half is $1,500 before any family maximum. If own-record SSDI is $700 and no other reduction applies, the DAC excess is $800 and combined Title II is $1,500. A surviving child’s unreduced base on the same record is 75% × $3,000 = $2,250. Monthly gross work of $1,850 in 2026 counts if a trial month remains. After trial, accepted $120 subsidy and $90 work expense leave $1,640, below $1,690.</p>\n<p>Assume the first SSA-determined SGA cessation is EPE month 4; cash continues in months 4–6. At otherwise payable $1,500, continuing SGA in month 7 gives $0; below-SGA work in month 8 gives $1,500 during the 36-month reentitlement period.</p>\n<p>Example CALC-DAC · PA-2026-12-11.1 Official sources: <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01</a> · <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-0353.htm\" target=\"_blank\" rel=\"noopener\">S11</a> · <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">S13</a> · <a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">S14</a> · <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0410505010\" target=\"_blank\" rel=\"noopener\">S15</a> · <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0300615020\" target=\"_blank\" rel=\"noopener\">S97</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Parent retirement, disability or death; changes in entitlement; work and earnings; disability status; marriage and applicable exceptions; prior SSI history.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Report relevant changes to SSA and respond to disability reviews. Review Medicaid separately if DAC starts or increases; special protections are not automatic.</p>\n<p>Report work promptly under Title II, and tell SSA about marriage, death or other entitlement changes. Keep parent-record and own-record notices, medical-onset evidence, employer records and SSA’s work history. A concurrent SSI recipient also has SSI reporting duties. <a href=\"https://www.ssa.gov/benefits/disability/qualify.html\" target=\"_blank\" rel=\"noopener\">[S10]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1588.htm\" target=\"_blank\" rel=\"noopener\">[S16]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/416/416-0714.htm\" target=\"_blank\" rel=\"noopener\">[S05]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Award and entitlement notices, prior SSI records, work history, medical records and SSA responses.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Marriage outside an exception, cessation of disability, or SGA after applicable work incentives can affect DAC. Failure to supply requested proof creates a separate risk. If DAC entitlement or an increase caused loss of SSI, ask DHS to check § 1634(c) and continuing otherwise-SSI eligibility before counting all DAC income for Medicaid. <a href=\"https://www.ssa.gov/benefits/disability/qualify.html\" target=\"_blank\" rel=\"noopener\">[S10]</a> <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">[S21]</a> <a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">[S14]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Distinguish DAC from SSDI and SSI, track entitlement history and flag possible Medicaid interactions.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can I work? What if my parent dies? Does marriage affect DAC? Could I retain Medicaid if SSI ends because of DAC?</p>\n<p>If the parent’s primary insurance amount is $3,000, is the adult child’s payment $1,500? That is the unreduced living-parent starting amount. Verify dual entitlement and the family maximum on the actual SSA record. <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-0353.htm\" target=\"_blank\" rel=\"noopener\">[S11]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>SSA — https://www.ssa.gov/</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.ssa.gov/benefits/disability/qualify.html\" target=\"_blank\" rel=\"noopener\">S10 SSA, Disability Benefits, disabled adult children and insured status</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-0353.htm\" target=\"_blank\" rel=\"noopener\">S11 20 C.F.R. § 404.353(a)–(b), child’s benefit amount</a></p>\n<p><a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01 SSA annual fact sheet, disability thresholds, SSI payment, resources and student exclusion</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">S13 20 C.F.R. § 404.1592(a), (b), (e), service-month test</a></p>\n<p><a href=\"https://www.ssa.gov/OACT/COLA/piaformula.html\" target=\"_blank\" rel=\"noopener\">S12 SSA, Primary Insurance Amount, bend-point formula</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.nsf/lnx/0300615020\" target=\"_blank\" rel=\"noopener\">S97 SSA POMS RS 00615.020, dual entitlement and excess benefit</a></p>\n<p><a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">S14 SSA Red Book, Extended Period of Eligibility, reentitlement and grace months</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.nsf/lnx/0410505010\" target=\"_blank\" rel=\"noopener\">S15 SSA POMS DI 10505.010, countable earnings, subsidies and IRWE</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1588.htm\" target=\"_blank\" rel=\"noopener\">S16 20 C.F.R. § 404.1588(a), work and medical changes</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/416/416-0714.htm\" target=\"_blank\" rel=\"noopener\">S05 20 C.F.R. § 416.714, late reporting</a></p>\n<p><a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">S21 42 U.S.C. § 1383c(c), former SSI recipients receiving child insurance benefits</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#scenarios"
 },
 {
  "slug": "medicaid-magi",
  "title": "Pennsylvania Medicaid — MAGI",
  "short": "Pennsylvania Medicaid",
  "group": "Pennsylvania Medicaid",
  "summary": "MAGI Medicaid generally uses modified adjusted gross income and household rules rather than a resource test.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>MAGI Medicaid generally uses modified adjusted gross income and household rules rather than a resource test.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>This pathway covers specified adults, children, pregnant people and parents. Determine each person’s coverage group, Pennsylvania residence and applicable immigration status. Adult expansion generally covers ages 19–64 without Medicare. Children under 19 generally have 12 months of continuous eligibility subject to statutory exceptions. <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-general-eligibility\" target=\"_blank\" rel=\"noopener\">[S25]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/snap/noncitizen-eligibility\" target=\"_blank\" rel=\"noopener\">[S28]</a> <a href=\"https://www.medicaid.gov/medicaid/enrollment-strategies/continuous-eligibility-medicaid-and-chip-coverage\" target=\"_blank\" rel=\"noopener\">[S27]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Pennsylvania Medicaid</td>\n<td>PA’s 2026 chart gives effective adult expansion screens of $22,025/year for one and $29,864 for two (138% FPIG). The underlying standard is 133% with a five-percentage-point disregard when necessary at the highest applicable MAGI standard. Do not add the disregard to 138% again. PA lists 215% for pregnancy/infants, 157% for ages 1–5 and 133% for ages 6–18 before any applicable disregard. <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">[S24]</a> <a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">[S22]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Use current monthly household MAGI at application, with applicable treatment for predictable changes. Start with tax-based adjusted gross income, adding excluded foreign earned income, tax-exempt interest and nontaxable Social Security. Exclude SSI. Determine each person’s household using tax filing, dependents, married spouses living together and regulatory exceptions, including certain noncustodial-parent dependents. Apply nonfiler rules where required. A dependent’s income can be excluded when no return is required. No asset test. <a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">[S22]</a> <a href=\"https://www.medicaid.gov/state-resource-center/mac-learning-collaboratives/downloads/household-composition-and-income-training.pdf#page=96\" target=\"_blank\" rel=\"noopener\">[S23]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Two married adults filing jointly with no dependents receive steady taxable wages of $1,500 and $900 monthly. Add to $2,400; with no other MAGI items, $2,400 × 12 = $28,800. That is $1,064 below PA’s 2026 two-person effective adult guide of $29,864. Use the application month and predictable changes. Assets are outside this budget. The effective 138% guide already incorporates the five-percentage-point adjustment.</p>\n<p>For separate size-two example households with $2,700 monthly MAGI, the pregnancy/infant base of $3,878 and age 1–5 base of $2,832 exceed income; the age 6–18 base of $2,399 does not. Even after a $90.20 disregard where applicable, $2,609.80 exceeds $2,399. Screen CHIP and continuous eligibility. For a parent/caretaker base, $500 compared with the two-person $596 guide passes the income screen; evaluate expansion separately.</p>\n<p>Example CALC-MAGI · PA-2026-12-11.1 Official sources: <a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">S22</a> · <a href=\"https://www.medicaid.gov/state-resource-center/mac-learning-collaboratives/downloads/household-composition-and-income-training.pdf#page=96\" target=\"_blank\" rel=\"noopener\">S23</a> · <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Wages, self-employment, tax household, dependents, marriage, pregnancy, changes in residency and other relevant income.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track renewal dates and verification requests. Certain beneficiaries may face new work/community engagement and more frequent renewal requirements in 2027; confirm category, exemptions, effective dates and actual notices.</p>\n<p>Use the date on the DHS notice. PA’s application rights generally require reportable changes within the first ten days of the month after the change. For expansion applicants from January 1, 2027 and affected current recipients at their first applicable 2027 renewal, capture work or exemption evidence. If DHS cannot verify electronically, it describes a 30-day request for information. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-changes\" target=\"_blank\" rel=\"noopener\">[S32]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>DHS eligibility notice, income proof, household records, renewal forms and receipts; work or exemption evidence where applicable.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>PA elected the January 1–June 30, 2027 hold harmless. An otherwise eligible applicant or recipient cannot lose coverage solely for failure to meet community engagement in that period. Complete every renewal and request. Starting July 1, enforcement applies to affected applications/renewals. Six-month renewals start after the first applicable 2027 determination; do not shorten the existing certification period. Screen other categories before a loss. <a href=\"https://www.govinfo.gov/content/pkg/BILLS-119hr1enr/xhtml/BILLS-119hr1enr.html\" target=\"_blank\" rel=\"noopener\">[S29]</a> <a href=\"https://public-inspection.federalregister.gov/2026-11094.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S30]</a> <a href=\"https://www.medicaid.gov/resources-for-states/working-families-tax-cut-legislation/community-engagement\" target=\"_blank\" rel=\"noopener\">[S31]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-changes\" target=\"_blank\" rel=\"noopener\">[S32]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Help identify the category, organize verification and track renewal and reporting separately; flag possible alternative pathways.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Does my spouse’s income count? Do work rules apply to me? Could I qualify for an exemption or another category?</p>\n<p>How can I meet the new requirement? Qualifying work, service or training totaling 80 hours per month, qualifying school enrollment or the household income equivalent ($580 under the current minimum wage) may qualify. Exemptions include qualifying caregivers, pregnancy/postpartum, medical frailty, specified tribal status, totally disabled veterans, qualifying former foster youth, recent incarceration, substance-use treatment, and specified SNAP/TANF participation. Temporary hardship can apply. Keep employer, school, caregiver or clinical proof if requested. <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-changes\" target=\"_blank\" rel=\"noopener\">[S32]</a> <a href=\"https://www.medicaid.gov/medicaid/downloads/ce-requirement-ifc-deck.pdf#page=13\" target=\"_blank\" rel=\"noopener\">[S33]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>PA DHS — https://www.pa.gov/agencies/dhs</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-general-eligibility\" target=\"_blank\" rel=\"noopener\">S25 PA DHS, Medicaid General Eligibility, income and resource sections</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/snap/noncitizen-eligibility\" target=\"_blank\" rel=\"noopener\">S28 PA DHS, Noncitizen Eligibility, Medicaid and SNAP distinctions</a></p>\n<p><a href=\"https://www.medicaid.gov/medicaid/enrollment-strategies/continuous-eligibility-medicaid-and-chip-coverage\" target=\"_blank\" rel=\"noopener\">S27 CMS, Continuous Eligibility for Medicaid and CHIP Coverage</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24 PA DHS, FPIG, 138%, pregnancy/child and 2026 percentage tables</a></p>\n<p><a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">S22 42 C.F.R. § 435.603(d)–(j), household, adjustments, budget period and exceptions</a></p>\n<p><a href=\"https://www.medicaid.gov/state-resource-center/mac-learning-collaboratives/downloads/household-composition-and-income-training.pdf#page=96\" target=\"_blank\" rel=\"noopener\">S23 CMS, MAGI-Based Household Income Eligibility Training Manual, household and income modules</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">S35 PA DHS, Medicaid and CHIP Renewal Glossary, Reconsideration</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">S34 PA 600 ECA, Rights and Responsibilities, change-reporting provision</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-changes\" target=\"_blank\" rel=\"noopener\">S32 PA DHS, Medicaid Changes, dates, exemptions, verification and December update</a></p>\n<p><a href=\"https://www.govinfo.gov/content/pkg/BILLS-119hr1enr/xhtml/BILLS-119hr1enr.html\" target=\"_blank\" rel=\"noopener\">S29 Pub. L. 119-21, §§ 71107, 71112, 71119, enrolled text</a></p>\n<p><a href=\"https://public-inspection.federalregister.gov/2026-11094.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S30 CMS-2454-IFC, Community Engagement, effective-date provision and regulatory text</a></p>\n<p><a href=\"https://www.medicaid.gov/resources-for-states/working-families-tax-cut-legislation/community-engagement\" target=\"_blank\" rel=\"noopener\">S31 CMS, Community Engagement, SMD 26-006 optional hold harmless</a></p>\n<p><a href=\"https://www.medicaid.gov/medicaid/downloads/ce-requirement-ifc-deck.pdf#page=13\" target=\"_blank\" rel=\"noopener\">S33 CMS-2454-IFC overview, income compliance test, p. 13</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#scenarios"
 },
 {
  "slug": "medicaid-non-magi",
  "title": "Pennsylvania Medicaid — Non-MAGI",
  "short": "Pennsylvania Medicaid",
  "group": "Pennsylvania Medicaid",
  "summary": "Non-MAGI pathways include certain aged, blind and disability-related categories. Financial rules vary by category.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Non-MAGI pathways include certain aged, blind and disability-related categories. Financial rules vary by category.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Identify the specific aged, blind or disability-related group from the DHS notice. Healthy Horizons full coverage, SSI-linked groups, medically needy categories, Medicare premium assistance and long-term care use different financial rules. Residence and qualifying status remain relevant. <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-general-eligibility\" target=\"_blank\" rel=\"noopener\">[S25]</a> <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">[S26]</a> <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">[S21]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Pennsylvania Medicaid</td>\n<td>For full Healthy Horizons categorically needy coverage, net family income after permitted deductions cannot exceed 100% FPIG ($1,330/month for one in the 2026 PA chart). PA lists $2,000/$3,000 countable resources for one/two in the categorically needy group and $2,400/$3,200 for medically needy. The higher MSP resource standard belongs to a different category. <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">[S26]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-general-eligibility\" target=\"_blank\" rel=\"noopener\">[S25]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">[S24]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Classify earned income, gross Social Security before Medicare withholding, amounts deemed from a spouse, countable funds and excluded property separately. For SSI-related budgeting verify the applicable general and earned exclusions. Medicaid protections for certain former SSI beneficiaries depend on why SSI ended. For medically needy budgeting establish the budget period and qualifying incurred medical expenses. For example, under the PA one-person facility MNO six-month standard, $4,050 net income less $1,600 of agency-accepted, otherwise unreimbursed medical expenses leaves $2,450 versus $2,550. The calculation addresses income only; an excess countable resource is a separate obstacle. <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-general-eligibility\" target=\"_blank\" rel=\"noopener\">[S25]</a> <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">[S26]</a> <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">[S21]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">[S37]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>For a single adult in full Healthy Horizons with gross Social Security of $1,340, $1,340 − $20 = $1,320, below the $1,330 income standard. An excluded home and $1,800 cash leave $1,800 against $2,000. Add $400 countable cash retained at the resource date and the balance becomes $2,200. Separately, in a one-person six-month facility MNO budget, $4,050 net income − $1,600 qualifying incurred expenses = $2,450 against $2,550.</p>\n<p>If SSI ended because DAC began or increased, ask for the SSA cessation record. With $700 own SSDI and $500 new DAC, the remaining income before SSI deductions would be $700 if the entire $500 qualifies for the former-SSI disregard.</p>\n<p>For PH95, assume a 12-year-old PA resident with a verified qualifying disability, $300 monthly countable income of the child and $6,000 parental wages. For this category, the parent’s wages add $0 to the child’s income test. Compare $300 with $1,330 (one person, 2026); the child is $1,030 below. Verify the disability finding and child’s own income.</p>\n<p>Example CALC-HH · PA-2026-12-11.1 Official sources: <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">S21</a> · <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a> · <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-general-eligibility\" target=\"_blank\" rel=\"noopener\">S25</a> · <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">S26</a> · <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">S37</a> · <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.282.html\" target=\"_blank\" rel=\"noopener\">S89</a> · <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-children-special-needs-ph95\" target=\"_blank\" rel=\"noopener\">PH95</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Social Security and other income, wages, countable resources, gifts, property, trust and ABLE transactions, marital and disability changes.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Respond to renewals, verification and disability requests; report changes as required. Confirm exact eligibility category before applying limits.</p>\n<p>Report required household, income, resource or coverage changes under the notice; the PA application gives the first ten days of the following month. Return renewal proof by the scheduled date. Record separate due dates for financial review, medical review, hearing and timely continuation. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-0600.pdf#page=17\" target=\"_blank\" rel=\"noopener\">[S36]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">[S35]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>DHS category notice, budget, bank and income records, disability evidence and exclusion documentation.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>An incomplete renewal can close an otherwise eligible case. PA describes a 90-day reconsideration opportunity for missing renewal information. A new substantive determination can carry separate hearing rights. Screen for MAWD, § 1619(b), former-SSI DAC protection and the appropriate MSP. <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">[S35]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals\" target=\"_blank\" rel=\"noopener\">[S94]</a> <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">[S21]</a> <a href=\"https://www.ssa.gov/ssi/spotlights/spot-medicaid.htm\" target=\"_blank\" rel=\"noopener\">[S09]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Flag financial changes, organize proof and identify potential continuation protections or alternative categories for review.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>How much can I save? Does DAC count? Can a trust distribution affect eligibility? Could MAWD apply?</p>\n<p>Is DAC always disregarded? No. Secure the SSI termination notice and initial or increased DAC award. The beneficiary must otherwise meet SSI requirements without the qualifying DAC benefit or increase. <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">[S21]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>PA DHS — https://www.pa.gov/agencies/dhs</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-general-eligibility\" target=\"_blank\" rel=\"noopener\">S25 PA DHS, Medicaid General Eligibility, income and resource sections</a></p>\n<p><a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">S26 55 Pa. Code § 140.231(a), net family income</a></p>\n<p><a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">S21 42 U.S.C. § 1383c(c), former SSI recipients receiving child insurance benefits</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24 PA DHS, FPIG, 138%, pregnancy/child and 2026 percentage tables</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">S37 PA DHS, MA and Payment of Long-Term Care, Income, Resources and Spousal Impoverishment</a></p>\n<p><a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.282.html\" target=\"_blank\" rel=\"noopener\">S89 55 Pa. Code §§ 140.281(b), 140.282, monthly income deductions</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">S34 PA 600 ECA, Rights and Responsibilities, change-reporting provision</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-0600.pdf#page=17\" target=\"_blank\" rel=\"noopener\">S36 PA 600, Fair Hearing, mailing date and hearing request, p. 17 of PDF</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">S35 PA DHS, Medicaid and CHIP Renewal Glossary, Reconsideration</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals\" target=\"_blank\" rel=\"noopener\">S94 PA DHS, Medicaid and CHIP Renewals, reconsideration</a></p>\n<p><a href=\"https://www.ssa.gov/ssi/spotlights/spot-medicaid.htm\" target=\"_blank\" rel=\"noopener\">S09 SSA, § 1619(b) continued Medicaid, conditions and individual threshold</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S41 PA DHS MAWD FAQs, eligibility, waiver and premium sections</a></p>\n<p><a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">S57 Medicare.gov, Medicare Savings Programs, QMB, SLMB and QI tables</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "hcbs-waivers",
  "title": "Medicaid HCBS Waivers",
  "short": "Medicaid HCBS Waivers",
  "group": "Pennsylvania Medicaid",
  "summary": "Home and Community-Based Services waivers provide qualifying individuals with services and supports in community settings. Financial and functional eligibility are separate.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Home and Community-Based Services waivers provide qualifying individuals with services and supports in community settings. Financial and functional eligibility are separate.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Confirm the named waiver, target population, authorized services, financial category and assessed level of care. P/FDS, Consolidated, Community Living and Community HealthChoices serve different groups. The person-centered plan must be reviewed at least annually and when needs change significantly or the individual requests review. Schedule the financial renewal separately. <a href=\"https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xhtml/CFR-2025-title42-vol4-sec441-301.html\" target=\"_blank\" rel=\"noopener\">[S38]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/disabilities-aging/documents/developmental-programs/PFDS-Waiver-Submitted_3-14-24.pdf#page=55\" target=\"_blank\" rel=\"noopener\">[S39]</a> <a href=\"https://www.pa.gov/services/dhs/apply-for-long-term-care-services\" target=\"_blank\" rel=\"noopener\">[S40]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/intellectual-disabilities-autism/pfds-waiver\" target=\"_blank\" rel=\"noopener\">[S98]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Medicaid HCBS Waivers</td>\n<td>For PA’s 2026 single-person special-income NMP route, 300% of the individual SSI federal rate is $2,982/month. At or below that income level PA lists $2,000 resources plus a $6,000 disregard. The CMS-confirmed January 2027 comparison is 3 × $1,029 = $3,087; verify the PA case category, instructions and rounding before applying it. <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">[S37]</a> <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">[S01]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S59]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Identify which income the route counts before using the limit. Review gross Social Security, pensions, resources, transfers and applicable spousal protections. In 2026 the community-spouse resource allowance is generally half combined countable resources, bounded by $32,532 and $162,660 (from January 2027, $33,744 and $168,720); document the assessment date and PA 1572. A former-SSI DAC disregard or MAWD requires independent qualification. Do not apply a facility private-pay spend-down to all home care. <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">[S37]</a> <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">[S21]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S59]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Single adult, $2,950 countable monthly income and $7,200 countable property before the $6,000 disregard: $1,200 remains against $2,000. At $3,100 countable income the NMP income comparison fails. A qualified worker could still meet MAWD; e.g., $1,000 gross SSDI + $2,100 wages gives $980 + ($2,100 − $65)/2 = $1,997.50, below $3,325 for one in 2026, assuming no other income. Verify clinical and service eligibility separately. <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">[S37]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">[S24]</a></p>\n<p>Assume DHS confirms an unmarried adult uses the 300%-of-SSI route. $2,000 countable Social Security plus $950 pension is $2,950, or $32 below $2,982 in 2026. Countable property of $7,200 less Pennsylvania’s $6,000 disregard leaves $1,200 against $2,000. A different $3,100 income is $118 above this route. Check other Medicaid categories, clinical eligibility and the service notice.</p>\n<p>Example CALC-HCBS · PA-2026-12-11.1 Official sources: <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">S21</a> · <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">S37</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S41</a> · <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S59</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Income and resources under the actual Medicaid pathway; level of care, functional needs, service plans, authorized supports, providers and coordinator communications.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track financial renewals and separate functional reassessments; respond to medical evidence requests and service reduction notices.</p>\n<p>Upload the waiver notice, financial budget, service plan, level-of-care decision, pay records and renewal receipt. Tell the coordinator when needs or living arrangements change and report financial changes to DHS on its schedule. One submission may not satisfy both recipients. <a href=\"https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xhtml/CFR-2025-title42-vol4-sec441-301.html\" target=\"_blank\" rel=\"noopener\">[S38]</a> <a href=\"https://www.pa.gov/services/dhs/apply-for-long-term-care-services\" target=\"_blank\" rel=\"noopener\">[S40]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Waiver enrollment, DHS category notice, service plan, assessments, medical records, coordinator contacts and authorizations.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Loss of level of care, an unprotected resource transfer, a change in financial category or failure to complete the financial renewal can each require a different response. Screen alternative financial eligibility and preserve the service decision and appeal deadline. <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">[S37]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">[S35]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-0600.pdf#page=17\" target=\"_blank\" rel=\"noopener\">[S36]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Track both kinds of reviews, preserve service history and flag possible alternative financial pathways, including MAWD when applicable.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can I earn more and keep services? What if I miss a reassessment? What if support hours are reduced?</p>\n<p>Can I subtract every medical bill from income? DHS describes a six-month facility MNO standard of $2,550 and a facility-cost deduction. A home-care spend-down needs authority for the particular waiver and expense. Obtain a written calculation before relying on it. <a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">[S37]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/contact/dhs-offices/documents/oltl/supplemental_resources/c_091256.pdf#page=17\" target=\"_blank\" rel=\"noopener\">[S81]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>PA DHS — https://www.pa.gov/agencies/dhs</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xhtml/CFR-2025-title42-vol4-sec441-301.html\" target=\"_blank\" rel=\"noopener\">S38 42 C.F.R. § 441.301(c)(3), review of person-centered plan</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/disabilities-aging/documents/developmental-programs/PFDS-Waiver-Submitted_3-14-24.pdf#page=55\" target=\"_blank\" rel=\"noopener\">S39 PA P/FDS waiver application, Appendix B, level-of-care reevaluation</a></p>\n<p><a href=\"https://www.pa.gov/services/dhs/apply-for-long-term-care-services\" target=\"_blank\" rel=\"noopener\">S40 PA DHS, Apply for Long-Term Care Services, application and assessment</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/intellectual-disabilities-autism/pfds-waiver\" target=\"_blank\" rel=\"noopener\">S98 PA DHS, P/FDS Waiver, current amendment and eligibility</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/aging-physical-disabilities/medicaid-payment-long-term-care\" target=\"_blank\" rel=\"noopener\">S37 PA DHS, MA and Payment of Long-Term Care, Income, Resources and Spousal Impoverishment</a></p>\n<p><a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01 SSA annual fact sheet, disability thresholds, SSI payment, resources and student exclusion</a></p>\n<p><a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S59 CMS November 24 bulletin, 2027 SSI, Spousal Impoverishment and MSP Resource Standards, pp. 1–3</a></p>\n<p><a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1383c/\" target=\"_blank\" rel=\"noopener\">S21 42 U.S.C. § 1383c(c), former SSI recipients receiving child insurance benefits</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S41 PA DHS MAWD FAQs, eligibility, waiver and premium sections</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24 PA DHS, FPIG, 138%, pregnancy/child and 2026 percentage tables</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">S34 PA 600 ECA, Rights and Responsibilities, change-reporting provision</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">S35 PA DHS, Medicaid and CHIP Renewal Glossary, Reconsideration</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-0600.pdf#page=17\" target=\"_blank\" rel=\"noopener\">S36 PA 600, Fair Hearing, mailing date and hearing request, p. 17 of PDF</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/contact/dhs-offices/documents/oltl/supplemental_resources/c_091256.pdf#page=17\" target=\"_blank\" rel=\"noopener\">S81 PA DHS predecessor, Eligibility for Payment of LTC and HCBS, pp. 16–17</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "mawd",
  "title": "MAWD — Medicaid for Workers with Disabilities",
  "short": "MAWD",
  "group": "Pennsylvania Medicaid",
  "summary": "MAWD helps qualifying Pennsylvania workers with disabilities obtain or maintain Medicaid. It has separate employment, disability, financial and premium requirements.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>MAWD helps qualifying Pennsylvania workers with disabilities obtain or maintain Medicaid. It has separate employment, disability, financial and premium requirements.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Pennsylvania’s working-disabled group generally requires age 16 through 64, paid work, a qualifying disability and financial eligibility. Paid self-employment can qualify. The ordinary disabled-worker group has no minimum hours requirement; the medically improved group has separate prior coverage, hours and wage tests. Qualifying workers can receive waiver services through MAWD if they continue to meet waiver conditions. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S42]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/2025-11-12-ltss-subcommittee-meeting-transcript.pdf#page=16\" target=\"_blank\" rel=\"noopener\">[S74]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/informationforadvocatesandstakeholders/managed_long-term_services_and_supports_subcommittee/10%2004%2022%20MLTSS%20Subcommittee%20Meeting%20Transcript.pdf#page=19\" target=\"_blank\" rel=\"noopener\">[S75]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>MAWD</td>\n<td>For one in 2026, 250% FPIG is $3,325/month in countable income. The countable resource standard is $10,000. For a married applicant review both spouses’ income and accessible resources, including the spouse’s retirement-account exclusion. Current PA materials use inconsistent “below” and “at or below” wording at the income boundary. Ask for the CAO’s written budget at exactly $3,325. Never use this number as a gross wage ceiling. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S42]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">[S24]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Separate wages from Social Security. Apply the general $20 exclusion once, the $65 earned exclusion, allowable work expenses in the applicable order and the one-half earned-income exclusion. Document household and spouse for eligibility. The usual premium is 5% of the individual’s countable income; do not automatically include the spouse’s income in the premium base. Excluded home and vehicle need separate coding. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S42]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/2025-11-12-ltss-subcommittee-meeting-transcript.pdf#page=16\" target=\"_blank\" rel=\"noopener\">[S74]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/informationforadvocatesandstakeholders/managed_long-term_services_and_supports_subcommittee/10%2004%2022%20MLTSS%20Subcommittee%20Meeting%20Transcript.pdf#page=19\" target=\"_blank\" rel=\"noopener\">[S75]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>1. Start with $1,020 gross SSDI and $3,265 gross wages. Total receipts are $4,285 for this single worker in December 2026.</p>\n<p>2. Apply the general $20 exclusion to SSDI. Count $1,000 of unearned income.</p>\n<p>3. From wages subtract $65 and $200 of approved, unreimbursed impairment-related work expenses. Half of the remaining $3,000 counts, or $1,500.</p>\n<p>4. Add $1,000 and $1,500. Countable income is $2,500 against the $3,325 individual guide. At 5%, the estimated individual premium is $125.</p>\n<p>5. Without the $200 expense deduction, countable income is $2,600 and the estimated premium is $130. The DHS budget and invoice identify the actual allowance and premium.</p>\n<p>Example CALC-MAWD · PA-2026-12-11.1 Official sources: <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S41</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S42</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">S43</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/2025-11-12-ltss-subcommittee-meeting-transcript.pdf#page=16\" target=\"_blank\" rel=\"noopener\">S74</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/informationforadvocatesandstakeholders/managed_long-term_services_and_supports_subcommittee/10%2004%2022%20MLTSS%20Subcommittee%20Meeting%20Transcript.pdf#page=19\" target=\"_blank\" rel=\"noopener\">S75</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Paid employment, wages, countable income after applicable deductions, resources, work expenses and premium obligations.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track premium payments, renewals, employment changes and verification requests. Review Workers with Job Success if earnings increase.</p>\n<p>Keep PA 600 WD, disability determination, current wage or self-employment proof, resource statements and the premium invoice. Report changes on the DHS schedule, track due dates on each invoice, and respond at renewal. Contact the CAO promptly about loss of work, hardship or a missed premium. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S42]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>MAWD approval and budget, pay stubs, resource records, premium notices and payment receipts.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Excess countable income/resources, interrupted employment or nonpayment can affect the case. A missing stub is a proof issue. For wages above the ordinary band, request WJS screening and check the preceding 12 months. For loss of a job or an extended illness, request the CAO good-cause exception. DHS describes up to two months with no premium during an approved period; screen other categories as well. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Track employment, premiums and financial changes; organize proof and flag possible WJS or waiver interactions.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can I earn more? What if I stop working temporarily? What if I miss a premium? Can I keep waiver services?</p>\n<p>Will taking a raise end my waiver? Ask for a revised MAWD budget, premium and waiver-category determination. A raise may change the premium while services continue. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>PA DHS — https://www.pa.gov/agencies/dhs</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S41 PA DHS MAWD FAQs, eligibility, waiver and premium sections</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S42 PA DHS PA 600 WD, eligibility and documentation, pp. 1–4</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">S43 PA DHS FY 2026–27 Blue Book, MAWD and WJS, PDF p. 129</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/2025-11-12-ltss-subcommittee-meeting-transcript.pdf#page=16\" target=\"_blank\" rel=\"noopener\">S74 PA DHS LTSS Subcommittee transcript, November 12, 2025, pp. 15–17, budget methodology</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/about/dhs-information/documents/informationforadvocatesandstakeholders/managed_long-term_services_and_supports_subcommittee/10%2004%2022%20MLTSS%20Subcommittee%20Meeting%20Transcript.pdf#page=19\" target=\"_blank\" rel=\"noopener\">S75 PA DHS MLTSS Subcommittee transcript, October 4, 2022, p. 19, individual premium base</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24 PA DHS, FPIG, 138%, pregnancy/child and 2026 percentage tables</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">S34 PA 600 ECA, Rights and Responsibilities, change-reporting provision</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#scenarios"
 },
 {
  "slug": "workers-with-job-success",
  "title": "Workers with Job Success (WJS)",
  "short": "Workers with Job Success (WJS)",
  "group": "Pennsylvania Medicaid",
  "summary": "WJS is a Pennsylvania MAWD pathway for qualifying workers with higher countable income and required prior MAWD participation.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>WJS is a Pennsylvania MAWD pathway for qualifying workers with higher countable income and required prior MAWD participation.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>WJS is a continuation route for qualifying workers with the immediately preceding 12 consecutive months in MAWD. Verify employment, disability, age, eligibility group and enrollment history. A new applicant cannot establish WJS from current pay alone. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S42]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Workers with Job Success (WJS)</td>\n<td>DHS screens a one-person 2026 budget above $3,325 (250%) through $7,980 (600%). Act 69 uses “less than 600%” and a federal minimum-wage condition. DHS describes paid employment without a minimum earnings requirement. Request a written CAO determination at $7,980 or for disputed compensation. The 450% point is $5,985. At entry countable resources must be at most $10,000; after enrollment, accumulation above $10,000 can be allowed while the person remains in WJS. Recheck entry after a break. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/pmw-22391-316-medical-assistance-for-workers-with-disabilities-mawd-workers-with-job-success-cola-adjusted-gross-income-maximum-amount.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S44]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">[S24]</a> <a href=\"https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?ActNum=0069.&amp;SessInd=0&amp;SessYr=2021&amp;txtType=PDF\" target=\"_blank\" rel=\"noopener\">[S73]</a> <a href=\"https://www.pa.gov/services/dhs/apply-for-medical-assistance-for-workers-with-disabilities-mawd\" target=\"_blank\" rel=\"noopener\">[S90]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Use the applicable MAWD deductions, then identify the premium band. Ordinary WJS premium is 7.5% of the individual’s countable income. Above 450% FPIG, also check the most recent federal return. For 2026, reported AGI at or above $148,869.80 together with countable income above 450% triggers the $1,151 monthly full-cost premium. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/pmw-22391-316-medical-assistance-for-workers-with-disabilities-mawd-workers-with-job-success-cola-adjusted-gross-income-maximum-amount.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S44]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Assume one worker completes 12 consecutive MAWD months, meets the employment requirement and has $9,500 countable resources at entry. With wages alone of $8,085, subtract $20 and $65 and halve the $8,000 remainder. $4,000 is between $3,325 and $5,985. The ordinary premium estimate is $4,000 × 7.5% = $300. At $6,100 countable and latest-return AGI $140,000, the estimate is $457.50 before billing rounding. With AGI $150,000, the 2026 full-cost premium is $1,151.</p>\n<p>Example CALC-WJS · PA-2026-12-11.1 Official sources: <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S41</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S42</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">S43</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/pmw-22391-316-medical-assistance-for-workers-with-disabilities-mawd-workers-with-job-success-cola-adjusted-gross-income-maximum-amount.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S44</a> · <a href=\"https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?ActNum=0069.&amp;SessInd=0&amp;SessYr=2021&amp;txtType=PDF\" target=\"_blank\" rel=\"noopener\">S73</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Prior MAWD history, continued employment, countable income, applicable resource rules and premiums.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track transition eligibility, renewals, premium payments and agency requests. Do not assume a higher income alone qualifies.</p>\n<p>Provide the MAWD enrollment history, employment evidence, current income budget, latest Form 1040, entry resources, WJS decision and premium invoice. Report required changes under PA deadlines and follow the specific renewal and premium dates. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S42]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>MAWD history, WJS approval, budget, employment proof and premium receipts.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Income above 600%, loss of work or a lapse in premium payment requires prompt review. Missing tax or work proof may delay a decision even with qualifying income. Check ordinary MAWD or another coverage group if earnings fall. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S41]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Organize transition evidence and track premiums and review dates.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>When can I transition? What happens if earnings fall? Can I retain Medicaid and waiver services?</p>\n<p>Must I reduce my savings to $10,000 every month? DHS distinguishes initial entry from later accumulation. Keep the original entry determination, particularly if coverage was interrupted. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">[S43]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>PA DHS — https://www.pa.gov/agencies/dhs</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/budget-information/2026-2027-dhs-blue-book.pdf#page=129\" target=\"_blank\" rel=\"noopener\">S43 PA DHS FY 2026–27 Blue Book, MAWD and WJS, PDF p. 129</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-600-wd.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S42 PA DHS PA 600 WD, eligibility and documentation, pp. 1–4</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/pmw-22391-316-medical-assistance-for-workers-with-disabilities-mawd-workers-with-job-success-cola-adjusted-gross-income-maximum-amount.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S44 PA DHS PMW-22391-316, WJS adjusted gross income maximum</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24 PA DHS, FPIG, 138%, pregnancy/child and 2026 percentage tables</a></p>\n<p><a href=\"https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?ActNum=0069.&amp;SessInd=0&amp;SessYr=2021&amp;txtType=PDF\" target=\"_blank\" rel=\"noopener\">S73 Act of July 1, 2021, P.L. 374, No. 69, §§ 1–2 (amending Tobacco Settlement Act §§ 1502–1503)</a></p>\n<p><a href=\"https://www.pa.gov/services/dhs/apply-for-medical-assistance-for-workers-with-disabilities-mawd\" target=\"_blank\" rel=\"noopener\">S90 PA DHS, Apply for MAWD, WJS qualifications</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">S34 PA 600 ECA, Rights and Responsibilities, change-reporting provision</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/individual-pages/mawd/mawd-faq.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S41 PA DHS MAWD FAQs, eligibility, waiver and premium sections</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#scenarios"
 },
 {
  "slug": "snap",
  "title": "SNAP — Supplemental Nutrition Assistance Program",
  "short": "SNAP",
  "group": "Food Assistance",
  "summary": "SNAP provides food assistance to eligible households. Household composition, income and allowable deductions can affect eligibility and allotments.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>SNAP provides food assistance to eligible households. Household composition, income and allowable deductions can affect eligibility and allotments.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Identify who buys and prepares food together. Spouses living together and most children under 22 living with a parent belong in the same household. Check PA categorical eligibility, any separate resource test and qualifying elderly (60+) or disabled status. Work registration and the time-limited work rule are separate. Affected adults ages 18–64 generally need 80 hours/month or a qualifying exemption to continue beyond three countable months in 36. Screen incapacity, pregnancy, dependent child under 14 and other exclusions using the PA list. <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/snap/snap-work-requirements-abawds?ftag=MSFd61514f\" target=\"_blank\" rel=\"noopener\">[S52]</a> <a href=\"https://www.pa.gov/agencies/dhs/newsroom/increases-to-snap-benefit-amounts-following-annual-adjustment\" target=\"_blank\" rel=\"noopener\">[S45]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>SNAP</td>\n<td>Effective October 1, 2026–September 30, 2027, PA’s one-/two-person public gross guides are $2,660/$3,608 and maximum allotments $306/$562. Standard deduction is $217 for one to three. Ordinary shelter cap $769; no cap for a household with a qualifying elderly or disabled member. Previously, through September 2026, the one-person guide was $2,610, maximum $298, standard deduction $209 and shelter cap $744. FY 2027 regular net limits are $1,330 for one and $1,804 for two. The federal fiscal year crosses January 1. <a href=\"https://www.pa.gov/agencies/dhs/newsroom/increases-to-snap-benefit-amounts-following-annual-adjustment\" target=\"_blank\" rel=\"noopener\">[S45]</a> <a href=\"https://health.alaska.gov/media/apzdxrwr/snap-fy-2027-cola-memo.pdf#page=6\" target=\"_blank\" rel=\"noopener\">[S46]</a> <a href=\"https://www.fna.usda.gov/snap/allotment/cola/fy26\" target=\"_blank\" rel=\"noopener\">[S47]</a> <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a> <a href=\"https://www.fna.usda.gov/snap/allotment/cola\" target=\"_blank\" rel=\"noopener\">[S99]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Add gross wages and countable unearned income. Subtract 20% of wages, the household standard deduction, qualifying dependent care needed for work/training, eligible medical expenses above $35 for qualifying members and other authorized deductions. Then deduct allowable rent plus the applicable utility standard or allowable costs in excess of half adjusted income, subject to the cap if applicable. PA limits LIHEAP-based heating allowance eligibility to households with an elderly or disabled member; ask separately about verified heating or cooling expenses. Compare resulting net income with the applicable test. Apply the allotment and minimum rules. SSDI/DAC receive no 20% earned deduction. <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a> <a href=\"https://health.alaska.gov/media/apzdxrwr/snap-fy-2027-cola-memo.pdf#page=6\" target=\"_blank\" rel=\"noopener\">[S46]</a> <a href=\"https://www.fna.usda.gov/snap/eligibility/deduction/standard-utility-allowances\" target=\"_blank\" rel=\"noopener\">[S49]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/snap/hsua\" target=\"_blank\" rel=\"noopener\">[S101]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>1. Add $1,000 wages and $700 SSDI for $1,700 gross. This two-person Pennsylvania household includes a qualifying disabled member. Gross is below the $3,608 December 2026 guide.</p>\n<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Two-person December 2026 budget</strong></th>\n<th><strong>Amount</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Gross / adjusted before shelter</td>\n<td>$1,700 / $1,045</td>\n</tr>\n<tr class=\"even\">\n<td>Shelter excess / net</td>\n<td>$377 / $668</td>\n</tr>\n<tr class=\"odd\">\n<td>Maximum less household contribution</td>\n<td>$562 − $201 = $361</td>\n</tr>\n<tr class=\"even\">\n<td>Missing shelter proof: estimated benefit</td>\n<td>$562 − $314 = $248 <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a> <a href=\"https://www.pa.gov/agencies/dhs/newsroom/increases-to-snap-benefit-amounts-following-annual-adjustment\" target=\"_blank\" rel=\"noopener\">[S45]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/ops-26-02-01-snap.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S50]</a></td>\n</tr>\n</tbody>\n</table>\n<p>2. Deduct $200 for earnings (20% of wages only), the $217 standard deduction, $173 qualifying dependent care and $65 medical expenses ($100 unreimbursed less $35). The balance is $1,045.</p>\n<p>3. Divide $1,045 by two and round $522.50 to $523. The $900 rent includes utilities. The excess shelter deduction is $900 − $523 = $377.</p>\n<p>4. Subtract $377 from $1,045. Net income is $668, below the $1,804 two-person federal net guide.</p>\n<p>5. Multiply $668 by 30% and round $200.40 up to $201. The $562 two-person maximum less $201 gives an estimated $361 for the full month.</p>\n<p>If an agency budget instead verifies an additional $100 of allowable utility costs, shelter becomes $1,000; excess is $477, net is $568, and $562 less $171 gives $391. The $100 is hypothetical. Use the household’s verified utility tier.</p>\n<p>Example CALC-SNAP · PA-2026-12-11.1 Official sources: <a href=\"https://www.pa.gov/agencies/dhs/newsroom/increases-to-snap-benefit-amounts-following-annual-adjustment\" target=\"_blank\" rel=\"noopener\">S45</a> · <a href=\"https://health.alaska.gov/media/apzdxrwr/snap-fy-2027-cola-memo.pdf#page=6\" target=\"_blank\" rel=\"noopener\">S46</a> · <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">S48</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/ops-26-02-01-snap.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S50</a> · <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter501/chap501toc.html\" target=\"_blank\" rel=\"noopener\">PA501</a> · <a href=\"https://www.fna.usda.gov/snap/allotment/cola/fy27\" target=\"_blank\" rel=\"noopener\">USDA27</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Wages, Social Security, household membership, food purchasing arrangements, shelter and utilities, qualifying dependent care and elderly/disabled medical expenses; applicable work rules and exemptions.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track recertification, semiannual reporting where applicable, interviews, required verification and interim reporting duties separately.</p>\n<p>Record SAR or change-reporting status. For covered SAR households PA calls for specified over-limit income, household moves and covered work-hour changes within ten days of the change. Use the case’s assigned reporting threshold. Return PA-564 with requested income proof by its printed date; a late/incomplete notice has a new deadline. Recertification follows the certification notice. A recipient may seek a hearing within 90 days of the notice mailing. <a href=\"https://www.pa.gov/agencies/dhs/resources/for-residents/semi-annual-reporting\" target=\"_blank\" rel=\"noopener\">[S51]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-0600.pdf#page=17\" target=\"_blank\" rel=\"noopener\">[S36]</a> <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>SNAP notice and budget, pay stubs, lease, utility proof, allowable medical receipts, submitted forms and confirmations.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>A missed SAR or recertification can suspend or close benefits. Under PA Ops Memo 26-02-01, shelter/utility verification is required at application and next renewal. Missing this proof alone generally removes the deduction rather than closing the case. In the example, removing all shelter proof gives $1,045 net, contribution $314 and estimated $248 instead of $361. Check a landlord letter, lease, receipt or utility bill and ask for a corrected budget. <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/ops-26-02-01-snap.pdf#page=1\" target=\"_blank\" rel=\"noopener\">[S50]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/for-residents/semi-annual-reporting\" target=\"_blank\" rel=\"noopener\">[S51]</a> <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Track reporting and recertification, organize expense evidence and flag missing proof or unresolved requests.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can medical expenses increase my allotment? What if I miss an interview? Why was SNAP reduced? Am I exempt from work rules?</p>\n<p>Why can a person above a published gross screen still qualify? A household with a qualifying elderly/disabled member can be assessed under the regular net-income and resource rules even when outside the PA expanded categorical gross screen. Household composition, deductions and accessible resources matter. The federal regular resource limits for FY 2027 are $3,000 or $4,750 with a qualifying elderly/disabled member; PA broad-based categorical eligibility generally has no asset ceiling. The dollar guide cannot decide the case. <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a> <a href=\"https://www.pa.gov/agencies/dhs/newsroom/increases-to-snap-benefit-amounts-following-annual-adjustment\" target=\"_blank\" rel=\"noopener\">[S45]</a> <a href=\"https://www.fna.usda.gov/snap/eligibility/elderly-disabled-special-rules\" target=\"_blank\" rel=\"noopener\">[S77]</a> <a href=\"https://www.fna.usda.gov/snap/broad-based-categorical-eligibility\" target=\"_blank\" rel=\"noopener\">[S78]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>PA DHS — https://www.pa.gov/agencies/dhs; USDA — https://www.fns.usda.gov/snap</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">S48 7 C.F.R. §§ 273.1–.2, .7–.12, .14, .24, household, budgets, reporting and certification</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/snap/snap-work-requirements-abawds?ftag=MSFd61514f\" target=\"_blank\" rel=\"noopener\">S52 PA DHS, SNAP Work Requirements, covered population and exemptions</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/newsroom/increases-to-snap-benefit-amounts-following-annual-adjustment\" target=\"_blank\" rel=\"noopener\">S45 PA DHS, Annual SNAP Adjustment, household-size table and minimum</a></p>\n<p><a href=\"https://health.alaska.gov/media/apzdxrwr/snap-fy-2027-cola-memo.pdf#page=6\" target=\"_blank\" rel=\"noopener\">S46 USDA memorandum of August 21, 2026, FY 2027 COLA attachment, p. 6, 48 states</a></p>\n<p><a href=\"https://www.fna.usda.gov/snap/allotment/cola/fy26\" target=\"_blank\" rel=\"noopener\">S47 USDA, FY 2026 SNAP COLA, 48 states</a></p>\n<p><a href=\"https://www.fna.usda.gov/snap/allotment/cola\" target=\"_blank\" rel=\"noopener\">S99 USDA FY 2027 SNAP COLA, tables 1–2, net and gross limits</a></p>\n<p><a href=\"https://www.fna.usda.gov/snap/eligibility/deduction/standard-utility-allowances\" target=\"_blank\" rel=\"noopener\">S49 USDA, Standard Utility Allowances, state-specific utility standards</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/snap/hsua\" target=\"_blank\" rel=\"noopener\">S101 PA DHS, Heating and Shelter Utility Allowance, LIHEAP and separate utility expense</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/for-residents/semi-annual-reporting\" target=\"_blank\" rel=\"noopener\">S51 PA DHS, Semi-Annual Reporting, PA-564, intervening changes and late notice</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/services/assistance/documents/benefits-applications/pa-0600.pdf#page=17\" target=\"_blank\" rel=\"noopener\">S36 PA 600, Fair Hearing, mailing date and hearing request, p. 17 of PDF</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/oim-pcs-and-ops-memos/ops-26-02-01-snap.pdf#page=1\" target=\"_blank\" rel=\"noopener\">S50 PA DHS Ops Memo 26-02-01, shelter and utility verification</a></p>\n<p><a href=\"https://www.fna.usda.gov/snap/eligibility/elderly-disabled-special-rules\" target=\"_blank\" rel=\"noopener\">S77 USDA, SNAP Special Rules for the Elderly or Disabled, income and resources</a></p>\n<p><a href=\"https://www.fna.usda.gov/snap/broad-based-categorical-eligibility\" target=\"_blank\" rel=\"noopener\">S78 USDA, Broad-Based Categorical Eligibility, Pennsylvania row</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "medicare",
  "title": "Medicare",
  "short": "Medicare",
  "group": "Medicare",
  "summary": "Medicare provides health coverage based on age, disability or other qualifying circumstances; basic entitlement generally has no ordinary asset test.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Medicare provides health coverage based on age, disability or other qualifying circumstances; basic entitlement generally has no ordinary asset test.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Part A covers hospital insurance and Part B medical insurance. Eligibility may arise at 65, after qualifying disability entitlement or through disease-specific pathways. Under-65 disability entitlement generally leads to automatic coverage after 24 months; ALS can start with the first month of disability benefits. End-stage renal disease has separate start and end rules. <a href=\"https://www.medicare.gov/publications/10050-medicare-and-you.pdf#page=15\" target=\"_blank\" rel=\"noopener\">[S54]</a> <a href=\"https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start\" target=\"_blank\" rel=\"noopener\">[S55]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Medicare</td>\n<td>Ordinary Medicare has no asset ceiling or low-income eligibility formula. The standard Part B monthly premium/annual deductible is $202.90/$283 for 2026 and $209.40/$292 for 2027. Higher-income adjustments and MSP payment may change the amount withheld. Part A’s inpatient deductible is per benefit period, $1,736 in 2026 and $1,776 in 2027. <a href=\"https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles\" target=\"_blank\" rel=\"noopener\">[S56]</a> <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Use the Medicare entitlement date, basis, enrollment and any working-disabled extension to determine coverage. Analyze tax-return income separately for income-related premiums. A trust balance, ABLE account or larger bank deposit does not itself terminate Medicare. Check Part D Extra Help separately. <a href=\"https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles\" target=\"_blank\" rel=\"noopener\">[S56]</a> <a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">[S20]</a> <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>A worker receiving SSDI returns to employment. After the nine-month trial, cash can stop for SGA while most qualifying workers with continuing disability can keep Medicare for at least 93 consecutive months after the trial. In 2027 two months of standard Part B premiums total $418.80 before assistance or adjustments. Confirm who pays before budgeting a reduction in the SSA deposit. <a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">[S20]</a> <a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">[S14]</a> <a href=\"https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles\" target=\"_blank\" rel=\"noopener\">[S56]</a></p>\n<p>Assume the standard premium, no assistance, penalty or income-related adjustment. For two months in 2026, $202.90 × 2 = $405.80. For January and February 2027, $209.40 × 2 = $418.80. If the state pays both premiums, the beneficiary’s share of those standard premiums is $0.</p>\n<p>Example CALC-MED · PA-2026-12-11.1 Official sources: <a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">S14</a> · <a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">S20</a> · <a href=\"https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles\" target=\"_blank\" rel=\"noopener\">S56</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Part A/B entitlement, disability work incentives, premiums, employer coverage, Medicare Advantage and Part D enrollment.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track enrollment opportunities, premium notices, plan changes and coordination with other coverage.</p>\n<p>Keep the entitlement notice, Medicare card, Part D or Advantage plan notice, employment coverage dates and MSP decision. For qualifying current-employment group coverage, the Part B special enrollment window generally ends eight months after employment or coverage ends, whichever occurs first. COBRA does not restart it. Confirm the exact window and the evidence on the Medicare enrollment page. <a href=\"https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start\" target=\"_blank\" rel=\"noopener\">[S55]</a> <a href=\"https://www.medicare.gov/publications/10050-medicare-and-you.pdf#page=15\" target=\"_blank\" rel=\"noopener\">[S54]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Medicare card, entitlement dates, plan records, premium notices and assistance determinations.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Missed premium payments or an enrollment deadline can interrupt coverage or cause penalties. Disability cessation and end-stage renal disease have separate rules. Recheck MSP, QDWI or premium Part A if work changes entitlement. For most people aging into Medicare, initial enrollment spans the three months before the 65th-birthday month, that month, and three following months. The Part D/Advantage annual election is separate from Part B enrollment. <a href=\"https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start\" target=\"_blank\" rel=\"noopener\">[S55]</a> <a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">[S20]</a> <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://www.ssa.gov/medicare/plan/when-to-sign-up\" target=\"_blank\" rel=\"noopener\">[S91]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Organize coverage records, track notices and flag interactions with SSDI, Medicaid and premium assistance.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can Medicare continue if I return to work? Why did my premium change? How do Medicare and Medicaid work together?</p>\n<p>If an SSDI check stops, should I cancel Part B? Verify Medicare status and whether DHS is paying the premium before changing coverage. An SSA cash decision alone cannot answer the question. <a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">[S20]</a> <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>Medicare — https://www.medicare.gov/</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.medicare.gov/publications/10050-medicare-and-you.pdf#page=15\" target=\"_blank\" rel=\"noopener\">S54 CMS, Medicare &amp; You, disability and ALS, enrollment section</a></p>\n<p><a href=\"https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start\" target=\"_blank\" rel=\"noopener\">S55 Medicare.gov, When does Medicare coverage start, special enrollment</a></p>\n<p><a href=\"https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles\" target=\"_blank\" rel=\"noopener\">S56 CMS, Medicare Parts A &amp; B Premiums and Deductibles, Part B</a></p>\n<p><a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">S57 Medicare.gov, Medicare Savings Programs, QMB, SLMB and QI tables</a></p>\n<p><a href=\"https://www.ssa.gov/redbook/eng/extended-medicare-coverage.htm\" target=\"_blank\" rel=\"noopener\">S20 SSA Red Book, Extended Medicare Coverage, duration</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">S60 SSA POMS HI 03001.005, resources chart and deemed groups</a></p>\n<p><a href=\"https://www.ssa.gov/redbook/eng/epe.htm\" target=\"_blank\" rel=\"noopener\">S14 SSA Red Book, Extended Period of Eligibility, reentitlement and grace months</a></p>\n<p><a href=\"https://www.ssa.gov/medicare/plan/when-to-sign-up\" target=\"_blank\" rel=\"noopener\">S91 SSA, When to sign up for Medicare, initial enrollment period</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "medicare-savings-programs",
  "title": "QMB, SLMB and QI — Medicare Savings Programs",
  "short": "QMB, SLMB and QI",
  "group": "Medicare",
  "summary": "QMB can help with Medicare premiums and covered cost sharing; SLMB and QI generally help with Part B premiums. Each has separate eligibility rules.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>QMB can help with Medicare premiums and covered cost sharing; SLMB and QI generally help with Part B premiums. Each has separate eligibility rules.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Pennsylvania determines each Medicare Savings Program category. QMB pays eligible Part A/B premiums and Medicare-covered cost sharing; providers cannot bill a QMB beneficiary for covered cost sharing. SLMB and QI generally pay Part B premiums only and require Part A and B. QI is unavailable with other Medicaid eligibility, has a yearly application and gives priority to prior recipients within available funding. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>QMB, SLMB and QI</td>\n<td>2026 Medicare.gov monthly screens, single/couple: QMB $1,350/$1,824; SLMB $1,616/$2,184; QI $1,816/$2,455. Resource standard $9,950/$14,910 for all three. From January 1, 2027 resources become $10,320/$15,470. The new resource standard does not establish the 2027 income figures. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S59]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S58]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>The published federal income guides already include the $20 general disregard. For a net calculation compare against the underlying FPIG band: QMB up to 100%, SLMB above QMB and below 120%, QI from 120% to below 135%, subject to state rules. Use the agency’s exact unrounded boundary. Spousal income/resources and exclusions matter; count available cash and investments, exclude qualifying home and vehicle. <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S58]</a> <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">[S26]</a> <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://secure.ssa.gov/poms.nsf/%20lnx/0600815023\" target=\"_blank\" rel=\"noopener\">[S92]</a> At exactly 120% in Pennsylvania, ask DHS to confirm the category. See 55 Pa. Code § 140.231(b) and the PA MIPPA contract.</p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Single, no wages, $9,000 countable savings plus excluded home. QMB: $1,340 monthly Social Security − $20 = $1,320, below $1,330. SLMB: $1,500 − $20 = $1,480, between $1,330 and $1,596. QI: $1,700 − $20 = $1,680, above $1,596 and below $1,795.50 (135%). Assume Medicare prerequisites and no other Medicaid eligibility for QI. Each passes the 2026 resource screen. <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">[S24]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S58]</a> <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a></p>\n<table style=\"width:99%;\">\n<thead>\n<tr class=\"header\">\n<th><strong>Program</strong></th>\n<th><strong>2026 monthly guide, single / couple</strong></th>\n<th><strong>What assistance covers</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>QMB</td>\n<td>$1,350 / $1,824</td>\n<td>Part A/B premiums and covered cost sharing.</td>\n</tr>\n<tr class=\"even\">\n<td>SLMB</td>\n<td>$1,616 / $2,184</td>\n<td>Part B premium.</td>\n</tr>\n<tr class=\"odd\">\n<td>QI</td>\n<td>$1,816 / $2,455</td>\n<td>Part B premium. Annual application, no other Medicaid eligibility. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a></td>\n</tr>\n</tbody>\n</table>\n<p>First verify Part A and the applicable assistance group. In 2026 an otherwise qualified single disabled worker who lost premium-free Part A because of work has $5,085 wages, no unearned income and $3,500 countable resources. Subtract $20 and $65 and halve $5,000. Countable income $2,500 is within the $2,660 QDWI income standard and $3,500 is within $4,000. If all other conditions are met, QDWI helps pay the Part A premium.</p>\n<p>Example CALC-MSP · PA-2026-12-11.1 Official sources: <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a> · <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">S57</a> · <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S58</a> · <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S59</a> · <a href=\"https://secure.ssa.gov/poms.nsf/%20lnx/0600815023\" target=\"_blank\" rel=\"noopener\">S92</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Income, countable resources, gifts, Medicare enrollment, Medicaid status and premium assistance.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track DHS renewals, financial verification and changes in program status. QI has distinct Medicaid eligibility restrictions.</p>\n<p>Apply through DHS. Keep the category decision, Medicare card, SSA gross-benefit statement and current resource proofs; follow the renewal and change-reporting instructions. For QI submit the annual application. For QMB billing show the card and request correction even if Medicaid paid the provider nothing. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>DHS category notice, income and resource proof, Medicare records and premium withholding notices.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Increased countable resources can affect all three programs. An income increase may move someone to another MSP. Missing a renewal is a separate risk. Loss of a premium subsidy may reduce the net Social Security deposit without changing gross entitlement. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">[S35]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Distinguish the programs, organize proof and flag potential alternative assistance.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can a gift affect QMB? Should I be billed Medicare-covered copays? Could SLMB or QI apply if QMB ends?</p>\n<p>Does losing QMB mean losing all Medicare assistance? Check SLMB, QI and the separate Extra Help decision. All three MSPs confer automatic Extra Help while the deeming rules apply. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>Medicare — https://www.medicare.gov/; PA DHS — https://www.pa.gov/agencies/dhs</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">S57 Medicare.gov, Medicare Savings Programs, QMB, SLMB and QI tables</a></p>\n<p><a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S59 CMS November 24 bulletin, 2027 SSI, Spousal Impoverishment and MSP Resource Standards, pp. 1–3</a></p>\n<p><a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S58 CMS, 2026 Dual Eligible Standards, MSP chart, pp. 1–2</a></p>\n<p><a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">S26 55 Pa. Code § 140.231(a), net family income</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.nsf/%20lnx/0600815023\" target=\"_blank\" rel=\"noopener\">S92 SSA POMS HI 00815.023, income tables and $20 exclusion</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24 PA DHS, FPIG, 138%, pregnancy/child and 2026 percentage tables</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">S34 PA 600 ECA, Rights and Responsibilities, change-reporting provision</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/medicaid/medicaid-chip-renewals/medicaid-chip-glossary\" target=\"_blank\" rel=\"noopener\">S35 PA DHS, Medicaid and CHIP Renewal Glossary, Reconsideration</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">S60 SSA POMS HI 03001.005, resources chart and deemed groups</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "qmb",
  "title": "QMB — Qualified Medicare Beneficiary",
  "short": "QMB",
  "group": "Medicare",
  "summary": "Qualified Medicare Beneficiary coverage helps pay Medicare premiums and covered cost sharing.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Qualified Medicare Beneficiary coverage helps pay Medicare premiums and covered cost sharing.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Verify Medicare Part A entitlement or the applicable conditional enrollment/buy-in route, state residence and the current QMB notice.</p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<p>2026 published monthly income screen $1,350 single/$1,824 couple. Resources $9,950/$14,910 in 2026 and $10,320/$15,470 from January 2027.</p>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Use countable family income up to 100% FPIG. The $20 exclusion is already reflected in the published screen.</p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Single person, $1,340 gross monthly Social Security minus $20 = $1,320 countable. Compare to $1,330 and check $9,000 countable resources against $9,950. Both screens pass. QMB can pay Medicare premiums and covered Medicare cost sharing.</p>\n<p>Example CALC-QMB · PA-2026-12-11.1 Official sources: <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a> · <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">S26</a> · <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">S57</a> · <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S58</a> · <a href=\"https://secure.ssa.gov/poms.nsf/%20lnx/0600815023\" target=\"_blank\" rel=\"noopener\">S92</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/hc-landing/documents/2026-mippa-contract.pdf#page=23\" target=\"_blank\" rel=\"noopener\">MIPPA</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Track the QMB effective date, Medicare billing and changes in countable income or resources.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Report required changes to DHS under the case notice and return the renewal on schedule. Show evidence of QMB to a provider requesting Medicare cost sharing.</p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>QMB determination, Medicare card, Explanation of Benefits, provider bill, SSA gross award, asset statements and renewal receipt.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Resource changes or an incomplete renewal can interrupt coverage. A Medicare provider’s bill alone does not establish loss of QMB.</p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Bene-Watch is designed to organize the eligibility notice and disputed bill, and track a requested correction.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can a provider collect a Medicare deductible from me? For services Medicare covers while QMB is active, federal law protects you from billing for Medicare cost sharing.</p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>Reviewed December 11, 2026. Medicare.gov program tables; CMS 2026 income and January 2027 resource standards; Pennsylvania change reporting. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S58]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S59]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>\n<p>See How It Works → Reporting and Forms or Household Vault. Return to Medicare Savings Programs or Definitions and Resources.</p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "slmb",
  "title": "SLMB — Specified Low-Income Medicare Beneficiary",
  "short": "SLMB",
  "group": "Medicare",
  "summary": "Specified Low-Income Medicare Beneficiary assistance pays the Part B premium for eligible beneficiaries.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Specified Low-Income Medicare Beneficiary assistance pays the Part B premium for eligible beneficiaries.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Verify both Medicare Part A and Part B and maintain the state premium assistance determination.</p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<p>2026 public income screen $1,616 single/$2,184 couple. Same resource standards as QMB: $9,950/$14,910 in 2026, $10,320/$15,470 in 2027.</p>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Review countable income in the band above QMB and below 120% FPIG, state methodology and actual effective month. At exactly 120% in Pennsylvania, ask DHS to confirm the category. See 55 Pa. Code § 140.231(b) and the PA MIPPA contract.</p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Single person with $1,500 Social Security minus $20 = $1,480, above $1,330 and below $1,596. Savings of $8,000 are within $9,950. Subject to other conditions, the assistance pays the Part B premium.</p>\n<p>Example CALC-SLMB · PA-2026-12-11.1 Official sources: <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a> · <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">S26</a> · <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">S57</a> · <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S58</a> · <a href=\"https://secure.ssa.gov/poms.nsf/%20lnx/0600815023\" target=\"_blank\" rel=\"noopener\">S92</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/hc-landing/documents/2026-mippa-contract.pdf#page=23\" target=\"_blank\" rel=\"noopener\">MIPPA</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Compare the DHS approval and the Medicare premium deduction on the next SSA notice.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Report changes to DHS and submit requested financial evidence by the due date. Check the award effective date if withholding continues.</p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Medicare A/B enrollment, DHS decision, SSA payment history, spouse information if applicable, renewal and receipts.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Growth in resources may affect eligibility; a wage increase may instead move the case toward QI. A missed renewal requires procedural follow-up.</p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Bene-Watch is designed to compare notices and record whom the household contacted about premium withholding.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Does SLMB cover coinsurance the way QMB does? SLMB pays the Part B premium. Review QMB or other Medicaid coverage for cost-sharing assistance.</p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>Reviewed December 11, 2026. Medicare.gov program tables; CMS 2026 income and January 2027 resource standards; Pennsylvania change reporting. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S58]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S59]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>\n<p>See How It Works → Reporting and Forms or Household Vault. Return to Medicare Savings Programs or Definitions and Resources.</p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "qi",
  "title": "QI — Qualifying Individual",
  "short": "QI",
  "group": "Medicare",
  "summary": "Qualifying Individual assistance pays Part B premiums under a state-administered, funding-limited program.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Qualifying Individual assistance pays Part B premiums under a state-administered, funding-limited program.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Have Medicare Parts A and B, apply each year and verify that the person is otherwise ineligible for Medicaid. Prior-year participants receive funding priority.</p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<p>2026 public income screen $1,816 single/$2,455 couple. Resources $9,950/$14,910 in 2026 and $10,320/$15,470 in 2027.</p>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Assess countable income from 120% to below 135% FPIG. Review household income and available resources; use the unrounded cut point at the boundary. At exactly 120% in Pennsylvania, ask DHS to confirm the category. See 55 Pa. Code § 140.231(b) and the PA MIPPA contract.</p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>Single person with $1,700 Social Security minus $20 = $1,680 countable. That falls between $1,596 and $1,795.50 (120% and 135% of the unrounded annual guideline divided by 12). $9,000 resources are within $9,950. Confirm other Medicaid status; QI assistance pays the Part B premium.</p>\n<p>Example CALC-QI · PA-2026-12-11.1 Official sources: <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24</a> · <a href=\"https://www.pacodeandbulletin.gov/secure/pacode/data/055/chapter140/s140.231.html\" target=\"_blank\" rel=\"noopener\">S26</a> · <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">S57</a> · <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S58</a> · <a href=\"https://secure.ssa.gov/poms.nsf/%20lnx/0600815023\" target=\"_blank\" rel=\"noopener\">S92</a> · <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/hc-landing/documents/2026-mippa-contract.pdf#page=23\" target=\"_blank\" rel=\"noopener\">MIPPA</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Track annual application, funding priority, Medicare enrollment, new Medicaid eligibility and the actual decision.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>DHS requires an annual QI application. Use the time and route on the state notice and keep a dated acknowledgment.</p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Prior and current QI notices, application date, Medicare A/B proof, income/resource documentation and Medicaid status.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Missing the annual application, eligibility for other Medicaid, a financial change or funding availability can affect QI. Review a separate Extra Help route if deemed status changes.</p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Bene-Watch is designed to flag the annual application and link the subsidy decision to the household’s Part D follow-up.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can I rely on last year’s approval? Reapply annually. Priority for a previous recipient does not establish an award for the next year.</p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>Reviewed December 11, 2026. Medicare.gov program tables; CMS 2026 income and January 2027 resource standards; Pennsylvania change reporting. <a href=\"https://www.medicare.gov/basics/costs/help/medicare-savings-programs\" target=\"_blank\" rel=\"noopener\">[S57]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S58]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S59]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>\n<p>See How It Works → Reporting and Forms or Household Vault. Return to Medicare Savings Programs or Definitions and Resources.</p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "extra-help",
  "title": "Medicare Extra Help",
  "short": "Medicare Extra Help",
  "group": "Medicare",
  "summary": "Extra Help assists with Medicare prescription drug costs. Eligibility may be automatic through another qualifying program or based on separate financial criteria.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>Extra Help assists with Medicare prescription drug costs. Eligibility may be automatic through another qualifying program or based on separate financial criteria.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Extra Help is the Part D low-income subsidy. Check automatic qualification first through full Medicaid, SSI or an eligible MSP. Otherwise apply to SSA and verify Medicare and Part D enrollment. Living with a spouse affects income and assets; dependent relatives receiving substantial support may affect family size. <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a> <a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">[S61]</a> <a href=\"https://www.ssa.gov/pubs/EN-05-10508.pdf#page=14\" target=\"_blank\" rel=\"noopener\">[S63]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Medicare Extra Help</td>\n<td>In 2026, the 150% FPIG amounts are $23,940 (one) and $32,460 (two) annually. Apply SSA’s below-150% test and refer exact boundary cases for review. Resource screens with burial allowance are $18,090/$36,100 in 2026 and $18,710/$37,340 in 2027. Without burial allowance the 2027 standards are $17,210/$34,340. <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a> <a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">[S61]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Annualize countable income. Generally allow the $20 monthly general exclusion and the $65 earned exclusion plus half remaining wages. Count spouse’s income when living together, with applicable exclusions; resources typically include liquid assets and nonhome real property. Verify whether each applicant expects to use resources for burial before applying up to $1,500 per person. No asset reduction is needed for an automatically deemed recipient to apply an independent screen. <a href=\"https://www.ssa.gov/OP_Home/handbook/handbook.26/handbook-2605.html\" target=\"_blank\" rel=\"noopener\">[S62]</a> <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a> <a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">[S61]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>A single applicant with steady $1,500 monthly Social Security and $465 wages counts $1,480 after the general exclusion and ($465 − $65)/2 = $200 of wages. $1,680 × 12 = $20,160, below $23,940 in 2026. From $17,500 resources subtract $1,500 for a qualifying burial intention. $16,000 is within the $16,590 base. Alternatively compare $17,500 directly with the $18,090 inclusive limit.</p>\n<p>Example CALC-LIS · PA-2026-12-11.1 Official sources: <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">S60</a> · <a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">S61</a> · <a href=\"https://www.ssa.gov/OP_Home/handbook/handbook.26/handbook-2605.html\" target=\"_blank\" rel=\"noopener\">S62</a> · <a href=\"https://secure.ssa.gov/poms.nsf/lnx/0603020055\" target=\"_blank\" rel=\"noopener\">LISINC</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Income, resources, gifts, Medicaid, SSI and Medicare Savings Program status; prescription plan notices.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Track redetermination requests, automatic eligibility changes and plan communications.</p>\n<p>Use SSA-1020 for a separate application and SSA-1026 when selected for review. SSA’s annual review instructions specify a 30-day return. Report life-changing events such as marriage, separation or death of a spouse and preserve the effective-date letter. Loss of automatic status requires review of the notice and opportunity to apply directly. <a href=\"https://www.ssa.gov/pubs/EN-05-10508.pdf#page=14\" target=\"_blank\" rel=\"noopener\">[S63]</a> <a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">[S61]</a> <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Extra Help determination, evidence of automatic qualification, financial records and plan notices.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>A change in marriage, resources or deemed status can change eligibility. An unanswered review can also end assistance. For early 2027 the annual resource update and the poverty-income update occur on different schedules. SSA gives specific prior-year income and COLA handling until new poverty tables are available. <a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">[S61]</a> <a href=\"https://www.ssa.gov/pubs/EN-05-10508.pdf#page=14\" target=\"_blank\" rel=\"noopener\">[S63]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Flag changes in related benefits and organize evidence and follow-up.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Do I qualify automatically? What if Medicaid ends? Why did prescription costs increase?</p>\n<p>Should I stop at a gross-income comparison? No. Identify earned and unearned amounts, exclusions and automatic eligibility. Compare countable annual income and resources separately. <a href=\"https://www.ssa.gov/OP_Home/handbook/handbook.26/handbook-2605.html\" target=\"_blank\" rel=\"noopener\">[S62]</a> <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a> <a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">[S61]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>SSA — https://www.ssa.gov/; Medicare — https://www.medicare.gov/</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">S60 SSA POMS HI 03001.005, resources chart and deemed groups</a></p>\n<p><a href=\"https://secure.ssa.gov/POMS.nsf/lnx/0603001020\" target=\"_blank\" rel=\"noopener\">S61 SSA POMS HI 03001.020, 2026 FPL chart, transition before new FPL</a></p>\n<p><a href=\"https://www.ssa.gov/pubs/EN-05-10508.pdf#page=14\" target=\"_blank\" rel=\"noopener\">S63 SSA Pub. 05-10508, SSA-1026 review and 30-day return</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/handbook/handbook.26/handbook-2605.html\" target=\"_blank\" rel=\"noopener\">S62 SSA Handbook § 2605.2, LIS earned-income exclusions</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "special-needs-trusts",
  "title": "Special Needs Trusts",
  "short": "Special Needs Trusts",
  "group": "Financial Arrangements",
  "summary": "A Special Needs Trust is a legal arrangement, not a benefit. Trust type, terms and distribution method may affect public benefits.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>A Special Needs Trust is a legal arrangement, not a benefit. Trust type, terms and distribution method may affect public benefits.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>Identify the settlor, whose funds went in, who can revoke or direct payment, beneficiary, trustee and distribution terms. A third-party discretionary trust, self-settled disability trust under 42 U.S.C. § 1396p(d)(4)(A), and nonprofit pooled trust under (d)(4)(C) require different analysis. For the individual trust exception check disability, establishment under age 65, sole benefit and Medicaid repayment terms. <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1396p/\" target=\"_blank\" rel=\"noopener\">[S64]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120200%21opendocument\" target=\"_blank\" rel=\"noopener\">[S65]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120201%21opendocument\" target=\"_blank\" rel=\"noopener\">[S66]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>Special Needs Trusts</td>\n<td>A trust has no universal protected balance or monthly withdrawal allowance. Classify the corpus, access rights and each distribution separately. A Medicaid trust exception does not resolve whether a later payment constitutes income. Transfers into a trust can also have consequences for long-term care. <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1396p/\" target=\"_blank\" rel=\"noopener\">[S64]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120201%21opendocument\" target=\"_blank\" rel=\"noopener\">[S66]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>For SSI, spendable cash generally counts as unearned income and retained funds can count next month. Trustee payment for shelter can generate in-kind support. A payment directly for therapy may receive different treatment. For non-MAGI, HCBS, MAWD, WJS and MSPs verify resource availability, income rules and the eligibility category. For separately tested Extra Help review access and its own exclusions. <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120201%21opendocument\" target=\"_blank\" rel=\"noopener\">[S66]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120200%21opendocument\" target=\"_blank\" rel=\"noopener\">[S65]</a> <a href=\"https://www.ssa.gov/pubs/EN-17-008.pdf#page=90\" target=\"_blank\" rel=\"noopener\">[S08]</a> <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1396p/\" target=\"_blank\" rel=\"noopener\">[S64]</a> <a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">[S60]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0603030001\" target=\"_blank\" rel=\"noopener\">[S80]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>A trustee gives a single SSI beneficiary $500 unrestricted cash. With the $20 exclusion available and no other income, $480 counts. Assuming the full 2026 single federal rate and no other adjustments, $994 − $480 = $514. If the trust instead pays $500 directly to a therapist for excluded medical care, and the trust itself is excluded, count $0 for that payment and estimate $994.</p>\n<p>Example CALC-SNT · PA-2026-12-11.1 Official sources: <a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">S03</a> · <a href=\"https://www.ssa.gov/pubs/EN-17-008.pdf#page=90\" target=\"_blank\" rel=\"noopener\">S08</a> · <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120200%21opendocument\" target=\"_blank\" rel=\"noopener\">S65</a> · <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120201%21opendocument\" target=\"_blank\" rel=\"noopener\">S66</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Trust type, trustee authority, proposed cash or vendor payments, reimbursements, shelter expenses and receipts.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Coordinate with the trustee and qualified counsel before material distributions; report transactions when required by the affected program.</p>\n<p>Keep the trust and amendments, evidence of funding, trustee authorization, invoice, payee, transfer confirmation and month-end balances. Use each underlying program’s reporting deadline. Before a material distribution ask the trustee and counsel to review the actual instrument. <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1396p/\" target=\"_blank\" rel=\"noopener\">[S64]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/416/416-0714.htm\" target=\"_blank\" rel=\"noopener\">[S05]</a> <a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">[S34]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Trust instrument or certification, trustee contacts, invoices, receipts and distribution records.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>For SSDI, DAC and ordinary Medicare an unrestricted distribution is generally not earnings for work testing. For MAGI assess taxable trust income reported to the beneficiary. For SNAP distinguish inaccessible principal, recurring cash, nonrecurring lump sums and genuine vendor payments; a vendor-paid expense may cease to support the household’s deduction. <a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">[S22]</a> <a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">[S48]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120200%21opendocument\" target=\"_blank\" rel=\"noopener\">[S65]</a> <a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">[S13]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Organize records and identify transactions for professional review; Bene-Watch does not control trust assets or direct trustees.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can the trust pay rent? Can it reimburse a caregiver? Could cash paid to the beneficiary affect SSI or Medicaid?</p>\n<p>Can a trustee reimburse a caregiver? Preserve who first paid, what service was provided, who received reimbursement and what the instrument allows. A description such as “reimbursement” cannot establish the beneficiary’s access or the effect on a specific benefit. <a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1396p/\" target=\"_blank\" rel=\"noopener\">[S64]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120200%21opendocument\" target=\"_blank\" rel=\"noopener\">[S65]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120201%21opendocument\" target=\"_blank\" rel=\"noopener\">[S66]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>SSA — https://www.ssa.gov/; PA DHS — https://www.pa.gov/agencies/dhs</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://uscode.house.gov/us/usc/119-120/t42/s1396p/\" target=\"_blank\" rel=\"noopener\">S64 42 U.S.C. § 1396p(c), (d)(3)–(4), asset transfers and trusts</a></p>\n<p><a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120200%21opendocument\" target=\"_blank\" rel=\"noopener\">S65 SSA POMS SI 01120.200(D)–(E), third-party trusts and distributions</a></p>\n<p><a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0501120201%21opendocument\" target=\"_blank\" rel=\"noopener\">S66 SSA POMS SI 01120.201, trusts funded with individual assets and disbursements</a></p>\n<p><a href=\"https://www.ssa.gov/pubs/EN-17-008.pdf#page=90\" target=\"_blank\" rel=\"noopener\">S08 SSA, Understanding SSI, in-kind support and maintenance</a></p>\n<p><a href=\"https://secure.ssa.gov/poms.NSF/lnx/0603001005\" target=\"_blank\" rel=\"noopener\">S60 SSA POMS HI 03001.005, resources chart and deemed groups</a></p>\n<p><a href=\"https://secure.ssa.gov/apps10/poms.nsf/lnx/0603030001\" target=\"_blank\" rel=\"noopener\">S80 SSA POMS HI 03030.001, trust availability and transfers</a></p>\n<p><a href=\"https://www.ssa.gov/pubs/EN-05-11000.pdf#page=6\" target=\"_blank\" rel=\"noopener\">S03 SSA Pub. 05-11000, income and resources</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/416/416-0714.htm\" target=\"_blank\" rel=\"noopener\">S05 20 C.F.R. § 416.714, late reporting</a></p>\n<p><a href=\"https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/docs/publications/documents/forms-and-pubs-oim/PA-600-ECA-5-20%20EA.pdf#page=9\" target=\"_blank\" rel=\"noopener\">S34 PA 600 ECA, Rights and Responsibilities, change-reporting provision</a></p>\n<p><a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">S22 42 C.F.R. § 435.603(d)–(j), household, adjustments, budget period and exceptions</a></p>\n<p><a href=\"https://www.govinfo.gov/content/pkg/CFR-2026-title7-vol4/pdf/CFR-2026-title7-vol4-part273.pdf#page=113\" target=\"_blank\" rel=\"noopener\">S48 7 C.F.R. §§ 273.1–.2, .7–.12, .14, .24, household, budgets, reporting and certification</a></p>\n<p><a href=\"https://www.ssa.gov/OP_Home/cfr20/404/404-1592.htm\" target=\"_blank\" rel=\"noopener\">S13 20 C.F.R. § 404.1592(a), (b), (e), service-month test</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "able-accounts",
  "title": "ABLE Accounts",
  "short": "ABLE Accounts",
  "group": "Financial Arrangements",
  "summary": "ABLE accounts are tax-advantaged savings arrangements for eligible individuals with disabilities, not public benefits.",
  "introHtml": "",
  "sections": [
   {
    "id": "benefit-definition",
    "heading": "Benefit Definition",
    "html": "<p>ABLE accounts are tax-advantaged savings arrangements for eligible individuals with disabilities, not public benefits.</p>"
   },
   {
    "id": "maintaining-eligibility",
    "heading": "Maintaining Eligibility",
    "html": "<p>From January 1, 2026, onset of qualifying blindness/disability must be before age 46. The person can open the account later. Establish qualifying disability-benefit entitlement or the required disability certification. Keep account ownership and authority to sign separate from guardianship, POA and SSA payee roles. <a href=\"https://paable.gov/pdf/Program-Disclosure-Statement.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S69]</a> <a href=\"https://uscode.house.gov/us/usc/119-124/t26/s529A/\" target=\"_blank\" rel=\"noopener\">[S67]</a></p>"
   },
   {
    "id": "current-eligibility-guardrails",
    "heading": "Current Eligibility Guardrails",
    "html": "<table>\n<thead>\n<tr class=\"header\">\n<th><strong>Eligibility category</strong></th>\n<th><strong>Guardrail and effective period</strong></th>\n</tr>\n</thead>\n<tbody>\n<tr class=\"odd\">\n<td>ABLE Accounts</td>\n<td>The ordinary total contribution limit across contributors is $20,000 in each of 2026 and 2027. Qualified employed beneficiaries may add the lesser of their compensation or the prior-year single-person poverty guideline, subject to retirement-plan contribution restrictions. In Pennsylvania in 2026 the potential addition is $15,650, for a combined maximum of $35,650. For PA residence, 2027’s prior-year guideline is $15,960. A 2027 maximum of $35,960 is therefore conditional on sufficient earnings and eligibility. <a href=\"https://paable.gov/pdf/Program-Disclosure-Statement.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S69]</a> <a href=\"https://www.irs.gov/irb/2026-48_irb\" target=\"_blank\" rel=\"noopener\">[S70]</a> <a href=\"https://www.irs.gov/government-entities/federal-state-local-governments/able-accounts-tax-benefit-for-people-with-disabilities\" target=\"_blank\" rel=\"noopener\">[S71]</a> <a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">[S24]</a> <a href=\"https://paable.gov/faqs/\" target=\"_blank\" rel=\"noopener\">[S88]</a></td>\n</tr>\n</tbody>\n</table>"
   },
   {
    "id": "how-income-and-resources-are-calculated",
    "heading": "How Income and Resources Are Calculated",
    "html": "<p>Qualifying ABLE balances, contributions and qualified-disability-expense distributions receive federal means-tested protection. For SSI, the balance above $100,000 enters the resource test. If that excess alone causes suspension and other rules are met, Medicaid can continue. Trace distributions: housing or nonqualified amounts retained into the next month can become countable resources. Wages directed to ABLE retain their original earned-income treatment. <a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">[S68]</a> <a href=\"https://uscode.house.gov/us/usc/119-124/t26/s529A/\" target=\"_blank\" rel=\"noopener\">[S67]</a> <a href=\"https://www.fna.usda.gov/snap/treatment-able-accounts-determining-snap-eligibility\" target=\"_blank\" rel=\"noopener\">[S72]</a></p>"
   },
   {
    "id": "practical-calculation-examples",
    "heading": "Practical Calculation Examples",
    "html": "<p>With $101,200 in an ABLE account, $1,200 exceeds SSI’s $100,000 exclusion. Add $700 of other countable funds for $1,900, inside the single $2,000 resource limit. With $1,000 outside instead, the total is $2,200. Review the ABLE-only excess protection and continued Medicaid.</p>\n<p>Example CALC-ABLE · PA-2026-12-11.1 Official sources: <a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01</a> · <a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">S68</a></p>"
   },
   {
    "id": "what-you-need-to-monitor",
    "heading": "What You Need to Monitor",
    "html": "<p>Eligibility, contributions, balances, distributions, qualified disability expenses and program-specific exclusions. Wages do not cease to be wages merely because deposited into ABLE.</p>"
   },
   {
    "id": "reporting-requirements-and-deadlines",
    "heading": "Reporting Requirements and Deadlines",
    "html": "<p>Keep records and review applicable reporting, contribution and distribution rules before transactions.</p>\n<p>Keep account statements, contribution source, payroll record, retirement plan contributions and dated qualified-expense receipts. Reconcile withdrawals, payment and retained balance across month-end. Apply relevant benefit deadlines and keep the tax documents for distributions and any excess contribution correction. <a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">[S68]</a> <a href=\"https://www.irs.gov/government-entities/federal-state-local-governments/able-accounts-tax-benefit-for-people-with-disabilities\" target=\"_blank\" rel=\"noopener\">[S71]</a> <a href=\"https://paable.gov/pdf/Program-Disclosure-Statement.pdf#page=2\" target=\"_blank\" rel=\"noopener\">[S69]</a></p>"
   },
   {
    "id": "records-and-supporting-documentation",
    "heading": "Records and Supporting Documentation",
    "html": "<p>Account proof, authorized individual records, statements and expense receipts.</p>"
   },
   {
    "id": "common-reasons-benefits-are-reduced-or-lost",
    "heading": "Common Reasons Benefits Are Reduced or Lost",
    "html": "<p>Unqualified spending may have tax consequences and change resource treatment. For non-MAGI, HCBS, MAWD/WJS, MSP, separately tested Extra Help and SNAP apply the federal ABLE disregard where applicable; still analyze income before contribution. MAGI normally has no asset test; taxable nonqualified earnings may enter the tax computation. SSDI/DAC and ordinary Medicare do not use this balance as an asset limit. <a href=\"https://uscode.house.gov/us/usc/119-124/t26/s529A/\" target=\"_blank\" rel=\"noopener\">[S67]</a> <a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">[S68]</a> <a href=\"https://www.fna.usda.gov/snap/treatment-able-accounts-determining-snap-eligibility\" target=\"_blank\" rel=\"noopener\">[S72]</a> <a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">[S22]</a> <a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/smd17002.pdf#page=5\" target=\"_blank\" rel=\"noopener\">[S79]</a></p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch Is Designed to Help",
    "html": "<p>Organize transaction records and flag questions for qualified review; no account control or tax determination.</p>"
   },
   {
    "id": "frequently-asked-questions",
    "heading": "Frequently Asked Questions",
    "html": "<p>Can a family contribute? Can I pay housing expenses? How do balances affect SSI or Medicaid?</p>\n<p>Can a family contribute without increasing the beneficiary’s SSI income? A direct third-party contribution is treated differently from cash first given to the beneficiary. Keep the contributor, date, amount and direct deposit record. <a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">[S68]</a> <a href=\"https://uscode.house.gov/us/usc/119-124/t26/s529A/\" target=\"_blank\" rel=\"noopener\">[S67]</a></p>"
   },
   {
    "id": "official-government-resources",
    "heading": "Official Government Resources",
    "html": "<p>PA ABLE — https://www.paable.gov/; IRS — https://www.irs.gov/</p>\n<p>Reviewed December 11, 2026. Select a source number above or an agency reference below.</p>\n<p><a href=\"https://paable.gov/pdf/Program-Disclosure-Statement.pdf#page=2\" target=\"_blank\" rel=\"noopener\">S69 PA ABLE Disclosure, January 2026 Supplement, eligibility and contribution limit</a></p>\n<p><a href=\"https://uscode.house.gov/us/usc/119-124/t26/s529A/\" target=\"_blank\" rel=\"noopener\">S67 26 U.S.C. § 529A(b), (e) and notes, ABLE Act § 103</a></p>\n<p><a href=\"https://www.irs.gov/irb/2026-48_irb\" target=\"_blank\" rel=\"noopener\">S70 IRS Rev. Proc. 2026-35, § 3.36 (aggregate ABLE account contribution limit)</a></p>\n<p><a href=\"https://www.irs.gov/government-entities/federal-state-local-governments/able-accounts-tax-benefit-for-people-with-disabilities\" target=\"_blank\" rel=\"noopener\">S71 IRS, ABLE Accounts, working beneficiary contribution conditions</a></p>\n<p><a href=\"https://www.pa.gov/agencies/dhs/resources/data-reports/federal-poverty-income-guidelines\" target=\"_blank\" rel=\"noopener\">S24 PA DHS, FPIG, 138%, pregnancy/child and 2026 percentage tables</a></p>\n<p><a href=\"https://paable.gov/faqs/\" target=\"_blank\" rel=\"noopener\">S88 PA ABLE FAQ, ABLE to Work contribution and compensation limit</a></p>\n<p><a href=\"https://secure.ssa.gov/apps10/poms.nsf/%20lnx/0501130740\" target=\"_blank\" rel=\"noopener\">S68 SSA POMS SI 01130.740, excess balance and retained distributions</a></p>\n<p><a href=\"https://www.fna.usda.gov/snap/treatment-able-accounts-determining-snap-eligibility\" target=\"_blank\" rel=\"noopener\">S72 USDA, Treatment of ABLE Accounts in Determining SNAP Eligibility</a></p>\n<p><a href=\"https://www.ssa.gov/news/en/cola/factsheets/2027.html\" target=\"_blank\" rel=\"noopener\">S01 SSA annual fact sheet, disability thresholds, SSI payment, resources and student exclusion</a></p>\n<p><a href=\"https://www.govinfo.gov/app/details/CFR-2025-title42-vol4/CFR-2025-title42-vol4-sec435-603\" target=\"_blank\" rel=\"noopener\">S22 42 C.F.R. § 435.603(d)–(j), household, adjustments, budget period and exceptions</a></p>\n<p><a href=\"https://www.medicaid.gov/federal-policy-guidance/downloads/smd17002.pdf#page=5\" target=\"_blank\" rel=\"noopener\">S79 CMS SMD 17-002, ABLE and Medicaid, pp. 4–6</a></p>"
   }
  ],
  "howItWorks": "/how-it-works#how"
 },
 {
  "slug": "guardianship",
  "title": "Guardianship",
  "short": "Guardianship",
  "group": "Caregiver Authority",
  "summary": "A court-appointed guardian has authority defined by the court order; authority is not necessarily unlimited.",
  "introHtml": "<p>A court-appointed guardian has authority defined by the court order; authority is not necessarily unlimited.</p>",
  "sections": [
   {
    "id": "what-you-need-to-monitor",
    "heading": "What you need to monitor",
    "html": "<p>Scope of appointment, reporting obligations, changes in circumstances and successor arrangements.</p>"
   },
   {
    "id": "reporting-reviews-and-deadlines",
    "heading": "Reporting, reviews and deadlines",
    "html": "<p>Track actual court deadlines and orders; obtain legal advice about duties and required filings.</p>"
   },
   {
    "id": "records-to-keep",
    "heading": "Records to keep",
    "html": "<p>Court order, letters, reports, receipts and relevant notices.</p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch is designed to help",
    "html": "<p>Organize documents and reminders; Bene-Watch does not make fiduciary decisions or file court reports.</p>"
   },
   {
    "id": "questions-to-explore",
    "heading": "Questions to explore",
    "html": "<p>What does my order authorize? When is my report due? Who can act if I cannot?</p>"
   },
   {
    "id": "official-resources",
    "heading": "Official resources",
    "html": "<p>Pennsylvania Courts — https://www.pacourts.us/</p>"
   }
  ],
  "howItWorks": "/how-it-works#vault"
 },
 {
  "slug": "powers-of-attorney",
  "title": "Powers of Attorney",
  "short": "Powers of Attorney",
  "group": "Caregiver Authority",
  "summary": "A power of attorney authorizes an agent to act within the instrument and applicable law. It does not automatically establish authority with every benefit agency.",
  "introHtml": "<p>A power of attorney authorizes an agent to act within the instrument and applicable law. It does not automatically establish authority with every benefit agency.</p>",
  "sections": [
   {
    "id": "what-you-need-to-monitor",
    "heading": "What you need to monitor",
    "html": "<p>Scope, effective status, successor agent and agency-specific acceptance.</p>"
   },
   {
    "id": "reporting-reviews-and-deadlines",
    "heading": "Reporting, reviews and deadlines",
    "html": "<p>Confirm authority before acting and keep records of actions and changes.</p>"
   },
   {
    "id": "records-to-keep",
    "heading": "Records to keep",
    "html": "<p>Executed instrument, agency confirmations and relevant communications.</p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch is designed to help",
    "html": "<p>Organize authority records and flag missing proof.</p>"
   },
   {
    "id": "questions-to-explore",
    "heading": "Questions to explore",
    "html": "<p>Can I sign a renewal? Does a POA authorize me to manage Social Security payments?</p>"
   },
   {
    "id": "official-resources",
    "heading": "Official resources",
    "html": "<p>Pennsylvania Courts — https://www.pacourts.us/; SSA — https://www.ssa.gov/</p>"
   }
  ],
  "howItWorks": "/how-it-works#vault"
 },
 {
  "slug": "representative-payees",
  "title": "Social Security Representative Payees",
  "short": "Social Security Representative Payees",
  "group": "Caregiver Authority",
  "summary": "A representative payee is appointed by SSA to manage Social Security or SSI payments for a beneficiary who needs assistance.",
  "introHtml": "<p>A representative payee is appointed by SSA to manage Social Security or SSI payments for a beneficiary who needs assistance.</p>",
  "sections": [
   {
    "id": "what-you-need-to-monitor",
    "heading": "What you need to monitor",
    "html": "<p>Appointment, use of funds, records, changes in circumstances and applicable accounting duties.</p>"
   },
   {
    "id": "reporting-reviews-and-deadlines",
    "heading": "Reporting, reviews and deadlines",
    "html": "<p>Follow SSA reporting and accounting requirements; a POA is not a substitute for appointment.</p>"
   },
   {
    "id": "records-to-keep",
    "heading": "Records to keep",
    "html": "<p>SSA appointment, benefit notices, spending records and requested accounting documents.</p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch is designed to help",
    "html": "<p>Organize records and reminders without managing funds or making payee decisions.</p>"
   },
   {
    "id": "questions-to-explore",
    "heading": "Questions to explore",
    "html": "<p>How do I become a payee? What records should I keep? What happens when a payee changes?</p>"
   },
   {
    "id": "official-resources",
    "heading": "Official resources",
    "html": "<p>SSA — https://www.ssa.gov/payee/</p>"
   }
  ],
  "howItWorks": "/how-it-works#vault"
 },
 {
  "slug": "authorized-representatives",
  "title": "Authorized Representatives",
  "short": "Authorized Representatives",
  "group": "Caregiver Authority",
  "summary": "An authorized representative may assist with a particular agency or program within the scope of recognized authorization.",
  "introHtml": "<p>An authorized representative may assist with a particular agency or program within the scope of recognized authorization.</p>",
  "sections": [
   {
    "id": "what-you-need-to-monitor",
    "heading": "What you need to monitor",
    "html": "<p>Program-specific authority, consent, permitted access, expiration and changes in representative.</p>"
   },
   {
    "id": "reporting-reviews-and-deadlines",
    "heading": "Reporting, reviews and deadlines",
    "html": "<p>Confirm authorization with each agency and preserve submissions and responses.</p>"
   },
   {
    "id": "records-to-keep",
    "heading": "Records to keep",
    "html": "<p>Consent, designation forms, agency confirmations and correspondence.</p>"
   },
   {
    "id": "how-bene-watch-is-designed-to-help",
    "heading": "How Bene-Watch is designed to help",
    "html": "<p>Organize authority records and help coordinate authorized follow-up.</p>"
   },
   {
    "id": "questions-to-explore",
    "heading": "Questions to explore",
    "html": "<p>Can I speak to DHS? Can I submit documents? Does one authorization cover all benefits?</p>"
   },
   {
    "id": "official-resources",
    "heading": "Official resources",
    "html": "<p>PA DHS — https://www.pa.gov/agencies/dhs; SSA — https://www.ssa.gov/</p>"
   }
  ],
  "howItWorks": "/how-it-works#vault"
 }
];

export function resourceBySlug(slug: string): ResourcePage | undefined {
  return RESOURCE_PAGES.find((page) => page.slug === slug);
}

export const RESOURCES_DISCLAIMER =
  "These resources provide education, not official eligibility determinations or legal advice. Bene-Watch is designed to support household recordkeeping, reminders and follow-up; available features vary by release. Beneficiaries or authorized representatives remain responsible for official submissions. Confirm applicable rules with the administering agency.";
