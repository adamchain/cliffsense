"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTACT_PREFERENCES, INTEREST_ROLES } from "@/lib/leads/priority-access";

export function PriorityAccessForm({ referral }: { referral: string }) {
  const [preference, setPreference] = useState<"email" | "phone" | "">("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<{ acknowledgment: string; reference?: string } | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const contact = String(form.get("contact") ?? "").trim();
    if (String(form.get("name") ?? "").trim().length < 2) {
      setError("Enter your name.");
      return;
    }
    if (!preference || !contact) {
      setError("Choose email or phone and enter how to reach you.");
      return;
    }
    if (!form.get("paResident") || !form.get("interestRole")) {
      setError("Answer both questions.");
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/priority-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          contactPreference: preference,
          email: preference === "email" ? contact : "",
          phone: preference === "phone" ? contact : "",
          paResident: form.get("paResident"),
          interestRole: form.get("interestRole"),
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
        setError(body.error || "We could not save your request. Please try again.");
        return;
      }
      setDone({ acknowledgment: body.acknowledgment, reference: body.reference });
    } catch {
      setError("We could not save your request. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="lead-success" role="status">
        <p className="cap" style={{ margin: 0, color: "#3B7A1E" }}>
          Beta interest form
        </p>
        <h2>We received your request.</h2>
        <p className="dek">{done.acknowledgment}</p>
        {done.reference ? <p className="lead-note">Reference {done.reference}</p> : null}
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate>
      <p className="dek" style={{ marginTop: 0 }}>
        I’d like Bene-Watch to consider my household for its Pennsylvania beta. The pilot lasts about 90 days. If
        selected, I’ll be asked to check in during the first week and about every two weeks afterward, and to share
        relevant benefit notices and updates through a secure channel. Around days 30 and 90, I’ll also be asked what
        worked and what was difficult.
      </p>
      <p className="dek">
        If Bene-Watch offers me a place, I’ll review the agreement and a schedule that works for my household before
        deciding whether to join.
      </p>

      <label className="field">
        <span className="lbl">Your name</span>
        <input name="name" type="text" autoComplete="name" required minLength={2} maxLength={120} />
      </label>

      <fieldset>
        <legend>Preferred way to reach you</legend>
        <div className="checks">
          {CONTACT_PREFERENCES.map((option) => (
            <label key={option.id}>
              <input
                type="radio"
                name="contactPreference"
                value={option.id}
                checked={preference === option.id}
                onChange={() => setPreference(option.id)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="lbl">{preference === "phone" ? "Phone number" : preference === "email" ? "Email address" : "Email address or phone number"}</span>
        <input
          key={preference}
          name="contact"
          type={preference === "phone" ? "tel" : "email"}
          autoComplete={preference === "phone" ? "tel" : "email"}
          required
          maxLength={254}
          disabled={!preference}
          placeholder={preference ? "" : "Choose email or phone first"}
        />
      </label>

      <fieldset>
        <legend>Does the person whose benefits would be included live in Pennsylvania?</legend>
        <div className="checks">
          <label>
            <input type="radio" name="paResident" value="yes" required />
            <span>Yes</span>
          </label>
          <label>
            <input type="radio" name="paResident" value="no" />
            <span>No</span>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>I’m interested as</legend>
        <div className="checks">
          {INTEREST_ROLES.map((option) => (
            <label key={option.id}>
              <input type="radio" name="interestRole" value={option.id} required />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="lead-note">
        Please provide only the information above. Save benefit notices, medical or financial records, and documents
        about caregiver authority for enrollment.
      </p>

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
        <button className="btn btn-g" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Ask to be considered"}
        </button>
        <Link className="btn btn-l" href="/mco-inquiry">
          MCO & Institutional Pilot Inquiry
        </Link>
      </div>
    </form>
  );
}
