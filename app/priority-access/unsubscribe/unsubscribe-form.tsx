"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export function UnsubscribeForm() {
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const res = await fetch("/api/priority-access/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; acknowledgment?: string };
      if (!res.ok || !body.acknowledgment) {
        setError(body.error || "This unsubscribe link is not valid.");
        return;
      }
      setDone(body.acknowledgment);
    } catch {
      setError("We could not update that preference. Try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return <p className="dek" role="status">{done}</p>;
  }

  return (
    <form className="lead-form" onSubmit={onSubmit}>
      {!token ? <p className="lead-error">This unsubscribe link is missing its token.</p> : null}
      {error ? <p className="lead-error" role="alert">{error}</p> : null}
      <button className="btn btn-g" type="submit" disabled={pending || !token}>
        {pending ? "Saving…" : "Stop optional marketing"}
      </button>
    </form>
  );
}
