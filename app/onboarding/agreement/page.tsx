import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { betaAgreementAccepted } from "@/lib/onboarding/beta-agreement";
import { onboardingPathForStep } from "@/lib/onboarding/steps";
import { AgreementForm } from "./agreement-form";

export default async function OnboardingAgreementPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/auth/signin");
  }
  if (await betaAgreementAccepted(session.user.id)) {
    const next = onboardingPathForStep(session.user.onboardingStep ?? "setup");
    redirect(next === "/onboarding/agreement" ? "/onboarding/setup" : next);
  }

  return (
    <OnboardingShell
      accountType={session.user.accountType}
      currentStepId="agreement"
      eyebrow="Revised December 10, 2026"
      title="Beta Participant Agreement"
      subtitle="Read the contract, acknowledge the liability terms, then type your name to sign."
    >
      <AgreementForm />
    </OnboardingShell>
  );
}
