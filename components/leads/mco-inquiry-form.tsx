"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTACT_METHODS, CONTACT_ROLES, MCO_INTERESTS, ORG_TYPES } from "@/lib/leads/mco-inquiry";

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function McoInquiryForm({ referral }: { referral: string }) {
  const [interests, setInterests] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<{ acknowledgment: string; reference?: string } | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (interests.length === 0) {
      setError("Select at least one pilot interest.");
      return;
    }
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      const res = await fetch("/api/mco-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organization: form.get("organization"),
          orgType: form.get("orgType"),
          contactName: form.get("contactName"),
          title: form.get("title"),
          email: form.get("email"),
          phone: form.get("phone"),
          contactRole: form.get("contactRole"),
          interests,
          geography: form.get("geography"),
          population: form.get("population"),
          cohortBand: form.get("cohortBand"),
          note: form.get("note"),
          contactMethod: form.get("contactMethod") || "email",
          discussionWindow: form.get("discussionWindow"),
          privacyAccepted: form.get("privacyAccepted") === "on",
          marketingOptIn: form.get("marketingOptIn") === "on",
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
        setError(body.error || "We could not save your inquiry. Nothing was submitted.");
        return;
      }
      setDone({ acknowledgment: body.acknowledgment, reference: body.reference });
    } catch {
      setError("We could not save your inquiry. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="lead-success" role="status">
        <p className="cap" style={{ margin: 0, color: "#3B7A1E" }}>
          Inquiry received
        </p>
        <h2>We have your request.</h2>
        <p className="dek">{done.acknowledgment}</p>
        {done.reference ? <p className="lead-note">Reference {done.reference}</p> : null}
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit}>
      <label className="field">
        <span className="lbl">Organization</span>
        <input name="organization" type="text" required maxLength={160} autoComplete="organization" />
      </label>
      <label className="field">
        <span className="lbl">Organization type</span>
        <select name="orgType" required defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {ORG_TYPES.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="lbl">Your name</span>
        <input name="contactName" type="text" required maxLength={120} autoComplete="name" />
      </label>
      <label className="field">
        <span className="lbl">Title</span>
        <input name="title" type="text" required maxLength={120} autoComplete="organization-title" />
      </label>
      <label className="field">
        <span className="lbl">Work email</span>
        <input name="email" type="email" required maxLength={254} autoComplete="email" />
      </label>
      <label className="field">
        <span className="lbl">Telephone <span className="hint">optional</span></span>
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
      </label>
      <label className="field">
        <span className="lbl">Your role in this inquiry</span>
        <select name="contactRole" required defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {CONTACT_ROLES.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend>What would you like to discuss?</legend>
        <div className="checks">
          {MCO_INTERESTS.map((option) => (
            <label key={option.id}>
              <input
                type="checkbox"
                checked={interests.includes(option.id)}
                onChange={() => setInterests((current) => toggle(current, option.id))}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        <span className="lbl">Geography <span className="hint">optional</span></span>
        <input name="geography" type="text" maxLength={160} />
      </label>
      <label className="field">
        <span className="lbl">Target population <span className="hint">optional, no member roster</span></span>
        <input name="population" type="text" maxLength={160} />
      </label>
      <label className="field">
        <span className="lbl">Approximate cohort band <span className="hint">optional</span></span>
        <input name="cohortBand" type="text" maxLength={80} placeholder="For example, under 50 households" />
      </label>
      <label className="field">
        <span className="lbl">Nonconfidential note <span className="hint">optional</span></span>
        <textarea name="note" maxLength={1000} />
      </label>
      <label className="field">
        <span className="lbl">Preferred contact method</span>
        <select name="contactMethod" defaultValue="email">
          {CONTACT_METHODS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="lbl">Feasible discussion window <span className="hint">optional</span></span>
        <input name="discussionWindow" type="text" maxLength={160} />
      </label>
      <div className="lead-note">
        This inquiry asks for permission to contact you about a possible discussion. It does not create a pilot, a purchase, or a partnership. Do not include member names, case numbers, claim identifiers, diagnoses, medical records, or financial records. There is no place to attach a file. Bene-Watch stores the inquiry so the team can respond. Ask for deletion at frank@bene-watch.com.
      </div>
      <label className="consent">
        <input name="privacyAccepted" type="checkbox" required />
        <span>I agree to this inquiry notice, and Bene-Watch may contact me about this inquiry.</span>
      </label>
      <label className="consent">
        <input name="marketingOptIn" type="checkbox" />
        <span>Send occasional Bene-Watch news unrelated to this inquiry. Optional.</span>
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
        <button className="btn btn-g" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send Pilot Inquiry"}
        </button>
        <Link className="btn btn-b" href="/priority-access">
          Household Priority Access
        </Link>
      </div>
    </form>
  );
}
