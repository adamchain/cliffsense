import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Important information — Bene-Watch",
  description: "What Bene-Watch does and does not do.",
};

export default function DisclaimerPage() {
  return (
    <article>
      <header className="border-b border-[var(--color-cs-border)] pb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-cs-accent-orange)]">
          Bene-Watch
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-cs-navy)] sm:text-4xl">
          Important Information About Using Bene-Watch
        </h1>
      </header>
      <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-[var(--color-cs-text-secondary)]">
        <p>
          Bene-Watch is a benefit-continuity and organizational tool operated by P3 Development Partners
          LLC. It is designed to help beneficiaries and authorized caregivers understand potential benefit
          risks, organize records, track deadlines, and prepare for reporting and renewal obligations.
        </p>
        <p>
          Bene-Watch does not determine eligibility, guarantee continued benefits, or replace official
          government notices, requirements, or procedures.
        </p>
        <p>
          Information, calculations, AI-generated responses, reminders, alerts, and form-preparation
          assistance may be incomplete, inaccurate, outdated, delayed, or unavailable. The absence of an
          alert does not mean that no reporting obligation or eligibility risk exists.
        </p>
        <p>
          Users remain responsible for confirming applicable requirements and deadlines, reviewing the
          accuracy and completeness of forms and supporting documents, making required submissions
          through official channels, and following up with the appropriate government agencies.
        </p>
        <p>
          Uploading documents to Bene-Watch or marking a task complete does not constitute submission to
          a government agency.
        </p>
        <p>
          Bene-Watch does not provide legal, financial, tax, medical, or other professional advice. Use
          of Bene-Watch does not establish an attorney-client, fiduciary, or other professional
          relationship with P3 Development Partners LLC, its founders, or personnel.
        </p>
        <p>
          Users should consult the appropriate government agency or a qualified professional before
          making decisions that could materially affect their benefits or legal rights.
        </p>
        <p>
          Use of Bene-Watch is subject to its Terms of Use, Privacy Notice, and, where applicable, Beta
          Participant Agreement.
        </p>
      </div>
    </article>
  );
}
