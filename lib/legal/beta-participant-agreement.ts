/** Plain-language contract dated December 10, 2026, signed by invited families. */
export const BETA_AGREEMENT_VERSION = "2026-12-10";

/** Signatures on these versions stay valid. Families who signed earlier are not asked to sign again. */
export const ACCEPTED_BETA_AGREEMENT_VERSIONS = ["2026-12-05", BETA_AGREEMENT_VERSION] as const;

export const STORY_USE_OPTIONS = [
  { id: "first_name", label: "First name only" },
  { id: "full_name", label: "Full name" },
  { id: "story", label: "Generalized story" },
  { id: "quote", label: "Quote" },
  { id: "photo", label: "Photo" },
  { id: "audio_video", label: "Audio/video" },
  { id: "caregiver_role", label: "Caregiver role" },
] as const;

export type StoryUse = (typeof STORY_USE_OPTIONS)[number]["id"];

export const BETA_AGREEMENT_CAPACITIES = [
  { id: "self", label: "For myself" },
  { id: "authorized_representative", label: "As an authorized representative" },
] as const;

export type BetaAgreementCapacity = (typeof BETA_AGREEMENT_CAPACITIES)[number]["id"];

/** Required, unchecked boxes. Wording tracks "What I understand by signing" in the December 10 agreement. */
export const BETA_AGREEMENT_ACKNOWLEDGMENTS = [
  {
    id: "experimental",
    label:
      "Bene-Watch is a beta tool. Its AI responses, calculations, reminders and alerts may be wrong, late, missing or unavailable. No alert does not mean no action is required.",
  },
  {
    id: "not_advice",
    label:
      "It does not make government decisions or guarantee my benefits, and it is not legal, tax, financial, medical, or benefits advice.",
  },
  {
    id: "responsible",
    label: "I am still responsible for checking official notices and deadlines and for what I submit.",
  },
  {
    id: "section6",
    label:
      "I separately acknowledge that I have read and agree to Section 6, including its release of ordinary-negligence claims, excluded damages and liability cap, subject to the stated exceptions.",
  },
  {
    id: "privacy",
    label: "I have read (or had read to me) the privacy terms in Section 7.",
  },
  {
    id: "authority",
    label: "If I enter someone else’s information, I have the authority or permission to do so.",
  },
  {
    id: "pilot_review",
    label: "I authorize the limited pilot review in Section 7 and have received the completed pilot plan.",
  },
] as const;

export const BETA_AGREEMENT_ACK_IDS = BETA_AGREEMENT_ACKNOWLEDGMENTS.map((item) => item.id);

type Block =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] };

