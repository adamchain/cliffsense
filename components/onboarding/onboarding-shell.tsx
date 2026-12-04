import type { ReactNode } from "react";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import type { OnboardingStepId } from "@/lib/onboarding/steps";
import { getOnboardingSteps, onboardingStepIndex } from "@/lib/onboarding/steps";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";
import { BrandLogo } from "@/components/brand/brand-logo";
import { SetupGuide } from "@/components/setup/setup-guide";

type OnboardingShellProps = {
  accountType: string | undefined;
  currentStepId: OnboardingStepId;
  /** Small uppercase eyebrow (e.g. "Profile"). */
  eyebrow?: ReactNode;
  /** Page heading. */
  title: ReactNode;
  /** Supporting copy under the heading. */
  subtitle?: ReactNode;
  /** Inner progress for a multi-question step. */
  subProgress?: { current: number; total: number };
  /** Bank return page is not one of the three setup steps. */
  showProgress?: boolean;
  children: ReactNode;
};

/**
 * Minimalist onboarding chrome, modeled on the sign-in page: a calm surface
 * background, a thin progress header, and a single centered column with the
 * brand mark, an eyebrow/title/subtitle header, and the step's form card. No
 * full-bleed sidebar — the focus stays on the one task.
 */
export function OnboardingShell({
  accountType,
  currentStepId,
  eyebrow,
  title,
  subtitle,
  subProgress,
  showProgress = true,
  children,
}: OnboardingShellProps) {
  const steps = getOnboardingSteps(accountType);
  const idx = onboardingStepIndex(steps, currentStepId);
  const prevStep = idx > 0 ? steps[idx - 1] : null;
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-cs-surface)] font-sans text-[13px] text-[var(--color-cs-text)]">
      {showProgress ? (
        <OnboardingProgress steps={steps} currentStepId={currentStepId} subProgress={subProgress} />
      ) : null}
      <SetupGuide presentation="dock" />
      <main className="mx-auto w-full max-w-lg px-5 py-10 sm:py-14">
        <Link href="/" className="inline-flex" aria-label="Bene-Watch home">
          <BrandLogo priority className="h-8 w-auto" />
        </Link>
        {showProgress && prevStep ? (
          <Link
            href={prevStep.path}
            className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-cs-text-secondary)] hover:text-[var(--color-cs-brand)]"
          >
            <IconArrowLeft size={16} stroke={2} aria-hidden />
            Back to {prevStep.label}
          </Link>
        ) : null}
        <div className={showProgress && prevStep ? "mt-4" : "mt-7"}>
          {eyebrow ? (
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-cs-text-secondary)]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-1.5 text-[24px] font-bold leading-tight tracking-tight text-[var(--color-cs-text)]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-cs-text-secondary)]">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
