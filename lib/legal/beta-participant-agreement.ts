/** Plain-language contract dated October 27, 2026, marked ready for signature. */
export const BETA_AGREEMENT_VERSION = "2026-10-27";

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

type Block =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] };

export const BETA_AGREEMENT_SECTIONS: { title: string; blocks: Block[] }[] = [
  {
    title: "1. What the beta is",
    blocks: [
      {
        kind: "p",
        text: "Bene-Watch is a new, unfinished tool that helps people and caregivers organize benefit deadlines, notices, documents, reporting tasks, and caregiver coordination. We are testing it to find mistakes and confusing features. Features may change, break, or be removed without notice.",
      },
    ],
  },
  {
    title: "2. Who can sign",
    blocks: [
      { kind: "p", text: "You must be 18 or older to hold an account." },
      {
        kind: "p",
        text: "If you use Bene-Watch for your own benefits, you can sign for yourself. You may have a helper sit with you, and your helper can sign as “helper” below.",
      },
      {
        kind: "p",
        text: "If you sign or use Bene-Watch for someone else, you confirm that you have the consent or legal authority required for each action you take and each record you enter, view, or share. Being a parent of an adult, representative payee, trustee, guardian, or agent under a power of attorney does not automatically authorize every action or access across all programs. A helper without authority to accept an agreement for another adult cannot sign for that adult; the adult must sign for themselves or an authorized representative must sign.",
      },
      { kind: "p", text: "We may ask for proof of authority and may pause access if it is unclear." },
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
          "file or send anything to an agency for you unless we identify a specific feature as active and you authorize that submission; or",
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
    ],
  },
  {
    title: "5. Official notices come first; your responsibilities",
    blocks: [
      {
        kind: "p",
        text: "Benefit rules and deadlines change. Official agency notices and current rules always control over anything in Bene-Watch. You stay responsible for:",
      },
      {
        kind: "ul",
        items: [
          "reading your official notices and confirming deadlines;",
          "checking any assisted form and supporting records for accuracy and completeness, and deciding whether, when, and how to send anything to an agency;",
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
    ],
  },
  {
    title: "6. Beta risks",
    blocks: [
      {
        kind: "p",
        text: "Because this is pre-release software, it may have errors, missed or late alerts, wrong calculations, sync problems, or outages. Something important may be missed or misread. By joining, you accept these ordinary risks of testing early software.",
      },
      {
        kind: "p",
        text: "To the extent the law allows, the beta is provided “as is” and “as available,” without warranties of accuracy, completeness, availability, or fitness for a particular purpose, or a promise that it will prevent benefit loss, overpayment, or a missed deadline.",
      },
      {
        kind: "p",
        text: "Subject to the exceptions below, you release P3 Development Partners LLC and its officers, members, employees, contractors, and agents from claims arising solely from the ordinary beta-testing risks described above, including claims of ordinary negligence in operating the beta. To the extent the law allows, those persons and the company are not liable for indirect, incidental, special, consequential, or punitive damages, including benefit, income, service, data, or opportunity losses arising from use of, or inability to use, the beta.",
      },
      {
        kind: "p",
        text: "For claims not excluded, the combined total liability of P3 Development Partners LLC and those persons arising from the beta is limited to the greater of the amount you paid P3 Development Partners LLC for the beta in the three months before the event or $100.",
      },
      {
        kind: "p",
        text: "These risk, release, warranty, and liability provisions do not cover fraud, intentional wrongdoing, recklessness, gross negligence, unlawful handling of personal information, or liability or rights that the law does not allow to be waived or limited.",
      },
    ],
  },
  {
    title: "7. Your information (Privacy Notice)",
    blocks: [
      {
        kind: "p",
        text: "What we may handle: your contact details; benefit programs, dates, household and caregiver information; documents you upload (which may include health, disability, financial, tax, identity, or benefit information); financial data you choose to connect; messages and feedback; and basic device and usage data.",
      },
      {
        kind: "p",
        text: "Why: to run your account, send reminders and alerts, support caregivers you approve, keep the service secure, fix problems, evaluate the beta, and comply with the law.",
      },
      {
        kind: "p",
        text: "Sharing: We never sell your benefit, health, or financial information. We share it only with (a) service providers who host, secure, or support the beta under appropriate contracts, (b) people you authorize, (c) authorities when the law requires, and (d) a buyer or successor if the business is sold, under the same protections. The service providers used for this beta are Railway (application hosting), MongoDB Atlas (database and uploaded files), Plaid (bank connection), Mailgun (email), and Anthropic (the in-app advisor, only when you use it).",
      },
      {
        kind: "p",
        text: "Connected accounts: If you connect a bank or other outside service, its own terms and privacy rules also apply, and we do not control it. Connected data is a prompt for you to review; it is not treated as official countable income or resources.",
      },
      {
        kind: "p",
        text: "De-identified data: We may use information that cannot reasonably be traced to you to evaluate and improve Bene-Watch and to report results. We will not try to re-identify it except for security, quality, or legal reasons. We will not use your name, photo, voice, or story publicly without your separate written permission.",
      },
      { kind: "p", text: "Security: These safeguards are in operation for this beta:" },
      {
        kind: "ul",
        items: [
          "The site is served over HTTPS.",
          "Passwords are stored only as a hash, and sign-in and password reset use emailed codes.",
          "Bank sign-in happens on Plaid’s screen. Bene-Watch stores only an AES-256-GCM encrypted access token, never your bank password, and cannot move money.",
          "Uploaded documents and account records are stored in MongoDB Atlas.",
          "Account and alert email goes through Mailgun to the address you choose.",
          "If you use the in-app advisor, your question and a snapshot of your programs, income, balances, and recent transactions are sent to Anthropic to generate the reply. They are not stored as a chat history.",
          "You can delete your account in Settings. This removes those records from the application database and attempts to revoke the bank connection.",
          "We do not sell your information, and we do not send it to any government agency unless you ask us to or the law requires it (see Sharing above). No system is perfectly secure. If your information is breached, we will notify you as the law requires.",
        ],
      },
      {
        kind: "p",
        text: "Keeping and deleting: We keep information only as long as reasonably needed for the beta, legal or security duties, or as told to you at enrollment. You can ask to see, correct, or delete your information, or close your account, by emailing support@bene-watch.com or by using Delete account in Settings. We may need to verify who you are, and some backups or legally required records may take time to clear.",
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
        text: "You can stop at any time by emailing support@bene-watch.com or by deleting your account in Settings. We may pause or end your access for security, legal, misuse, unclear authority, or product reasons. Stopping does not undo lawful handling of your information before you left. Please export any records you need before the beta ends.",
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

export const BETA_AGREEMENT_UNDERSTANDINGS = [
  "Bene-Watch is a beta tool and may be wrong, late, or unavailable.",
  "It does not make government decisions or guarantee my benefits, and it is not legal, tax, financial, medical, or benefits advice.",
  "I am still responsible for checking official notices and deadlines and for what I submit.",
  "I accept the ordinary risks of testing early software and understand the limited release and liability provisions in Section 6, subject to the exceptions stated there.",
  "I have read (or had read to me) the privacy terms in Section 7.",
  "If I enter someone else’s information, I have the authority or permission to do so.",
];
