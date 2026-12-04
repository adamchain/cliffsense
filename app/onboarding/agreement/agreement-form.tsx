"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { BetaParticipantAgreement } from "@/components/legal/beta-participant-agreement";

export function AgreementForm() {
  const router = useRouter();
  const { update } = useSession();
  const [signature, setSignature] = useState("");
  const [readAgreement, setReadAgreement] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const signed = readAgreement && signature.trim().length >= 2;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!readAgreement) {
      setError("Scroll to the end of the agreement before you sign.");
      return;
    }
    if (!signed) return;
    setError(null);
    setLoading(true);
    const res = await fetch("/api/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        betaAgreementAccepted: true,
        betaAgreementSignature: signature.trim(),
        onboardingStep: "setup",
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError((j as { error?: string }).error ?? "Could not save. Please try again.");
      return;
    }
    await update({ onboardingStep: "setup" });
    router.push("/onboarding/setup");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="cs-card space-y-4 p-6 text-[13px] leading-relaxed text-[var(--color-cs-text-secondary)] md:p-7">
        <BetaParticipantAgreement onReachedEnd={setReadAgreement} />
        <label className="block pt-1 text-[13px] text-[var(--color-cs-text)]">
          <span className="mb-1.5 block font-semibold">Type your name to sign</span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            placeholder={readAgreement ? "Your full name" : "Scroll to the end of the agreement first"}
            disabled={!readAgreement}
            className="cs-input"
          />
        </label>
      </div>
      {error ? <p className="text-[13px] text-[var(--color-cs-danger)]">{error}</p> : null}
      <div className="flex justify-end">
        <button type="submit" disabled={loading || !signed} className="cs-btn cs-btn-primary">
          {loading ? "Saving…" : "Continue"}
        </button>
      </div>
    </form>
  );
}
