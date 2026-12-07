"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { IconFile, IconFolder, IconPaperclip, IconX } from "@tabler/icons-react";
import { AskComposer } from "@/components/layout/ask-composer";
import { CHAT_FILE_MAX_COUNT, chatFileMediaType, chatFileRejectReason } from "@/lib/advisor/chat-files";
import { PRODUCT_DISCLAIMERS } from "@/lib/legal/disclaimers";

export type ChatAttachment = {
  id: string;
  filename: string;
  mediaType: string;
  vaultDocumentId?: string | null;
  /** Local file kept until send, so a drop can be previewed before it is stored. */
  file?: File;
};

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
  attachments?: ChatAttachment[];
};

type VaultRow = {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
};

const SUGGESTIONS = [
  "How is my income being categorized this month — earned vs unearned?",
  "Am I close to any of my benefit limits right now?",
  "Email me a reminder in a week to check my wages",
  "Which exclusions apply to my wages for SSI this month?",
];

function genId() {
  return Math.random().toString(36).slice(2, 10);
}

function FormattedMessage({ content }: { content: string }) {
  return (
    <div className="cs-prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}

function readerSrc(file: ChatAttachment): string | null {
  if (file.file) return URL.createObjectURL(file.file);
  if (file.vaultDocumentId) return `/api/vault/${file.vaultDocumentId}?inline=1`;
  return null;
}

export function AdvisorChat({
  initialQuestion,
  conversationId = null,
  initialMessages = [],
  beneficiaryId = null,
  onConversationChange,
}: {
  initialQuestion?: string;
  conversationId?: string | null;
  initialMessages?: Message[];
  beneficiaryId?: string | null;
  onConversationChange?: (id: string, title: string) => void;
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState<ChatAttachment[]>([]);
  const [sending, setSending] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultRows, setVaultRows] = useState<VaultRow[] | null>(null);
  const [reader, setReader] = useState<{ title: string; src: string; pdf: boolean } | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const startedRef = useRef(false);
  const convIdRef = useRef<string | null>(conversationId);
  const readerBlob = useRef<string | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, sending]);

  useEffect(() => {
    return () => {
      if (readerBlob.current) URL.revokeObjectURL(readerBlob.current);
    };
  }, []);

  useEffect(() => {
    const q = initialQuestion?.trim();
    if (q && !startedRef.current) {
      startedRef.current = true;
      void send(q, []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion]);

  function closeReader() {
    if (readerBlob.current) {
      URL.revokeObjectURL(readerBlob.current);
      readerBlob.current = null;
    }
    setReader(null);
  }

  function openReader(file: ChatAttachment) {
    closeReader();
    const src = readerSrc(file);
    if (!src) return;
    if (src.startsWith("blob:")) readerBlob.current = src;
    const pdf = file.mediaType === "application/pdf" || file.filename.toLowerCase().endsWith(".pdf");
    setReader({ title: file.filename, src, pdf });
  }

  function addFiles(list: FileList | File[]) {
    const incoming = Array.from(list);
    const next: ChatAttachment[] = [];
    let problem: string | null = null;
    for (const file of incoming) {
      const reason = chatFileRejectReason(file.name, file.type, file.size);
      if (reason) {
        problem = reason;
        continue;
      }
      const mediaType = chatFileMediaType(file.name, file.type);
      if (!mediaType) continue;
      next.push({ id: genId(), filename: file.name, mediaType, file });
    }
    setPending((cur) => {
      const room = CHAT_FILE_MAX_COUNT - cur.length;
      if (room <= 0) {
        problem = `You can attach up to ${CHAT_FILE_MAX_COUNT} files.`;
        return cur;
      }
      if (next.length > room) problem = `You can attach up to ${CHAT_FILE_MAX_COUNT} files.`;
      return [...cur, ...next.slice(0, room)];
    });
    if (problem) setError(problem);
    else setError(null);
  }

  function addVaultFile(row: VaultRow) {
    const mediaType = chatFileMediaType(row.filename, row.mimeType);
    const reason = chatFileRejectReason(row.filename, row.mimeType, row.sizeBytes);
    if (!mediaType || reason) {
      setError(reason ?? "Use a PDF or an image.");
      return;
    }
    setPending((cur) => {
      if (cur.some((file) => file.vaultDocumentId === row.id)) return cur;
      if (cur.length >= CHAT_FILE_MAX_COUNT) {
        setError(`You can attach up to ${CHAT_FILE_MAX_COUNT} files.`);
        return cur;
      }
      return [
        ...cur,
        { id: row.id, filename: row.filename, mediaType, vaultDocumentId: row.id },
      ];
    });
    setVaultOpen(false);
  }

  async function openVault() {
    if (!beneficiaryId) {
      setError("Open a household first, then choose a Vault file.");
      return;
    }
    setVaultOpen(true);
    setVaultRows(null);
    const res = await fetch(`/api/vault?beneficiaryId=${encodeURIComponent(beneficiaryId)}`).catch(() => null);
    if (!res?.ok) {
      setVaultRows([]);
      return;
    }
    const body = (await res.json()) as { documents?: VaultRow[] };
    const docs = (body.documents ?? []).filter((row) => chatFileMediaType(row.filename, row.mimeType));
    setVaultRows(docs);
  }

  async function storeDropped(file: ChatAttachment): Promise<ChatAttachment> {
    if (file.vaultDocumentId || !file.file || !beneficiaryId) return file;
    const fd = new FormData();
    fd.append("beneficiaryId", beneficiaryId);
    fd.append("category", "notices");
    fd.append("file", file.file);
    const res = await fetch("/api/vault/upload", { method: "POST", body: fd }).catch(() => null);
    if (!res?.ok) return file;
    const body = (await res.json()) as { document?: { id?: string } };
    const id = body.document?.id;
    if (!id) return file;
    return { ...file, vaultDocumentId: id };
  }

  async function send(text: string, files: ChatAttachment[]) {
    const trimmed = text.trim();
    if ((!trimmed && files.length === 0) || sending) return;
    setError(null);
    setSending(true);
    const stored: ChatAttachment[] = [];
    for (const file of files) {
      stored.push(await storeDropped(file));
    }
    const content = trimmed || "Review the attached files. Quote dates and requested items that are printed. Say what is unclear.";
    const userMsg: Message = {
      id: genId(),
      role: "user",
      content,
      createdAt: Date.now(),
      attachments: stored,
    };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setPending([]);

    const attachments = [];
    for (const file of stored) {
      if (file.vaultDocumentId) {
        attachments.push({
          filename: file.filename,
          mediaType: file.mediaType,
          vaultDocumentId: file.vaultDocumentId,
        });
        continue;
      }
      if (!file.file) continue;
      const dataBase64 = await file.file.arrayBuffer().then((buf) => {
        const bytes = new Uint8Array(buf);
        let binary = "";
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
          binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
        }
        return btoa(binary);
      });
      attachments.push({ filename: file.filename, mediaType: file.mediaType, dataBase64 });
    }

    const res = await fetch("/api/advisor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: history.map((m) => ({ role: m.role, content: m.content })),
        attachments,
      }),
    }).catch(() => null);

    if (!res) {
      setSending(false);
      setError("Network error");
      return;
    }

    if (!res.ok || !res.body) {
      const data = (await res.json().catch(() => ({}))) as { error?: string; details?: string };
      setSending(false);
      if (res.status === 404 || res.status === 503) {
        setMessages((m) => [
          ...m,
          {
            id: genId(),
            role: "assistant",
            content:
              data.details ??
              "The advisor isn't configured yet — set ANTHROPIC_API_KEY in the environment to enable it.",
            createdAt: Date.now(),
          },
        ]);
        return;
      }
      setError([data.error, data.details].filter(Boolean).join(" — ") || "Advisor failed to respond");
      return;
    }

    const assistantId = genId();
    setMessages((m) => [...m, { id: assistantId, role: "assistant", content: "", createdAt: Date.now() }]);
    setStreamingId(assistantId);

    const readerStream = res.body.getReader();
    const decoder = new TextDecoder();
    let acc = "";
    try {
      for (;;) {
        const { done, value } = await readerStream.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => m.map((x) => (x.id === assistantId ? { ...x, content: acc } : x)));
      }
    } catch {
      setError("The response was interrupted.");
    }

    if (!acc.trim()) {
      setMessages((m) => m.map((x) => (x.id === assistantId ? { ...x, content: "(empty response)" } : x)));
    } else {
      try {
        const r = await fetch("/api/advisor/conversations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            conversationId: convIdRef.current,
            beneficiaryId,
            userMessage: content,
            assistantMessage: acc,
            attachments: stored
              .filter((file) => file.vaultDocumentId)
              .map((file) => ({
                filename: file.filename,
                mediaType: file.mediaType,
                vaultDocumentId: file.vaultDocumentId,
              })),
          }),
        });
        if (r.ok) {
          const d = (await r.json()) as { id: string; title: string };
          convIdRef.current = d.id;
          onConversationChange?.(d.id, d.title);
        }
      } catch {
        // Saving history is best-effort; the chat itself already succeeded.
      }
    }
    setStreamingId(null);
    setSending(false);
  }

  const attachButtons = (
    <>
      <input
        ref={fileRef}
        type="file"
        accept="application/pdf,image/jpeg,image/png,image/gif,image/webp,.pdf"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        disabled={sending}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-cs-text-secondary)] hover:bg-[var(--color-cs-nav-hover)] hover:text-[var(--color-cs-text)] disabled:opacity-50"
        aria-label="Attach a file"
      >
        <IconPaperclip size={18} stroke={1.8} aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => void openVault()}
        disabled={sending}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-cs-text-secondary)] hover:bg-[var(--color-cs-nav-hover)] hover:text-[var(--color-cs-text)] disabled:opacity-50"
        aria-label="Attach a file from the Vault"
      >
        <IconFolder size={18} stroke={1.8} aria-hidden />
      </button>
    </>
  );

  return (
    <section
      className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden"
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node)) return;
        setDragOver(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
      }}
    >
      <p className="mb-2 text-[12.5px] leading-snug text-[var(--color-cs-text-secondary)]">
        {PRODUCT_DISCLAIMERS.advisor}
      </p>
      <div ref={scrollRef} className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto rounded-[18px] bg-[var(--color-cs-card)] px-4 py-4 text-[15px] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        {messages.length === 0 && (
          <div>
            <div className="mb-3 max-w-[80%] self-start rounded-[20px] rounded-bl-md bg-[#e9e9eb] px-3.5 py-2.5 text-[15px] leading-snug text-black">
              Hi — I&apos;m your benefits advisor. Ask me anything, or drop a PDF or image from the Vault.
              I can recategorize a transaction, email you a one-off reminder, or email someone else for you.
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s, [])}
                  className="rounded-[18px] bg-[var(--color-cs-brand-soft)] px-3.5 py-2 text-left text-[13.5px] font-medium text-[var(--color-cs-brand)]"
                >
                  {s.length > 42 ? `${s.slice(0, 40)}…` : s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <article
            key={m.id}
            className={`flex max-w-[80%] flex-col ${m.role === "user" ? "ml-auto items-end" : "items-start"}`}
          >
            {m.attachments && m.attachments.length > 0 ? (
              <div className={`mb-1 flex flex-wrap gap-1 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.attachments.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => openReader(file)}
                    className="inline-flex max-w-[220px] items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-[var(--color-cs-text)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  >
                    <IconFile size={14} aria-hidden />
                    <span className="truncate">{file.filename}</span>
                  </button>
                ))}
              </div>
            ) : null}
            <div
              className={`rounded-[20px] px-3.5 py-2.5 leading-snug ${
                m.role === "user"
                  ? "rounded-br-md bg-[var(--color-cs-brand)] text-white"
                  : "rounded-bl-md bg-[#e9e9eb] text-black"
              }`}
            >
              {m.role === "assistant" ? (
                <>
                  <FormattedMessage content={m.content} />
                  {streamingId === m.id && (
                    <span
                      className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-[var(--color-cs-brand)] align-middle"
                      aria-hidden
                    />
                  )}
                </>
              ) : (
                <span className="whitespace-pre-wrap">{m.content}</span>
              )}
            </div>
          </article>
        ))}
        {sending && !streamingId && (
          <div className="flex max-w-[80%] items-start">
            <div className="flex items-center gap-1 rounded-[20px] rounded-bl-md bg-[#e9e9eb] px-3.5 py-2.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-cs-text-muted)] [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-cs-text-muted)] [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-cs-text-muted)]" />
            </div>
          </div>
        )}
        {error && <p className="text-[12px] text-[var(--color-cs-danger)]">{error}</p>}
      </div>
      <div className="shrink-0 bg-[rgba(248,248,250,0.92)] px-3.5 pb-2 pt-2.5 backdrop-blur">
        {pending.length > 0 ? (
          <div className="mx-auto mb-2 flex max-w-xl flex-wrap gap-1.5">
            {pending.map((file) => (
              <span
                key={file.id}
                className="inline-flex max-w-full items-center gap-1 rounded-full border border-[var(--color-cs-border)] bg-white py-1 pl-2.5 pr-1 text-[12px]"
              >
                <button type="button" onClick={() => openReader(file)} className="inline-flex min-w-0 items-center gap-1">
                  <IconFile size={14} aria-hidden />
                  <span className="truncate">{file.filename}</span>
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${file.filename}`}
                  onClick={() => setPending((cur) => cur.filter((row) => row.id !== file.id))}
                  className="rounded-full p-0.5 text-[var(--color-cs-text-muted)] hover:text-[var(--color-cs-text)]"
                >
                  <IconX size={14} aria-hidden />
                </button>
              </span>
            ))}
          </div>
        ) : null}
        <div className="flex justify-center">
          <AskComposer
            value={input}
            onChange={setInput}
            onSubmit={() => void send(input, pending)}
            disabled={sending}
            canSubmit={Boolean(input.trim() || pending.length)}
            placeholder="Ask, or drop a PDF"
            leading={attachButtons}
          />
        </div>
        <p className="mt-1.5 text-center text-[11px] leading-snug text-[var(--color-cs-text-muted)]">
          Drop a PDF or image here, or choose one from the Vault. Advisor is AI and can make mistakes.
        </p>
      </div>

      {dragOver ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-[18px] border-2 border-dashed border-[var(--color-cs-brand)] bg-[var(--color-cs-brand-soft)]/80 text-[14px] font-semibold text-[var(--color-cs-brand)]">
          Drop a PDF or image to attach it
        </div>
      ) : null}

      {reader ? (
        <div className="absolute inset-0 z-20 flex flex-col bg-white">
          <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-[var(--color-cs-border)] px-3">
            <p className="min-w-0 truncate text-[14px] font-semibold">{reader.title}</p>
            <button
              type="button"
              onClick={closeReader}
              className="inline-flex h-8 items-center rounded-full px-3 text-[13px] font-semibold text-[var(--color-cs-text)] hover:bg-[var(--color-cs-nav-hover)]"
            >
              Close
            </button>
          </div>
          {reader.pdf ? (
            <iframe title={reader.title} src={reader.src} className="min-h-0 w-full flex-1" />
          ) : (
            <div className="min-h-0 flex-1 overflow-auto p-3">
              {/* Local or Vault image the user chose to preview. */}
              <img src={reader.src} alt={reader.title} className="mx-auto max-h-full max-w-full" />
            </div>
          )}
        </div>
      ) : null}

      {vaultOpen ? (
        <div className="absolute inset-0 z-20 flex flex-col bg-white">
          <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-[var(--color-cs-border)] px-3">
            <p className="text-[14px] font-semibold">Vault files</p>
            <button
              type="button"
              onClick={() => setVaultOpen(false)}
              className="inline-flex h-8 items-center rounded-full px-3 text-[13px] font-semibold hover:bg-[var(--color-cs-nav-hover)]"
            >
              Close
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            {vaultRows === null ? (
              <p className="text-[13px] text-[var(--color-cs-text-secondary)]">Loading…</p>
            ) : vaultRows.length === 0 ? (
              <p className="text-[13px] text-[var(--color-cs-text-secondary)]">
                No PDFs or images in the Vault yet. Drop a file into the chat instead.
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {vaultRows.map((row) => (
                  <li key={row.id}>
                    <button
                      type="button"
                      onClick={() => addVaultFile(row)}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[13px] hover:bg-[var(--color-cs-nav-hover)]"
                    >
                      <IconFile size={16} aria-hidden />
                      <span className="min-w-0 flex-1 truncate">{row.filename}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