export const BETA_AGREEMENT_SECTIONS: { title: string; blocks: Block[] }[] = [
  {
    title: "1. What the beta is",
    blocks: [
      {
        kind: "p",
        text: "Bene-Watch is a new, unfinished tool that helps people and caregivers organize benefit deadlines, notices, documents, reporting tasks, and caregiver coordination. We are testing it to find mistakes and confusing features. Features may change, break, or be removed without notice. The initial pilot is approximately 90 days. Your pilot plan in Section 12 identifies the features, programs, support and dates included for you. There is no automatic conversion to a paid subscription. Any later evaluation follow-up requires your separate agreement.",
      },
    ],
  },
  {
    title: "2. Who can sign",
    blocks: [
      {
        kind: "p",
        text: "You must be 18 or older to hold an account.",
      },
      {
        kind: "p",
        text: "If you use Bene-Watch for your own benefits, you can sign for yourself. You may have a helper sit with you, and your helper can sign as “helper” below.",
      },
      {
        kind: "p",
        text: "If you sign or use Bene-Watch for someone else, you confirm that you have the consent or legal authority required for each action you take and each record you enter, view, or share. Being a parent of an adult, representative payee, trustee, guardian, or agent under a power of attorney does not automatically authorize every action or access across all programs. A helper without authority to accept an agreement for another adult cannot sign for that adult; the adult must sign for themselves or an authorized representative must sign.",
      },
      {
        kind: "p",
        text: "We may ask for proof of authority and may pause access if it is unclear.",
      },
    ],
  },
  {
    title: "3. What Bene-Watch does and does not do",
    blocks: [
      {
        kind: "p",
        text: "Depending on the features actually enabled for your beta account, Bene-Watch may help track deadlines, organize notices and records, flag possible reporting issues, and share information with people you authorize. We will identify the enabled features and their limitations at enrollment. A planned feature is not a promise that it is available. Bene-Watch does not:",
      },
      {
        kind: "ul",
        items: [
          "make or control any government decision about eligibility, benefits, coverage, payments, or appeals;",
          "guarantee that a benefit will continue, that an agency will accept something, or that an alert is complete or correct;",
          "replace COMPASS/myCOMPASS, the Pennsylvania Department of Human Services (DHS), the Social Security Administration (SSA), Medicare, your health plan, or any official process;",
          "file or send anything to an agency for you during this beta. Uploading to the Vault or marking a task complete does not constitute submission to, receipt by, or acceptance by an agency; or",
          "act as your lawyer, accountant, financial or tax adviser, doctor, guardian, representative payee, or government representative.",
        ],
      },
    ],
  },
  {
    title: "4. Not professional advice",
    blocks: [
      {
        kind: "p",
        text: "Everything in Bene-Watch is for education and organization. It is not legal, tax, financial, medical, or personal benefits advice, and using it does not create an attorney-client or other professional relationship with P3 Development Partners LLC or the beta team. If a decision could affect your eligibility, appeal rights, overpayments, taxes, trusts, or work incentives, please check with the agency or a qualified professional.",
      },
      {
        kind: "p",
        text: "Participation in Bene-Watch, including communications with its founders, developers or support personnel about the platform, does not by itself establish an attorney-client, fiduciary, advisory or other professional relationship with any of them. Any separate professional engagement must be independently established.",
      },
      {
        kind: "p",
        text: "AI-assisted guidance. Where enabled, Bene-Watch uses artificial intelligence and automated tools to provide explanations, identify potential issues and assist with organizational tasks, including document or form review where available. AI-generated information may be inaccurate, incomplete, outdated or based on incorrect assumptions. It may misunderstand your circumstances, misread a document, invent or misstate a source, or misapply a benefit rule. Independently verify information that could materially affect your benefits, reporting obligations, financial decisions or appeal rights before acting or deciding not to act. AI output is not an official determination or a professional opinion.",
      },
    ],
  },
  {
    title: "5. Official notices come first; your responsibilities",
    blocks: [
      {
        kind: "p",
        text: "Benefit rules and deadlines change. Official agency notices and applicable current rules take priority over Bene-Watch information, although an agency notice itself may be disputed or wrong. If a notice appears incorrect or conflicts with Bene-Watch, promptly seek clarification from the agency or a qualified adviser; do not assume an appeal or response deadline has been extended. You stay responsible for:",
      },
      {
        kind: "ul",
        items: [
          "reading your official notices and confirming deadlines;",
          "confirming that the correct government forms are used, checking all information and supporting records for accuracy and completeness, submitting required information through official channels by the applicable deadlines, retaining proof of receipt and following up with the agency;",
          "keeping your own copies of important notices, submissions, and receipts;",
          "giving us information that is accurate to the best of your knowledge, and only information you are allowed to share;",
          "protecting your password and telling us quickly if you think someone else got in;",
          "using the beta lawfully, and not hacking, scraping, or interfering with it; and",
          "telling us if something looks wrong.",
        ],
      },
      {
        kind: "p",
        text: "Please do not rely on Bene-Watch as your only source for a deadline, reporting duty, or appeal right.",
      },
      {
        kind: "p",
        text: "While you participate in the pilot, you agree to respond to the check-ins in your pilot plan and tell us if you need help or a different time. When you receive a new notice about a benefit covered by your plan, share it through the agreed secure channel. Tell us when you submit a form or receive an agency response. If available, share the relevant submission copy, receipt and decision through that channel. If a record is missing or you cannot obtain it, tell us so we can record what remains open. You may leave the pilot or decline further evaluation follow-up as explained in Section 10.",
      },
      {
        kind: "p",
        text: "We may review important entries against records you provide. Such review is limited to available information and does not guarantee eligibility, document completeness or that no newer notice exists. We cannot automatically observe your agency case or benefit outcome. Continue using your usual assistance.",
      },
      {
        kind: "p",
        text: "Bene-Watch does not provide emergency services, continuous personal supervision or around-the-clock account monitoring. Communications with Bene-Watch personnel do not suspend or extend government deadlines. If a deadline is close, promptly contact the agency or your usual qualified adviser.",
      },
    ],
  },
  {
    title: "6. Beta risks, release and limitation of liability",
    blocks: [
      {
        kind: "p",
        text: "Because this is pre-release software, it may have errors, missed or late alerts, wrong calculations, sync problems, or outages. Something important may be missed or misread. By joining, you accept these ordinary risks of testing early software. The absence of an alert, reminder or warning does not mean that you remain eligible, that no reporting obligation exists or that no action is required. Bene-Watch does not continuously verify all changes in your circumstances or independently monitor all government records, notices or decisions.",
      },
      {
        kind: "p",
        text: "To the extent the law allows, the beta is provided “as is” and “as available,” without warranties of accuracy, completeness, availability, or fitness for a particular purpose, or a promise that it will prevent benefit loss, overpayment, or a missed deadline.",
      },
      {
        kind: "p",
        text: "Protected Parties. P3 Development Partners LLC, doing business as Bene-Watch, and its current and former founders, co-founders, members, managers, officers, directors, employees, software developers, contractors, agents and representatives acting in their respective capacities on behalf of Bene-Watch are collectively the “Protected Parties.”",
      },
      {
        kind: "p",
        text: "Release of ordinary negligence. To the extent permitted by law and subject to the exceptions below, you release the Protected Parties from claims arising solely from the ordinary beta-testing risks described above, including claims of ordinary negligence in designing, developing, maintaining, supporting or operating the beta.",
      },
      {
        kind: "p",
        text: "Excluded damages. To the extent the law allows and subject to the exceptions below, the Protected Parties are not liable for indirect, incidental, special, consequential or punitive damages, including benefit, income, service, data or opportunity losses arising from use of, or inability to use, the beta.",
      },
      {
        kind: "p",
        text: "Liability cap. To the extent permitted by law and subject to the exceptions below, for claims not excluded, the combined total liability of all Protected Parties arising from the beta is limited to the greater of the amount you paid P3 Development Partners LLC for the beta in the three months before the event or $100.",
      },
      {
        kind: "p",
        text: "Exceptions. These risk, release, warranty, and liability provisions do not cover fraud, intentional wrongdoing, recklessness, gross negligence, unlawful handling of personal information, or liability or rights that the law does not allow to be waived or limited.",
      },
      {
        kind: "p",
        text: "The Protected Parties are intended third-party beneficiaries of the applicable release, warranty disclaimer and liability limitations in this agreement and may enforce those provisions directly to the extent permitted by law.",
      },
    ],
  },
  {
    title: "7. Your information (Privacy Notice)",
    blocks: [
      {
        kind: "p",
        text: "What we may handle: your contact details; benefit programs, dates, household and caregiver information; documents you upload (which may include health, disability, financial, tax, identity, or benefit information); financial data you choose to connect; messages and feedback; and basic device and usage data. Provide only records relevant to the supported task. Do not provide passwords or authentication codes.",
      },
      {
        kind: "p",
        text: "Why: to run your account, send reminders and alerts, support caregivers you approve, keep the service secure, fix problems, evaluate the beta, and comply with the law.",
      },
      {
        kind: "p",
        text: "Pilot review: By signing, you authorize designated personnel with a need to operate and evaluate the beta to review relevant profile entries, uploaded records, corrections, reminder activity, task updates and follow-up responses. Access is limited by role and purpose. This permission does not authorize direct access to agency or other accounts or disclosure of identifiable records to sponsors or independent evaluators without separate permission or another lawful basis.",
      },
      {
        kind: "p",
        text: "Sharing: We never sell your benefit, health, or financial information. We share it only with (a) service providers who host, secure, or support the beta under appropriate contracts, (b) people you authorize, (c) authorities when the law requires, and (d) a buyer or successor if the business is sold, under the same protections. The service providers used for this beta are Railway (application hosting), MongoDB Atlas (database and uploaded files), Plaid (bank connection), Mailgun (email), and Anthropic (the in-app advisor, only when you use it).",
      },
      {
        kind: "p",
        text: "Connected accounts: If you connect a bank or other outside service, its own terms and privacy rules also apply, and we do not control it. Connected data is a prompt for you to review; a bank deposit is not automatically countable income or a countable resource. Bene-Watch does not hold or move money. Connecting an account is optional and requires your separate authorization.",
      },
      {
        kind: "p",
        text: "De-identified data: We may use information that cannot reasonably be traced to you to evaluate and improve Bene-Watch and to report results. We will not try to re-identify it except for security, quality, or legal reasons. We will not use your name, photo, voice, or story publicly without your separate written permission.",
      },
      {
        kind: "p",
        text: "Security: These safeguards are in operation for this beta:",
      },
      {
        kind: "ul",
        items: [
          "The site is served over HTTPS.",
          "Passwords are stored only as a hash, and sign-in and password reset use emailed codes.",
          "Bank sign-in happens on Plaid’s screen. Bene-Watch stores only an AES-256-GCM encrypted access token, never your bank password, and cannot move money.",
          "Uploaded documents and account records are stored in MongoDB Atlas.",
          "Account and alert email goes through Mailgun to the address you choose.",
          "If you use the in-app advisor, your question and a snapshot of your programs, income, balances, and recent transactions are sent to Anthropic to generate the reply. Processing and retention of this information may also be subject to the applicable provider arrangements, including operational and security retention.",
          "You can delete your account in Settings. This initiates deletion of account records from the application database and attempts to revoke the bank connection, subject to the retention limitations below.",
          "We do not sell your information, and we do not send it to any government agency unless the law requires it (see Sharing above). No agency-filing feature is included in this beta. No system is perfectly secure. If your information is breached, we will notify you as the law requires.",
        ],
      },
      {
        kind: "p",
        text: "Keeping and deleting: We keep information only as long as reasonably needed for the beta, legal or security duties, or as told to you at enrollment. You can ask to see, correct, or delete your information, or close your account, by emailing support@bene-watch.com or by using Delete account in Settings. We may need to verify who you are, and some backups, security logs or legally required records may take time to clear. Information already irreversibly de-identified may not be retrievable or deletable.",
      },
      {
        kind: "p",
        text: "Changes: If we change how we use identifiable information in a significant way, we will tell you and get your consent where required.",
      },
    ],
  },
  {
    title: "8. Feedback",
    blocks: [
      {
        kind: "p",
        text: "You own your information and documents. If you give us ideas or feedback, we may use them to improve and sell Bene-Watch without owing you anything, and we will not publicly identify you for it without permission.",
      },
    ],
  },
  {
    title: "9. Messages from us",
    blocks: [
      {
        kind: "p",
        text: "You agree we may send service messages (account, security, reminders you asked for, beta updates, and support) to the email or phone number you give us. Marketing needs your separate OK and is never required to join.",
      },
    ],
  },
  {
    title: "10. Leaving the beta",
    blocks: [
      {
        kind: "p",
        text: "You can decline further evaluation follow-up or stop at any time by emailing support@bene-watch.com or by deleting your account in Settings. We may pause or end your access for security, legal, misuse, unclear authority, or product reasons. Stopping does not undo lawful handling of your information before you left. Please export any records you need before the beta ends.",
      },
    ],
  },
  {
    title: "11. The legal basics",
    blocks: [
      {
        kind: "p",
        text: "Pennsylvania law applies, and federal law where it controls. If we cannot resolve a dispute informally, it may be brought in a court of competent jurisdiction in Pennsylvania, subject to applicable jurisdiction and venue rules. Nothing here stops you from contacting a regulator or exercising a right the law does not let you waive. This agreement is the entire agreement about your beta participation. If one part cannot be enforced, the rest still applies. Electronic signatures are intended to have the same effect as handwritten signatures. We will notify you before a material change and obtain your agreement where required; a change does not retroactively reduce rights concerning an earlier event.",
      },
    ],
  },
];

