"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { AuthLoadingOverlay } from "@/components/auth/auth-loading-overlay";
import {
  authLabelClass,
  authPrimaryButtonClass,
  authTextInputClass,
} from "@/components/auth/auth-field-classes";
import { AuthPageShell } from "@/components/layout/auth-page-shell";

export function JoinForm({ initialEmail }: { initialEmail: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function register() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, accountType: "beneficiary" }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError((j as { error?: string }).error ?? "Could not save the agreement");
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { emailSent?: boolean };
      setCodeSent(true);
      if (j.emailSent === false) {
        setError("The agreement was saved, but we couldn't email your code. Use Resend to try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function resendCode() {
    setError(null);
    setSendingCode(true);
    try {
      const res = await fetch("/api/auth/login-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError((j as { error?: string }).error ?? "Could not resend the code.");
      }
    } catch {
      setError("Could not resend the code.");
    } finally {
      setSendingCode(false);
    }
  }

  async function verify() {
    setError(null);
    setLoading(true);
    try {
      const sign = await signIn("email-code", {
        email,
        code,
        redirect: false,
        callbackUrl: "/application",
      });
      if (sign?.error) {
        setError("That code is invalid or expired. Request a new one.");
        return;
      }
      router.push("/application");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {loading ? (
        <AuthLoadingOverlay title="Saving the agreement" subtitle="Sending this to the admin review…" />
      ) : null}
      <AuthPageShell width="lg">
        <header className="border-b border-[var(--color-cs-border)] pb-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-cs-accent-orange)]">
            Beta agreement
          </p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--color-cs-navy)] sm:text-4xl">
            {codeSent ? "Confirm your email" : "Request access"}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-cs-text-secondary)]">
            {codeSent
              ? "Enter the code we emailed. An admin still has to approve the agreement before the app opens."
              : "This is the only way in. The agreement goes to an admin. The app opens after it is approved."}
          </p>
        </header>

        <div className="mt-8 rounded-lg border border-[var(--color-cs-border)] bg-white p-6 sm:p-7">
          {!codeSent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void register();
              }}
              className="flex flex-col gap-5"
            >
              <div className="space-y-3 text-[13px] leading-relaxed text-[var(--color-cs-text-secondary)]">
                <p>
                  Bene-Watch is a free family-and-friends beta from P3 Development Partners LLC. We can end
                  the beta, or one account, at any time.
                </p>
                <p>
                  It keeps a record of someone’s benefits, renewal dates, and warnings. It is not a
                  government agency, a law firm, a benefits counselor, or a trustee. It does not decide
                  eligibility or guarantee that coverage will continue. An alert is an estimate from what
                  was entered. A notice from the agency controls.
                </p>
                <p>
                  Enter information only for yourself, or for a person who agreed you may keep this record.
                  An account does not make you their representative with any agency. A bank connection is
                  optional and comes later. We do not sell personal information. You can stop and ask us to
                  delete the account.
                </p>
              </div>
              <label className="flex cursor-pointer gap-3 text-[13px] leading-relaxed text-[var(--color-cs-text)]">
                <input
                  type="checkbox"
                  className="mt-0.5 accent-[var(--color-cs-brand)]"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  required
                />
                <span>I am at least 18, and I agree to this beta.</span>
              </label>
              <div className="flex flex-col gap-1.5">
                <label className={authLabelClass} htmlFor="join-name">Full name</label>
                <input id="join-name" value={name} onChange={(e) => setName(e.target.value)} className={authTextInputClass} required autoComplete="name" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className={authLabelClass} htmlFor="join-email">Email</label>
                <input id="join-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={authTextInputClass} required autoComplete="email" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className={authLabelClass} htmlFor="join-password">Password (at least 8 characters)</label>
                <input id="join-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={authTextInputClass} required minLength={8} autoComplete="new-password" />
              </div>
              {error ? <p className="text-[13px] font-medium text-[var(--color-cs-danger)]" role="alert">{error}</p> : null}
              <div className="flex flex-col-reverse gap-3 border-t border-[var(--color-cs-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[var(--color-cs-text-secondary)]">
                  Already approved?{" "}
                  <Link href="/auth/signin" className="font-semibold text-[var(--color-cs-brand)] hover:underline">Sign in</Link>
                </p>
                <button type="submit" disabled={loading || !accepted || password.length < 8} className={`${authPrimaryButtonClass} w-full sm:w-auto`}>
                  {loading ? "Sending…" : "Submit agreement"}
                </button>
              </div>
            </form>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void verify();
              }}
              className="flex flex-col gap-4"
            >
              <p className="text-sm text-[var(--color-cs-text-secondary)]">
                We emailed a 6-digit code to <span className="font-semibold text-[var(--color-cs-text)]">{email}</span>.
              </p>
              <div className="flex items-center justify-between">
                <label className={authLabelClass} htmlFor="join-code">6-digit code</label>
                <button type="button" onClick={() => void resendCode()} disabled={sendingCode} className="text-xs font-semibold text-[var(--color-cs-brand)] hover:underline disabled:opacity-50">
                  {sendingCode ? "Sending…" : "Resend"}
                </button>
              </div>
              <input id="join-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} className={authTextInputClass} required />
              {error ? <p className="text-[13px] font-medium text-[var(--color-cs-danger)]" role="alert">{error}</p> : null}
              <button type="submit" disabled={loading || code.length < 6} className={authPrimaryButtonClass}>
                {loading ? "Checking…" : "Continue"}
              </button>
            </form>
          )}
        </div>
      </AuthPageShell>
    </>
  );
}
