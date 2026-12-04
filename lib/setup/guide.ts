export type SetupGuideItem = {
  id: "agreement" | "approval" | "person" | "programs" | "renewal" | "alerts" | "bank";
  title: string;
  detail: string;
  done: boolean;
  href: string | null;
  required: boolean;
};

export function buildSetupGuide(input: {
  agreementAccepted: boolean;
  approved: boolean;
  rejected: boolean;
  personNamed: boolean;
  programCount: number;
  renewalCount: number;
  alertsSaved: boolean;
  bankConnected: boolean;
}): SetupGuideItem[] {
  return [
    {
      id: "agreement",
      title: "Beta agreement",
      detail: "The agreement is on file with the admin review.",
      done: input.agreementAccepted,
      href: input.agreementAccepted ? null : "/onboarding/agreement",
      required: true,
    },
    {
      id: "approval",
      title: "Admin approval",
      detail: input.rejected
        ? "This agreement was not approved. The note on this page explains what to do next."
        : input.approved
          ? "Approved. The app is open."
          : "An admin reviews the agreement. This checks off when you are approved. You can fill in the other items while you wait.",
      done: input.approved,
      href: null,
      required: true,
    },
    {
      id: "person",
      title: "The person this record is for",
      detail: "First and last name.",
      done: input.personNamed,
      href: "/onboarding/setup",
      required: true,
    },
    {
      id: "programs",
      title: "Benefit programs",
      detail: "At least one program, such as SNAP, SSI, SSDI, Medicaid, or QMB.",
      done: input.programCount > 0,
      href: "/onboarding/setup",
      required: true,
    },
    {
      id: "renewal",
      title: "A renewal or review date",
      detail: "A date on at least one of the programs you selected.",
      done: input.renewalCount > 0,
      href: "/onboarding/setup",
      required: true,
    },
    {
      id: "alerts",
      title: "Where alerts should go",
      detail: "The email address that should receive benefit alerts.",
      done: input.alertsSaved,
      href: "/onboarding/notifications",
      required: true,
    },
    {
      id: "bank",
      title: "Bank connection",
      detail: "Optional. Connect a bank when you want income estimates. Money never moves.",
      done: input.bankConnected,
      href: "/onboarding/plaid",
      required: false,
    },
  ];
}

export function setupGuideRemaining(items: SetupGuideItem[]): number {
  return items.filter((item) => item.required && !item.done).length;
}
