/**
 * Definitions and Resources — public education pages (Frank, December 11, 2026 package).
 * Educational only. Verify rules and links with SSA, CMS, USDA and PA DHS before changing figures.
 */
export type ResourceSection = { heading: string; text: string };
export type ResourcePage = {
  slug: string;
  title: string;
  short: string;
  group: string;
  summary: string;
  sections: ResourceSection[];
  official: { label: string; url: string }[];
  howItWorks: string;
};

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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Wages and other income; gifts and inheritances; bank balances and other resources; marriage and household changes; rent and shelter assistance; trust and ABLE transactions."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Report required changes and wages to SSA; respond to financial redeterminations, disability reviews and age-18 reviews; track notices and appeal deadlines."
      },
      {
        "heading": "Records to keep",
        "text": "SSA award and payment notices, wage records, bank statements, housing records, medical evidence and submission receipts."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Flag financial changes for review, organize records and track reporting and review dates. Identify possible Medicaid continuation questions if earnings affect SSI."
      },
      {
        "heading": "Questions to explore",
        "text": "What if I receive a $5,000 gift? Can I work? Can I keep Medicaid if SSI cash payments stop? What happens at age 18?"
      }
    ],
    "official": [
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/ssi/"
      }
    ],
    "howItWorks": "/how-it-works#how"
  },
  {
    "slug": "ssdi",
    "title": "SSDI — Social Security Disability Insurance",
    "short": "SSDI",
    "group": "Social Security",
    "summary": "SSDI provides disability benefits based on a qualifying worker's Social Security record. It generally has no asset test.",
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Starting work, wages, hours, self-employment, disability status, Trial Work Period, Extended Period of Eligibility, work expenses and employer subsidies. A single earnings threshold is not an automatic cutoff."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Report work and earnings changes; respond to continuing disability reviews and requests for medical or employment evidence."
      },
      {
        "heading": "Records to keep",
        "text": "Award notices, Benefits Planning Query (BPQY), pay stubs, work reports, medical records and receipts."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize work history and disability review records, flag earnings questions and track SSA follow-up."
      },
      {
        "heading": "Questions to explore",
        "text": "Can I accept more hours? Have I used my Trial Work Period? Can I receive an inheritance? Can Medicare continue after cash benefits stop?"
      }
    ],
    "official": [
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/disability/"
      }
    ],
    "howItWorks": "/how-it-works#scenarios"
  },
  {
    "slug": "dac",
    "title": "DAC — Disabled Adult Child benefits",
    "short": "DAC",
    "group": "Social Security",
    "summary": "Also called Childhood Disability Benefits, DAC is a Social Security benefit based on a qualifying parent's record for eligible adults whose disability began before age 22.",
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Parent retirement, disability or death; changes in entitlement; work and earnings; disability status; marriage and applicable exceptions; prior SSI history."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Report relevant changes to SSA and respond to disability reviews. Review Medicaid separately if DAC starts or increases; special protections are not automatic."
      },
      {
        "heading": "Records to keep",
        "text": "Award and entitlement notices, prior SSI records, work history, medical records and SSA responses."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Distinguish DAC from SSDI and SSI, track entitlement history and flag possible Medicaid interactions."
      },
      {
        "heading": "Questions to explore",
        "text": "Can I work? What if my parent dies? Does marriage affect DAC? Could I retain Medicaid if SSI ends because of DAC?"
      }
    ],
    "official": [
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Wages, self-employment, tax household, dependents, marriage, pregnancy, changes in residency and other relevant income."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track renewal dates and verification requests. Certain beneficiaries may face new work/community engagement and more frequent renewal requirements in 2027; confirm category, exemptions, effective dates and actual notices."
      },
      {
        "heading": "Records to keep",
        "text": "DHS eligibility notice, income proof, household records, renewal forms and receipts; work or exemption evidence where applicable."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Help identify the category, organize verification and track renewal and reporting separately; flag possible alternative pathways."
      },
      {
        "heading": "Questions to explore",
        "text": "Does my spouse's income count? Do work rules apply to me? Could I qualify for an exemption or another category?"
      }
    ],
    "official": [
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Social Security and other income, wages, countable resources, gifts, property, trust and ABLE transactions, marital and disability changes."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Respond to renewals, verification and disability requests; report changes as required. Confirm exact eligibility category before applying limits."
      },
      {
        "heading": "Records to keep",
        "text": "DHS category notice, budget, bank and income records, disability evidence and exclusion documentation."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Flag financial changes, organize proof and identify potential continuation protections or alternative categories for review."
      },
      {
        "heading": "Questions to explore",
        "text": "How much can I save? Does DAC count? Can a trust distribution affect eligibility? Could MAWD apply?"
      }
    ],
    "official": [
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Income and resources under the actual Medicaid pathway; level of care, functional needs, service plans, authorized supports, providers and coordinator communications."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track financial renewals and separate functional reassessments; respond to medical evidence requests and service reduction notices."
      },
      {
        "heading": "Records to keep",
        "text": "Waiver enrollment, DHS category notice, service plan, assessments, medical records, coordinator contacts and authorizations."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Track both kinds of reviews, preserve service history and flag possible alternative financial pathways, including MAWD when applicable."
      },
      {
        "heading": "Questions to explore",
        "text": "Can I earn more and keep services? What if I miss a reassessment? What if support hours are reduced?"
      }
    ],
    "official": [
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Paid employment, wages, countable income after applicable deductions, resources, work expenses and premium obligations."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track premium payments, renewals, employment changes and verification requests. Review Workers with Job Success if earnings increase."
      },
      {
        "heading": "Records to keep",
        "text": "MAWD approval and budget, pay stubs, resource records, premium notices and payment receipts."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Track employment, premiums and financial changes; organize proof and flag possible WJS or waiver interactions."
      },
      {
        "heading": "Questions to explore",
        "text": "Can I earn more? What if I stop working temporarily? What if I miss a premium? Can I keep waiver services?"
      }
    ],
    "official": [
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Prior MAWD history, continued employment, countable income, applicable resource rules and premiums."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track transition eligibility, renewals, premium payments and agency requests. Do not assume a higher income alone qualifies."
      },
      {
        "heading": "Records to keep",
        "text": "MAWD history, WJS approval, budget, employment proof and premium receipts."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize transition evidence and track premiums and review dates."
      },
      {
        "heading": "Questions to explore",
        "text": "When can I transition? What happens if earnings fall? Can I retain Medicaid and waiver services?"
      }
    ],
    "official": [
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Wages, Social Security, household membership, food purchasing arrangements, shelter and utilities, qualifying dependent care and elderly/disabled medical expenses; applicable work rules and exemptions."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track recertification, semiannual reporting where applicable, interviews, required verification and interim reporting duties separately."
      },
      {
        "heading": "Records to keep",
        "text": "SNAP notice and budget, pay stubs, lease, utility proof, allowable medical receipts, submitted forms and confirmations."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Track reporting and recertification, organize expense evidence and flag missing proof or unresolved requests."
      },
      {
        "heading": "Questions to explore",
        "text": "Can medical expenses increase my allotment? What if I miss an interview? Why was SNAP reduced? Am I exempt from work rules?"
      }
    ],
    "official": [
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
      },
      {
        "label": "USDA",
        "url": "https://www.fns.usda.gov/snap"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Part A/B entitlement, disability work incentives, premiums, employer coverage, Medicare Advantage and Part D enrollment."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track enrollment opportunities, premium notices, plan changes and coordination with other coverage."
      },
      {
        "heading": "Records to keep",
        "text": "Medicare card, entitlement dates, plan records, premium notices and assistance determinations."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize coverage records, track notices and flag interactions with SSDI, Medicaid and premium assistance."
      },
      {
        "heading": "Questions to explore",
        "text": "Can Medicare continue if I return to work? Why did my premium change? How do Medicare and Medicaid work together?"
      }
    ],
    "official": [
      {
        "label": "Medicare",
        "url": "https://www.medicare.gov/"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Income, countable resources, gifts, Medicare enrollment, Medicaid status and premium assistance."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track DHS renewals, financial verification and changes in program status. QI has distinct Medicaid eligibility restrictions."
      },
      {
        "heading": "Records to keep",
        "text": "DHS category notice, income and resource proof, Medicare records and premium withholding notices."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Distinguish the programs, organize proof and flag potential alternative assistance."
      },
      {
        "heading": "Questions to explore",
        "text": "Can a gift affect QMB? Should I be billed Medicare-covered copays? Could SLMB or QI apply if QMB ends?"
      }
    ],
    "official": [
      {
        "label": "Medicare",
        "url": "https://www.medicare.gov/"
      },
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Income, resources, gifts, Medicaid, SSI and Medicare Savings Program status; prescription plan notices."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track redetermination requests, automatic eligibility changes and plan communications."
      },
      {
        "heading": "Records to keep",
        "text": "Extra Help determination, evidence of automatic qualification, financial records and plan notices."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Flag changes in related benefits and organize evidence and follow-up."
      },
      {
        "heading": "Questions to explore",
        "text": "Do I qualify automatically? What if Medicaid ends? Why did prescription costs increase?"
      }
    ],
    "official": [
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/"
      },
      {
        "label": "Medicare",
        "url": "https://www.medicare.gov/"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Trust type, trustee authority, proposed cash or vendor payments, reimbursements, shelter expenses and receipts."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Coordinate with the trustee and qualified counsel before material distributions; report transactions when required by the affected program."
      },
      {
        "heading": "Records to keep",
        "text": "Trust instrument or certification, trustee contacts, invoices, receipts and distribution records."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize records and identify transactions for professional review; Bene-Watch does not control trust assets or direct trustees."
      },
      {
        "heading": "Questions to explore",
        "text": "Can the trust pay rent? Can it reimburse a caregiver? Could cash paid to the beneficiary affect SSI or Medicaid?"
      }
    ],
    "official": [
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/"
      },
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Eligibility, contributions, balances, distributions, qualified disability expenses and program-specific exclusions. Wages do not cease to be wages merely because deposited into ABLE."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Keep records and review applicable reporting, contribution and distribution rules before transactions."
      },
      {
        "heading": "Records to keep",
        "text": "Account proof, authorized individual records, statements and expense receipts."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize transaction records and flag questions for qualified review; no account control or tax determination."
      },
      {
        "heading": "Questions to explore",
        "text": "Can a family contribute? Can I pay housing expenses? How do balances affect SSI or Medicaid?"
      }
    ],
    "official": [
      {
        "label": "PA ABLE",
        "url": "https://www.paable.gov/"
      },
      {
        "label": "IRS",
        "url": "https://www.irs.gov/"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Scope of appointment, reporting obligations, changes in circumstances and successor arrangements."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Track actual court deadlines and orders; obtain legal advice about duties and required filings."
      },
      {
        "heading": "Records to keep",
        "text": "Court order, letters, reports, receipts and relevant notices."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize documents and reminders; Bene-Watch does not make fiduciary decisions or file court reports."
      },
      {
        "heading": "Questions to explore",
        "text": "What does my order authorize? When is my report due? Who can act if I cannot?"
      }
    ],
    "official": [
      {
        "label": "Pennsylvania Courts",
        "url": "https://www.pacourts.us/"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Scope, effective status, successor agent and agency-specific acceptance."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Confirm authority before acting and keep records of actions and changes."
      },
      {
        "heading": "Records to keep",
        "text": "Executed instrument, agency confirmations and relevant communications."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize authority records and flag missing proof."
      },
      {
        "heading": "Questions to explore",
        "text": "Can I sign a renewal? Does a POA authorize me to manage Social Security payments?"
      }
    ],
    "official": [
      {
        "label": "Pennsylvania Courts",
        "url": "https://www.pacourts.us/"
      },
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Appointment, use of funds, records, changes in circumstances and applicable accounting duties."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Follow SSA reporting and accounting requirements; a POA is not a substitute for appointment."
      },
      {
        "heading": "Records to keep",
        "text": "SSA appointment, benefit notices, spending records and requested accounting documents."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize records and reminders without managing funds or making payee decisions."
      },
      {
        "heading": "Questions to explore",
        "text": "How do I become a payee? What records should I keep? What happens when a payee changes?"
      }
    ],
    "official": [
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/payee/"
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
    "sections": [
      {
        "heading": "What you need to monitor",
        "text": "Program-specific authority, consent, permitted access, expiration and changes in representative."
      },
      {
        "heading": "Reporting, reviews and deadlines",
        "text": "Confirm authorization with each agency and preserve submissions and responses."
      },
      {
        "heading": "Records to keep",
        "text": "Consent, designation forms, agency confirmations and correspondence."
      },
      {
        "heading": "How Bene-Watch is designed to help",
        "text": "Organize authority records and help coordinate authorized follow-up."
      },
      {
        "heading": "Questions to explore",
        "text": "Can I speak to DHS? Can I submit documents? Does one authorization cover all benefits?"
      }
    ],
    "official": [
      {
        "label": "PA DHS",
        "url": "https://www.pa.gov/agencies/dhs"
      },
      {
        "label": "SSA",
        "url": "https://www.ssa.gov/"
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
