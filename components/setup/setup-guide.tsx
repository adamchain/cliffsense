"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { IconCheck, IconChevronUp } from "@tabler/icons-react";
import type { SetupGuideItem } from "@/lib/setup/guide";

const STORAGE_KEY = "mbpa-setup-guide";

export function SetupGuide({
  presentation,
}: {
  /** "screen" covers the waiting page. "dock" sits on top of the app and can shrink to a bar. */
  presentation: "screen" | "dock";
}) {
  const { update } = useSession();
  const [items, setItems] = useState<SetupGuideItem[] | null>(null);
  const [open, setOpen] = useState(true);
  const startedPending = useRef<boolean | null>(null);
  const toldApproved = useRef(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/setup-guide", { cache: "no-store" });
    if (!res.ok) return;
    const body = (await res.json()) as { items?: SetupGuideItem[] };
    if (body.items) setItems(body.items);
  }, []);

  useEffect(() => {
    try {
      setOpen(localStorage.getItem(STORAGE_KEY) !== "min");
    } catch {
      /* ignore */
    }
    void load();
    const timer = window.setInterval(() => void load(), 8000);
    const onFocus = () => void load();
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [load]);

  useEffect(() => {
    if (!items || toldApproved.current) return;
    const approved = Boolean(items.find((item) => item.id === "approval")?.done);
    if (startedPending.current === null) startedPending.current = !approved;
    if (!startedPending.current || !approved) return;
    toldApproved.current = true;
    void (async () => {
      const next = await update({ action: "refreshApplication" });
      const status = (next?.user as { applicationStatus?: string } | undefined)?.applicationStatus;
      if (status === "approved") window.location.assign("/");
    })();
  }, [items, update]);

  function setMinimized(minimized: boolean) {
    setOpen(!minimized);
    try {
      localStorage.setItem(STORAGE_KEY, minimized ? "min" : "open");
    } catch {
      /* ignore */
    }
  }

  if (!items) return null;
  const required = items.filter((item) => item.required);
  const remaining = required.filter((item) => !item.done).length;
  const doneCount = required.length - remaining;

  const list = (
    <ol className="space-y-2">
      {items.map((item) => (
        <li
          key={item.id}
          className={`flex gap-3 rounded-lg border px-3 py-3 ${
            item.done
              ? "border-[#c9e4b4] bg-[#f3faea]"
              : "border-[var(--color-cs-border)] bg-white"
          }`}
        >
          <span
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              item.done ? "bg-[#2f6d1a] text-white" : "border border-[var(--color-cs-border)] bg-white"
            }`}
            aria-hidden
          >
            {item.done ? <IconCheck size={14} stroke={2.5} /> : null}
          </span>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-[var(--color-cs-text)]">
              {item.title}
              {!item.required ? <span className="ml-2 text-[11px] font-medium text-[var(--color-cs-text-muted)]">Optional</span> : null}
            </p>
            <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--color-cs-text-secondary)]">{item.detail}</p>
            {!item.done && item.href ? (
              <Link
                href={item.href}
                onClick={() => setMinimized(true)}
                className="mt-1 inline-block text-[13px] font-semibold text-[var(--color-cs-brand)] hover:underline"
              >
                Add this
              </Link>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );

  if (!open && remaining === 0) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 right-4 z-[70] rounded-full bg-[var(--color-cs-navy)] px-4 py-3 text-[13px] font-semibold text-white shadow-lg"
      >
        Setup complete
      </button>
    );
  }

  if (!open) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-[var(--color-cs-navy)] bg-[var(--color-cs-navy)] px-4 py-3 text-white shadow-[0_-8px_30px_rgba(0,0,0,0.25)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <p className="text-[14px] font-semibold">
            Setup list · {doneCount} of {required.length} done
            {remaining > 0 ? ` · ${remaining} still needed` : ""}
          </p>
          <button
            type="button"
            onClick={() => setMinimized(false)}
            className="rounded bg-white px-3 py-1.5 text-[13px] font-semibold text-[var(--color-cs-navy)]"
          >
            Open the list
          </button>
        </div>
      </div>
    );
  }

  const panel = (
    <div className="mx-auto flex h-full w-full max-w-xl flex-col px-5 py-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--color-cs-accent-orange)]">
            What you still need
          </p>
          <h2 className="mt-1 text-[26px] font-bold leading-tight tracking-tight text-[var(--color-cs-text)]">
            {remaining === 0 ? "The required setup is in." : `${remaining} thing${remaining === 1 ? "" : "s"} still needed`}
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-cs-text-secondary)]">
            {items.find((item) => item.id === "approval")?.done
              ? "Items check off on their own when they are saved."
              : "Items check off on their own when they are saved. The app stays closed until an admin approves the agreement."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMinimized(true)}
          className="inline-flex shrink-0 items-center gap-1 rounded border border-[var(--color-cs-border)] bg-white px-3 py-1.5 text-[13px] font-semibold text-[var(--color-cs-text)]"
        >
          Minimize
          <IconChevronUp size={16} aria-hidden />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pb-8">{list}</div>
    </div>
  );

  if (presentation === "dock") {
    return (
      <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[rgba(10,22,40,0.55)] p-3 sm:items-center">
        <div className="max-h-[92vh] w-full max-w-xl overflow-hidden rounded-xl bg-[var(--color-cs-surface)] shadow-2xl">
          {panel}
        </div>
      </div>
    );
  }

  return <div className="fixed inset-0 z-[70] overflow-hidden bg-[var(--color-cs-surface)]">{panel}</div>;
}