export const BETA_AGREEMENT_UNDERSTANDINGS = BETA_AGREEMENT_ACKNOWLEDGMENTS.map((item) => item.label);

/** Section 12. Staff complete these with the family before the invitation link is sent. */
export const PILOT_PLAN_FIELDS = [
  { id: "participant", label: "Participant name and beneficiary name (if different)" },
  { id: "capacity", label: "Signer capacity and authority" },
  { id: "dates", label: "Start date, initial end date and cost (if any)" },
  { id: "benefits", label: "Benefits included, enabled tools, available help and limitations" },
  { id: "outsideTasks", label: "Tasks to handle outside Bene-Watch" },
  { id: "support", label: "Support contact, hours, time zone and usual reply time" },
  { id: "helpers", label: "Authorized helpers, if any, and permitted access or actions" },
  { id: "checkIns", label: "Agreed check-ins (first week, then about every two weeks; days 30 and 90 include what worked)" },
  { id: "contactMethod", label: "How we’ll reach you" },
  { id: "secureChannel", label: "How to share notices and receipts securely" },
  { id: "helperContact", label: "If we cannot reach you, who we may contact and about what" },
] as const;

export type PilotPlanFieldId = (typeof PILOT_PLAN_FIELDS)[number]["id"];
export type PilotPlan = Partial<Record<PilotPlanFieldId, string>>;

export const PILOT_PLAN_INTRO =
  "We’ll start with the contact information you already gave us. Together, we’ll confirm it and complete this plan before you sign. You’ll receive a copy of the agreement and your completed plan.";

export const PILOT_PLAN_CLOSING =
  "The initial pilot is about 90 days. There is no automatic paid subscription. Further evaluation follow-up requires separate agreement.";

