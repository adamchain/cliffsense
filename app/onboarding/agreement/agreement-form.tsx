"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { BetaParticipantAgreement } from "@/components/legal/beta-participant-agreement";
import {
  BETA_AGREEMENT_ACK_IDS,
  BETA_AGREEMENT_ACKNOWLEDGMENTS,
  BETA_AGREEMENT_CAPACITIES,
  type BetaAgreementCapacity,
} from "@/lib/legal/beta-participant-agreement";

export function AgreementForm() {
  const router = useRouter();
  const { update } = useSession();
  const [signature, setSignature] = useState("");
  const [capacity, setCapacity] = useState<BetaAgreementCapacity | "">("");
  const [checked, setChecked] = useState<string[]>([]);
  const [readAgreement, setReadAgreement] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const acknowledgmentsComplete = BETA_AGREEMENT_ACK_IDS.every((id) => checked.includes(id));
  const signed = readAgreement && acknowledgmentsComplete && capacity !== "" && signature.trim().length >= 2;

  function toggle(id: string) {
    setChecked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!readAgreement) {
      setError("Scroll to the end of the agreement before you sign.");
      return;
    }
    if (!acknowledgmentsComplete || !capacity) {
      setError("Check each acknowledgment and choose the capacity in which you are signing.");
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
        betaAgreementCapacity: capacity,
        betaAgreementAcknowledgments: checked,
        onboardingStep: "setup",
      }),
    });
    const j = (await res.json().catch(() => ({}))) as { error?: string; user?: { onboardingStep?: string } };
    setLoading(false);
    if (!res.ok) {
      setError(j.error ?? "Could not save. Please try again.");
      return;
    }
    const nextStep = j.user?.onboardingStep ?? "setup";
    await update({ onboardingStep: nextStep });
    router.push(nextStep === "complete" ? "/dashboard" : "/onboarding/setup");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="cs-card space-y-4 p-6 text-[13px] leading-relaxed text-[var(--color-cs-text-secondary)] md:p-7">
        <BetaParticipantAgreement onReachedEnd={setReadAgreement} />
        <fieldset className="space-y-2 border-0 p-0" disabled={!readAgreement}>
          <legend className="mb-1 text-[13px] font-semibold text-[var(--color-cs-text)]">
            Acknowledge each item. None are checked for you.
          </legend>
          {BETA_AGREEMENT_ACKNOWLEDGMENTS.map((item) => (
            <label key={item.id} className="flex items-start gap-2 text-[13px] text-[var(--color-cs-text)]">
              <input
                type="checkbox"
                className="mt-1"
                checked={checked.includes(item.id)}
                onChange={() => toggle(item.id)}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </fieldset>
        <label className="block text-[13px] text-[var(--color-cs-text)]">
          <span className="mb-1.5 block font-semibold">Capacity in which you are signing</span>
          <select
            required
            value={capacity}
            disabled={!readAgreement}
            onChange={(e) => setCapacity(e.target.value as BetaAgreementCapacity)}
            className="cs-input"
          >
            <option value="">Choose one</option>
            {BETA_AGREEMENT_CAPACITIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block pt-1 text-[13px] text-[var(--color-cs-text)]">
          <span className="mb-1.5 block font-semibold">Type your full legal name to sign</span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            placeholder={readAgreement ? "Your full legal name" : "Scroll to the end of the agreement first"}
            disabled={!readAgreement}
            className="cs-input"
          />
        </label>
      </div>
      {error ? <p className="text-[13px] text-[var(--color-cs-danger)]">{error}</p> : null}
      <div className="flex justify-end">
        <button type="submit" disabled={loading || !signed} className="cs-btn cs-btn-primary">
          {loading ? "Saving…" : "Accept agreement and continue"}
        </button>
      </div>
    </form>
  );
}
