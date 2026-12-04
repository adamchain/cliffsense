import { describe, expect, it } from "vitest";
import {
  mayRunAdvisorAction,
  normalizeEmailAddress,
  normalizeTransactionDate,
  normalizeUserCategory,
  parseAmountToCents,
  parseReminderWhen,
  pickTransaction,
  type TxCandidate,
} from "./actions";
import { applySseEvent, assistantBlocks, consumeSseBuffer, createSseState } from "./anthropic-stream";
import { withToolResults } from "./stream-reply";

const rows: TxCandidate[] = [
  {
    id: "aaa111aaa111aaa111aaa111",
    date: "2026-12-02",
    name: "PAYROLL ACME",
    merchantName: "Acme Payroll",
    amountCents: -120000,
    userCategory: "unclear",
  },
  {
    id: "bbb222bbb222bbb222bbb222",
    date: "2026-12-01",
    name: "PAYROLL ACME",
    merchantName: "Acme Payroll",
    amountCents: -40000,
    userCategory: "earned_income",
  },
  {
    id: "ccc333ccc333ccc333ccc333",
    date: "2026-11-28",
    name: "SSA TREAS 310",
    merchantName: "",
    amountCents: -94300,
    userCategory: "unclear",
  },
];

describe("advisor actions", () => {
  it("lets a direct request through and holds an offer until the user agrees", () => {
    expect(mayRunAdvisorAction("recategorize_transaction", "Categorize the payroll deposit as earned income")).toBe(true);
    expect(mayRunAdvisorAction("recategorize_transaction", "Am I close to the SSI limit?")).toBe(false);
    expect(mayRunAdvisorAction("schedule_email_reminder", "Want me to email you a reminder in a week?")).toBe(false);
    expect(mayRunAdvisorAction("schedule_email_reminder", "Yes")).toBe(true);
    expect(mayRunAdvisorAction("schedule_email_reminder", "Email me a reminder in a week to check my wages")).toBe(true);
    expect(mayRunAdvisorAction("send_email", "email frank@bene-watch.com asking him who's driving to the game")).toBe(true);
    expect(mayRunAdvisorAction("send_email", "Email me a reminder in a week to check my wages")).toBe(false);
    expect(normalizeEmailAddress(" Frank@Bene-Watch.com ")).toBe("frank@bene-watch.com");
    expect(normalizeEmailAddress("not an email")).toBe(null);
  });

  it("accepts plain category names", () => {
    expect(normalizeUserCategory("Earned income")).toBe("earned_income");
    expect(normalizeUserCategory("uncategorized")).toBe("unclear");
    expect(normalizeUserCategory("rent")).toBe(null);
  });

  it("parses dollar amounts to cents", () => {
    expect(parseAmountToCents("$1,200")).toBe(120000);
    expect(parseAmountToCents("45.2")).toBe(4520);
    expect(parseAmountToCents("12.345")).toBe(null);
  });

  it("picks one transaction and refuses a guess when several match", () => {
    expect(pickTransaction(rows, { query: "SSA TREAS", amount: "943" }).status).toBe("chosen");
    const many = pickTransaction(rows, { query: "payroll" });
    expect(many.status).toBe("many");
    expect(pickTransaction(rows, { transactionId: "ccc333ccc333ccc333ccc333" })).toMatchObject({
      status: "chosen",
      row: { name: "SSA TREAS 310" },
    });
  });

  it("turns 'in a week' into a one-off morning reminder", () => {
    const due = parseReminderWhen("in a week", new Date("2026-12-04T17:00:00.000Z"));
    expect(due?.day).toBe("2026-12-11");
    expect(due?.dueAt.toISOString()).toBe("2026-12-11T14:00:00.000Z");
    expect(parseReminderWhen("yesterday", new Date("2026-12-04T17:00:00.000Z"))).toBe(null);
  });

  it("keeps later today on today and Nov 4 on November 4", () => {
    const now = new Date("2026-12-04T17:00:00.000Z");
    expect(normalizeTransactionDate("Nov 4", now)).toBe("2026-11-04");
    expect(parseReminderWhen("later today", now)?.day).toBe("2026-12-04");
    expect(parseReminderWhen("later today", now)?.dueAt.toISOString()).toBe("2026-12-04T22:00:00.000Z");
    const nov4 = pickTransaction(rows, { query: "SSA", date: "Nov 4", now });
    expect(nov4.status).toBe("none");
    expect(pickTransaction(rows, { query: "SSA TREAS", date: "Nov 28", now }).status).toBe("chosen");
  });
});

describe("advisor tool stream", () => {
  it("assembles a tool call without showing the tool json as chat text", () => {
    const sse = [
      'data: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}',
      'data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"I can do that."}}',
      'data: {"type":"content_block_start","index":1,"content_block":{"type":"tool_use","id":"toolu_1","name":"schedule_email_reminder"}}',
      'data: {"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"{\\"title\\":\\"Check wages\\","}}',
      'data: {"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"\\"when\\":\\"in a week\\"}"}}',
      "",
    ].join("\n");
    const state = createSseState();
    const consumed = consumeSseBuffer(state, `${sse}\n`);
    expect(consumed.text).toBe("I can do that.");
    expect(assistantBlocks(state)).toEqual([
      { type: "text", text: "I can do that." },
      {
        type: "tool_use",
        id: "toolu_1",
        name: "schedule_email_reminder",
        input: { title: "Check wages", when: "in a week" },
      },
    ]);
  });

  it("appends tool results as the next user turn", () => {
    const messages = withToolResults(
      [{ role: "user", content: "Yes" }],
      [{ type: "tool_use", id: "toolu_1", name: "schedule_email_reminder", input: { when: "in a week" } }],
      [{ id: "toolu_1", content: "Scheduled." }],
    );
    expect(messages).toHaveLength(3);
    expect(messages[2].role).toBe("user");
  });

  it("ignores usage events for the visible reply", () => {
    const state = createSseState();
    expect(applySseEvent(state, { type: "message_delta", usage: { output_tokens: 12 } })).toBe("");
    expect(state.usage.outputTokens).toBe(12);
  });
});
