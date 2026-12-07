"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { AuthLoadingOverlay } from "@/components/auth/auth-loading-overlay";
import { AuthPageShell } from "@/components/layout/auth-page-shell";
import { sameOriginDest } from "@/lib/auth/redirect";
import { appPathAfterLogin } from "@/lib/auth/public-path";
import { IconLock, IconShieldCheck } from "@tabler/icons-react";

const SIGN_IN_TIMEOUT_MS = 20_000;

export default function SignInPage() {
  const searchParams = useSearchParams();
  /** Incomplete onboarding is sent to the right step by middleware after login. */
  const callbackUrl = appPathAfterLogin(searchParams.get("callbackUrl"));
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [accountMissing, setAccountMissing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function requestCode(e?: React.FormEvent) {
    e?.preventDefault();
    setError(null);
    setNotice(null);
    setAccountMissing(false);
    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }
    setSendingCode(true);
    try {
      const res = await fetch("/api/auth/login-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (res.status === 429) {
        setError("Too many code requests. Please wait a few minutes and try again.");
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
      if (res.status === 404 && j.code === "no_account") {
        setAccountMissing(true);
        setCodeSent(false);
        return;
      }
      if (!res.ok) {
        setError(j.error ?? "Could not send a code. Please try again.");
        return;
      }
      setCodeSent(true);
      setNotice(`A 6-digit code is on its way to ${email.trim()}.`);
    } catch {
      setError("Could not send a code. Please try again.");
    } finally {
      setSendingCode(false);
    }
  }

  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await Promise.race([
        signIn("email-code", {
          email,
          code,
          redirect: false,
          callbackUrl,
        }),
        new Promise<null>((_, reject) =>
          setTimeout(() => reject(new Error("timeout")), SIGN_IN_TIMEOUT_MS),
        ),
      ]);
      if (res?.error) {
        setError("That code is invalid or expired. Request a new one.");
        return;
      }
      window.location.assign(appPathAfterLogin(sameOriginDest(res?.url, callbackUrl)));
      await new Promise((r) => setTimeout(r, 8_000));
      setError("Sign-in is taking longer than expected. Please try again.");
    } catch (err) {
      setError(
        err instanceof Error && err.message === "timeout"
          ? "Sign-in timed out. Please try again."
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {loading ? (
        <AuthLoadingOverlay title="Signing you in" subtitle="Checking your sign-in code…" />
      ) : null}
      <AuthPageShell>
        {/* ---------- Heading ---------- */}
        <header className="border-b border-[var(--color-cs-border)] pb-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-cs-accent-orange)]">
            Secure sign-in
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-cs-navy)] sm:text-4xl">
            Sign in
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-cs-text-secondary)]">
            We’ll email you a 6-digit code. Use the address you signed up with.
          </p>
        </header>

        {/* ---------- Form card ---------- */}
        <div className="mt-8 rounded-lg border border-[var(--color-cs-border)] bg-white p-6 sm:p-7">
          <form className="flex flex-col gap-4" onSubmit={codeSent ? verifyCode : requestCode}>
            <div className="flex flex-col gap-1.5">
              <label className="cs-label" htmlFor="code-email">
                Email address
              </label>
              <input
                id="code-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setAccountMissing(false);
                }}
                placeholder="you@example.com"
                className="cs-input"
              />
            </div>
            {codeSent && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="cs-label" htmlFor="code">6-digit code</label>
                  <button
                    type="button"
                    onClick={() => requestCode()}
                    disabled={sendingCode}
                    className="text-xs font-semibold text-[var(--color-cs-brand)] hover:underline disabled:opacity-50"
                  >
                    {sendingCode ? "Sending…" : "Resend"}
                  </button>
                </div>
                <input
                  id="code"
                  name="code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="cs-input tracking-[0.4em]"
                />
              </div>
            )}
            {notice && <p className="text-[13px] font-medium text-[var(--color-cs-success)]">{notice}</p>}
            {accountMissing && (
              <p className="text-[13px] font-medium text-[var(--color-cs-danger)]">
                No account exists for {email.trim()}.{" "}
                <Link href="/priority-access" className="font-semibold text-[var(--color-cs-brand)] underline">
                  Join the Priority Access List
                </Link>
              </p>
            )}
            {error && <p className="text-[13px] font-medium text-[var(--color-cs-danger)]">{error}</p>}
            <button
              type="submit"
              disabled={loading || sendingCode}
              className="cs-btn cs-btn-primary mt-1 w-full"
            >
              {codeSent
                ? loading
                  ? "Verifying…"
                  : "Verify & sign in"
                : sendingCode
                  ? "Sending code…"
                  : "Send me a code"}
            </button>
            {codeSent && (
              <button
                type="button"
                onClick={() => {
                  setCodeSent(false);
                  setCode("");
                  setNotice(null);
                  setError(null);
                }}
                className="text-center text-xs font-semibold text-[var(--color-cs-text-secondary)] hover:text-[var(--color-cs-brand)]"
              >
                Use a different email
              </button>
            )}
          </form>
        </div>

        {/* ---------- Trust badges ---------- */}
        <div className="mt-5 flex justify-center gap-5 text-[11px] text-[var(--color-cs-text-secondary)]">
          <span className="flex items-center gap-1.5">
            <IconLock size={14} className="text-[var(--color-cs-success)]" aria-hidden />
            Encrypted in transit. Bank tokens and Vault secrets encrypted at rest.
          </span>
          <span className="flex items-center gap-1.5">
            <IconShieldCheck size={14} className="text-[var(--color-cs-success)]" aria-hidden />
            Bank credentials never stored
          </span>
        </div>

        <p className="mt-6 text-center text-sm text-[var(--color-cs-text-secondary)]">
          Don&apos;t have an account?{" "}
          <Link href="/priority-access" className="font-semibold text-[var(--color-cs-brand)] hover:underline">
            Join the Priority Access List
          </Link>
        </p>
      </AuthPageShell>
    </>
  );
}
