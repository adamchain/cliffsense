"use client";

import { useState } from "react";
import Link from "next/link";
import { BetaParticipantAgreement } from "@/components/legal/beta-participant-agreement";
import { BENEFIT_OPTIONS } from "@/lib/leads/priority-access";
import {
  BETA_AGREEMENT_ACK_IDS,
  BETA_AGREEMENT_ACKNOWLEDGMENTS,
  BETA_AGREEMENT_CAPACITIES,
  type BetaAgreementCapacity,
} from "@/lib/legal/beta-participant-agreement";

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function PriorityAccessForm({ referral }: { referral: string }) {
  const [programs, setPrograms] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<{ acknowledgment: string; reference?: string } | null>(null);
  const [readAgreement, setReadAgreement] = useState(false);
  const [checked, setChecked] = useState<string[]>([]);
  const [capacity, setCapacity] = useState<BetaAgreementCapacity | "">("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (!readAgreement) {
      setError("Scroll to the end of the agreement before you sign.");
      return;
    }
    if (!BETA_AGREEMENT_ACK_IDS.every((id) => checked.includes(id)) || !capacity) {
      setError("Check each acknowledgment and choose the capacity in which you are signing.");
      return;
    }
    if (String(form.get("signature") ?? "").trim().length < 2) {
      setError("Type your name to sign the beta agreement.");
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/priority-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          name: form.get("name"),
          zipOrCounty: form.get("zipOrCounty"),
          programInterests: programs,
          betaInterest: "no",
          signature: form.get("signature"),
          capacity,
          acknowledgments: checked,
          marketingOptIn: false,
          referral,
          companyWebsite: form.get("companyWebsite"),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        error?: string;
        acknowledgment?: string;
        reference?: string;
      };
      if (!res.ok || !body.acknowledgment) {
        setError(body.error || "We could not save your registration. Nothing was added to the list.");
        return;
      }
      setDone({ acknowledgment: body.acknowledgment, reference: body.reference });
    } catch {
      setError("We could not save your registration. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="lead-success" role="status">
        <p className="cap" style={{ margin: 0, color: "#3B7A1E" }}>
          Priority Access List
        </p>
        <h2>You are registered.</h2>
        <p className="dek">{done.acknowledgment}</p>
        {done.reference ? <p className="lead-note">Reference {done.reference}</p> : null}
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate>
      <BetaParticipantAgreement onReachedEnd={setReadAgreement} />
      <div className="field-row">
        <label className="field">
          <span className="lbl">Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label className="field">
          <span className="lbl">Name <span className="hint">optional</span></span>
          <input name="name" type="text" autoComplete="name" maxLength={120} />
        </label>
      </div>
      <label className="field">
        <span className="lbl">Pennsylvania ZIP code or county <span className="hint">optional</span></span>
        <input name="zipOrCounty" type="text" autoComplete="postal-code" maxLength={80} placeholder="ZIP or county only" />
      </label>
      <fieldset>
        <legend>Benefit programs you want subscription news about <span className="hint">optional</span></legend>
        <div className="checks">
          {BENEFIT_OPTIONS.map((option) => (
            <label key={option.id}>
              <input
                type="checkbox"
                checked={programs.includes(option.id)}
                onChange={() => setPrograms((current) => toggle(current, option.id))}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={!readAgreement}>
        <legend>Acknowledge each item. None are checked for you.</legend>
        <div className="checks">
          {BETA_AGREEMENT_ACKNOWLEDGMENTS.map((item) => (
            <label key={item.id}>
              <input
                type="checkbox"
                checked={checked.includes(item.id)}
                onChange={() => setChecked((current) => toggle(current, item.id))}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        <span className="lbl">Capacity in which you are signing</span>
        <select
          required
          value={capacity}
          disabled={!readAgreement}
          onChange={(event) => setCapacity(event.target.value as BetaAgreementCapacity)}
        >
          <option value="">Choose one</option>
          {BETA_AGREEMENT_CAPACITIES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="lbl">Type your full legal name to sign</span>
        <input
          name="signature"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={120}
          placeholder={readAgreement ? "Your full name" : "Scroll to the end of the agreement first"}
          disabled={!readAgreement}
        />
      </label>
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error ? (
        <p className="lead-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="lead-actions">
        <button className="btn btn-g" type="submit" disabled={pending || !readAgreement}>
          {pending ? "Saving…" : "Join the Priority Access List"}
        </button>
        <Link className="btn btn-l" href="/mco-inquiry">
          MCO & Institutional Pilot Inquiry
        </Link>
      </div>
    </form>
  );
}
