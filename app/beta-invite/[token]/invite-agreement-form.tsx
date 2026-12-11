"use client";

import { useState } from "react";
import Link from "next/link";
import { BetaParticipantAgreement } from "@/components/legal/beta-participant-agreement";
import {
  BETA_AGREEMENT_ACK_IDS,
  BETA_AGREEMENT_ACKNOWLEDGMENTS,
  BETA_AGREEMENT_CAPACITIES,
  type BetaAgreementCapacity,
  type PilotPlan,
} from "@/lib/legal/beta-participant-agreement";

export function InviteAgreementForm({
  token,
  defaultEmail,
  defaultName,
  plan,
}: {
  token: string;
  defaultEmail: string;
  defaultName: string;
  plan: PilotPlan;
}) {
  const [readAgreement, setReadAgreement] = useState(false);
  const [checked, setChecked] = useState<string[]>([]);
  const [capacity, setCapacity] = useState<BetaAgreementCapacity | "">("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<{ message: string; email: string } | null>(null);

  function toggle(id: string) {
    setChecked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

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
    if (String(form.get("password") ?? "") !== String(form.get("confirm") ?? "")) {
      setError("The two passwords do not match.");
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/beta-invite/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          email: form.get("email"),
          password: form.get("password"),
          signature: form.get("signature"),
          capacity,
          beneficiaryName: form.get("beneficiaryName"),
          acknowledgments: checked,
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; message?: string; email?: string };
      if (!res.ok || !body.message) {
        setError(body.error || "We could not record your signature. Nothing was signed. Please try again.");
        return;
      }
      setDone({ message: body.message, email: body.email ?? "" });
    } catch {
      setError("We could not record your signature. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="lead-success" role="status">
        <p className="cap" style={{ margin: 0, color: "#3B7A1E" }}>
          Signed
        </p>
        <h2>Welcome to the Bene-Watch beta.</h2>
        <p className="dek">{done.message}</p>
        <div className="lead-actions">
          <Link className="btn btn-g" href={`/auth/signin${done.email ? `?email=${encodeURIComponent(done.email)}` : ""}`}>
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate>
      <BetaParticipantAgreement onReachedEnd={setReadAgreement} plan={plan} />

      <fieldset disabled={!readAgreement}>
        <legend>What I understand by signing. Check each item; none are checked for you.</legend>
        <div className="checks">
          {BETA_AGREEMENT_ACKNOWLEDGMENTS.map((item) => (
            <label key={item.id}>
              <input type="checkbox" checked={checked.includes(item.id)} onChange={() => toggle(item.id)} />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="lbl">Signer capacity</span>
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
      {capacity === "authorized_representative" ? (
        <label className="field">
          <span className="lbl">Beneficiary name</span>
          <input name="beneficiaryName" type="text" maxLength={120} required />
        </label>
      ) : null}

      <div className="field-row">
        <label className="field">
          <span className="lbl">Email for your sign-in</span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={defaultEmail} />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span className="lbl">Create a password</span>
          <input name="password" type="password" autoComplete="new-password" required minLength={8} />
        </label>
        <label className="field">
          <span className="lbl">Confirm password</span>
          <input name="confirm" type="password" autoComplete="new-password" required minLength={8} />
        </label>
      </div>

      <label className="field">
        <span className="lbl">Electronic signature — type your full legal name</span>
        <input
          name="signature"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={120}
          defaultValue=""
          placeholder={readAgreement ? defaultName || "Your full legal name" : "Scroll to the end of the agreement first"}
          disabled={!readAgreement}
        />
      </label>

      {error ? (
        <p className="lead-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="lead-actions">
        <button className="btn btn-g" type="submit" disabled={pending || !readAgreement}>
          {pending ? "Signing…" : "Sign and join the beta"}
        </button>
      </div>
    </form>
  );
}
