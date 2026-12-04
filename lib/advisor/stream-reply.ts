import { ADVISOR_TOOLS } from "@/lib/advisor/actions";
import {
  assistantBlocks,
  consumeSseBuffer,
  createSseState,
  toolUses,
  type AdvisorBlock,
  type SseState,
} from "@/lib/advisor/anthropic-stream";

type ChatMessage = { role: "user" | "assistant"; content: unknown };

export class AdvisorRequestError extends Error {
  status: number;
  details: string;
  constructor(status: number, details: string) {
    super(details);
    this.status = status;
    this.details = details;
  }
}

function errorDetails(status: number, body: string): string {
  try {
    const parsed = JSON.parse(body) as { error?: { message?: string } };
    const message = parsed.error?.message?.trim();
    if (message) return message.slice(0, 400);
  } catch {
    // Non-JSON body.
  }
  return `Upstream status ${status}`;
}

function addUsage(total: SseState["usage"], next: SseState["usage"]) {
  const sum = (a: number | null, b: number | null) => (a == null && b == null ? null : (a ?? 0) + (b ?? 0));
  total.inputTokens = sum(total.inputTokens, next.inputTokens);
  total.outputTokens = sum(total.outputTokens, next.outputTokens);
  total.cacheReadTokens = sum(total.cacheReadTokens, next.cacheReadTokens);
  total.cacheCreateTokens = sum(total.cacheCreateTokens, next.cacheCreateTokens);
}

async function readUpstream(
  body: ReadableStream<Uint8Array>,
  onText: (delta: string) => void,
): Promise<SseState> {
  const state = createSseState();
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const consumed = consumeSseBuffer(state, buffer);
    buffer = consumed.rest;
    if (consumed.text) onText(consumed.text);
  }
  if (buffer.trim()) {
    const consumed = consumeSseBuffer(state, `${buffer}\n`);
    if (consumed.text) onText(consumed.text);
  }
  return state;
}

/**
 * Stream an advisor reply, running at most two rounds of tool calls.
 * The first request is already open so the caller can turn a bad key into
 * an HTTP error before any bytes are sent to the browser.
 */
export async function continueAdvisorStream(options: {
  first: Response;
  headers: Record<string, string>;
  model: string;
  maxTokens: number;
  system: unknown;
  messages: ChatMessage[];
  runTool: (name: string, input: unknown) => Promise<string>;
  onText: (delta: string) => void;
  fetchImpl?: typeof fetch;
}): Promise<{
  reply: string;
  toolsRun: number;
  inputTokens: number | null;
  outputTokens: number | null;
  cacheReadTokens: number | null;
  cacheCreateTokens: number | null;
}> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const usage = createSseState().usage;
  let reply = "";
  let toolsRun = 0;
  let messages = options.messages;
  let upstream: Response | null = options.first;
  let lastToolText = "";

  const onText = (delta: string) => {
    reply += delta;
    options.onText(delta);
  };

  for (let round = 0; round < 3; round += 1) {
    if (!upstream?.ok || !upstream.body) {
      const text = upstream ? await upstream.text().catch(() => "") : "";
      if (round === 0) {
        throw new AdvisorRequestError(upstream?.status ?? 502, errorDetails(upstream?.status ?? 502, text));
      }
      if (lastToolText) onText(`\n\n${lastToolText}`);
      break;
    }

    const state = await readUpstream(upstream.body, onText);
    addUsage(usage, state.usage);
    const blocks = assistantBlocks(state);
    const calls = toolUses(blocks);
    if (calls.length === 0 || round === 2) break;

    const results: { id: string; content: string }[] = [];
    for (const call of calls) {
      const content = await options.runTool(call.name, call.input).catch((error: unknown) => {
        console.error("advisor tool failed", call.name, error);
        return "Not done. Something went wrong while saving that.";
      });
      results.push({ id: call.id, content });
      toolsRun += 1;
    }
    lastToolText = results.map((result) => result.content).join("\n");
    messages = withToolResults(messages, blocks, results);
    upstream = await fetchImpl("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: options.headers,
      body: JSON.stringify({
        model: options.model,
        max_tokens: options.maxTokens,
        stream: true,
        system: options.system,
        messages,
        tools: ADVISOR_TOOLS,
        ...(round === 1 ? { tool_choice: { type: "none" } } : {}),
      }),
    }).catch((error: unknown) => {
      console.error("advisor follow-up fetch failed", error);
      return null;
    });
    if (!upstream) {
      onText(`\n\n${lastToolText}`);
      break;
    }
  }

  return { reply, toolsRun, ...usage };
}

export function withToolResults(
  messages: ChatMessage[],
  blocks: AdvisorBlock[],
  results: { id: string; content: string }[],
): ChatMessage[] {
  return [
    ...messages,
    { role: "assistant", content: blocks },
    {
      role: "user",
      content: results.map((result) => ({
        type: "tool_result",
        tool_use_id: result.id,
        content: result.content,
      })),
    },
  ];
}

export function advisorRequestBody(input: {
  model: string;
  maxTokens: number;
  system: unknown;
  messages: ChatMessage[];
}) {
  return {
    model: input.model,
    max_tokens: input.maxTokens,
    stream: true,
    system: input.system,
    messages: input.messages,
    tools: ADVISOR_TOOLS,
  };
}
