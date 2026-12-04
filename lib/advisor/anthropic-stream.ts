export type AdvisorBlock =
  | { type: "text"; text: string }
  | { type: "tool_use"; id: string; name: string; input: unknown };

type OpenBlock =
  | { type: "text"; text: string }
  | { type: "tool_use"; id: string; name: string; json: string };

export type SseState = {
  blocks: Array<OpenBlock | null>;
  usage: {
    inputTokens: number | null;
    outputTokens: number | null;
    cacheReadTokens: number | null;
    cacheCreateTokens: number | null;
  };
};

export function createSseState(): SseState {
  return {
    blocks: [],
    usage: {
      inputTokens: null,
      outputTokens: null,
      cacheReadTokens: null,
      cacheCreateTokens: null,
    },
  };
}

/** Apply one parsed Anthropic SSE payload. Returns any new assistant text. */
export function applySseEvent(state: SseState, evt: {
  type?: string;
  index?: number;
  content_block?: { type?: string; text?: string; id?: string; name?: string };
  delta?: { type?: string; text?: string; partial_json?: string };
  message?: { usage?: Record<string, number> };
  usage?: Record<string, number>;
}): string {
  if (evt.type === "message_start") {
    const u = evt.message?.usage ?? {};
    state.usage.inputTokens = u.input_tokens ?? state.usage.inputTokens;
    state.usage.cacheReadTokens = u.cache_read_input_tokens ?? state.usage.cacheReadTokens;
    state.usage.cacheCreateTokens = u.cache_creation_input_tokens ?? state.usage.cacheCreateTokens;
    return "";
  }
  if (evt.type === "message_delta") {
    state.usage.outputTokens = evt.usage?.output_tokens ?? state.usage.outputTokens;
    return "";
  }
  if (evt.type === "content_block_start" && evt.content_block && evt.index != null) {
    const block = evt.content_block;
    if (block.type === "tool_use" && block.id && block.name) {
      state.blocks[evt.index] = { type: "tool_use", id: block.id, name: block.name, json: "" };
      return "";
    }
    if (block.type === "text") {
      state.blocks[evt.index] = { type: "text", text: "" };
      return "";
    }
    return "";
  }
  if (evt.type === "content_block_delta" && evt.index != null && evt.delta) {
    const block = state.blocks[evt.index];
    if (!block) return "";
    if (block.type === "text" && evt.delta.type === "text_delta") {
      const text = evt.delta.text ?? "";
      block.text += text;
      return text;
    }
    if (block.type === "tool_use" && evt.delta.type === "input_json_delta") {
      block.json += evt.delta.partial_json ?? "";
    }
  }
  return "";
}

export function assistantBlocks(state: SseState): AdvisorBlock[] {
  const out: AdvisorBlock[] = [];
  for (const block of state.blocks) {
    if (!block) continue;
    if (block.type === "text") {
      if (block.text) out.push({ type: "text", text: block.text });
      continue;
    }
    let input: unknown = {};
    if (block.json.trim()) {
      try {
        input = JSON.parse(block.json) as unknown;
      } catch {
        input = {};
      }
    }
    out.push({ type: "tool_use", id: block.id, name: block.name, input });
  }
  return out;
}

/** Read complete SSE lines from a buffer. `rest` is the unfinished tail. */
export function consumeSseBuffer(state: SseState, buffer: string): { rest: string; text: string } {
  let rest = buffer;
  let text = "";
  let nl: number;
  while ((nl = rest.indexOf("\n")) !== -1) {
    const line = rest.slice(0, nl).trim();
    rest = rest.slice(nl + 1);
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;
    try {
      text += applySseEvent(state, JSON.parse(payload) as Parameters<typeof applySseEvent>[1]);
    } catch {
      // keepalive or a non-JSON line
    }
  }
  return { rest, text };
}

export function toolUses(blocks: AdvisorBlock[]): Array<{ id: string; name: string; input: unknown }> {
  return blocks.filter((block): block is Extract<AdvisorBlock, { type: "tool_use" }> => block.type === "tool_use");
}
