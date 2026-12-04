"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BetaParticipantAgreement } from "@/components/legal/beta-participant-agreement";
import {
  BENEFIT_OPTIONS,
  EVENT_OPTIONS,
  ROLE_OPTIONS,
  TRI_OPTIONS,
  WORK_OPTIONS,
} from "@/lib/leads/priority-access";

type Interest = "" | "yes" | "possibly" | "no";

const emptyScreening = {
  role: "",
  adult: false,
  benefits: [] as string[],
  work: "",
  events: [] as string[],
  financialAlertInterest: "",
  feedbackCommitment: "",
};

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function PriorityAccessForm({ referral }: { referral: string }) {
  const [interest, setInterest] = useState<Interest>("");
  const [screening, setScreening] = useState(emptyScreening);
  const [programs, setPrograms] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<{ acknowledgment: string; reference?: string } | null>(null);
  const [readAgreement, setReadAgreement] = useState(false);

  const showScreening = interest === "yes";
  const possibly = interest === "possibly";
  const selectionCopy = useMemo(
    () =>
      "We plan to invite a limited number of additional Pennsylvania households into Bene-Watch beta testing. We will select participants based on the benefit programs, work or financial-change situations, upcoming notices or renewals, and scenarios we most need to test—not in registration order. We particularly welcome working beneficiaries but do not require employment. A beta-interest submission does not guarantee selection. Selected families will receive a separate invitation, terms and pilot plan before access begins. Others remain on the free Priority Access List for subscription announcements. No purchase or payment information is required to express interest.",
    [],
  );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (!readAgreement) {
      setError("Scroll to the end of the agreement before you sign.");
      return;
    }
    if (!interest) {
      setError("Choose Yes, Possibly, or No for the beta question.");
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
          betaInterest: interest,
          screening: showScreening ? screening : undefined,
          signature: form.get("signature"),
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
        <span className="lbl">Pennsylvania ZIP code or county <span className="hint">optional unless you apply for the beta</span></span>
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

      <fieldset>
        <legend>Would you also be interested in being considered for a limited Bene-Watch beta?</legend>
        <div className="choices">
          {(
            [
              ["yes", "Yes, I would like to apply"],
              ["possibly", "Possibly, send me information"],
              ["no", "No, subscription updates only"],
            ] as const
          ).map(([id, label]) => (
            <label key={id}>
              <input
                type="radio"
                name="betaInterest"
                value={id}
                checked={interest === id}
                onChange={() => setInterest(id)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {possibly ? (
        <div className="lead-callout">
          The limited beta is separate from the Priority Access List. Households are invited for scenarios we need to test, not in registration order. Choosing Possibly sends you more information. It does not start screening, enroll you, create an account, or ask for benefit records. No payment is required. Choose Yes if you want to be considered.
        </div>
      ) : null}

      {showScreening ? (
        <div className="screen-block">
          <p className="lead-note">{selectionCopy}</p>
          <p className="hint">2. Pennsylvania location is the ZIP code or county above. It is required for a beta application, and it should not be a street address.</p>
          <p className="hint">
            These seven questions are only for beta consideration. Do not include a diagnosis, Social Security number, case number, bank login, balance, or benefit document. Answering them does not accept you into the beta or authorize a bank connection.
          </p>
          <fieldset>
            <legend>1. Account holder / role</legend>
            <div className="choices">
              {ROLE_OPTIONS.map((option) => (
                <label key={option.id}>
                  <input
                    type="radio"
                    name="role"
                    value={option.id}
                    checked={screening.role === option.id}
                    onChange={() => setScreening((s) => ({ ...s, role: option.id }))}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="consent">
            <input
              type="checkbox"
              checked={screening.adult}
              onChange={(event) => setScreening((s) => ({ ...s, adult: event.target.checked }))}
            />
            <span>I am at least 18. The account holder must be an adult. Authority to manage another adult’s records is confirmed later, not on this form.</span>
          </label>
          <fieldset>
            <legend>3. Benefits currently managed</legend>
            <p className="hint">These answers describe a prospective case. They are not verified enrollment.</p>
            <div className="checks">
              {BENEFIT_OPTIONS.map((option) => (
                <label key={option.id}>
                  <input
                    type="checkbox"
                    checked={screening.benefits.includes(option.id)}
                    onChange={() =>
                      setScreening((s) => ({ ...s, benefits: toggle(s.benefits, option.id) }))
                    }
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>4. Work or wage situation</legend>
            <div className="choices">
              {WORK_OPTIONS.map((option) => (
                <label key={option.id}>
                  <input
                    type="radio"
                    name="work"
                    value={option.id}
                    checked={screening.work === option.id}
                    onChange={() => setScreening((s) => ({ ...s, work: option.id }))}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>5. Events likely during the next 90 days</legend>
            <p className="hint">No amounts or records at this stage. Do not manufacture a notice if none is expected.</p>
            <div className="checks">
              {EVENT_OPTIONS.map((option) => (
                <label key={option.id}>
                  <input
                    type="checkbox"
                    checked={screening.events.includes(option.id)}
                    onChange={() => setScreening((s) => ({ ...s, events: toggle(s.events, option.id) }))}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>6. If separately offered and explained, would you consider testing a secure, optional bank connection?</legend>
            <p className="hint">This is not consent to link a bank account or to process financial data.</p>
            <div className="choices">
              {TRI_OPTIONS.map((option) => (
                <label key={option.id}>
                  <input
                    type="radio"
                    name="financialAlertInterest"
                    value={option.id}
                    checked={screening.financialAlertInterest === option.id}
                    onChange={() => setScreening((s) => ({ ...s, financialAlertInterest: option.id }))}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>7. If selected, can you complete a brief check-in (roughly five minutes weekly) and report relevant notices, form submissions and alert problems through the approved secure in-app channel?</legend>
            <div className="choices">
              {TRI_OPTIONS.map((option) => (
                <label key={option.id}>
                  <input
                    type="radio"
                    name="feedbackCommitment"
                    value={option.id}
                    checked={screening.feedbackCommitment === option.id}
                    onChange={() => setScreening((s) => ({ ...s, feedbackCommitment: option.id }))}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      ) : null}

      <label className="field">
        <span className="lbl">Type your name to sign</span>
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
      <label className="consent">
        <input name="marketingOptIn" type="checkbox" />
        <span>Send me occasional Bene-Watch news beyond Priority Access updates. Optional.</span>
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
