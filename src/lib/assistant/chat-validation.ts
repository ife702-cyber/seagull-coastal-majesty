import type { UIMessage } from "ai";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TOKEN = /^[0-9a-f]{64}$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isConversationId(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}

export function isConversationToken(value: unknown): value is string {
  return typeof value === "string" && TOKEN.test(value);
}

function parseTextMessage(value: unknown, role: "user" | "assistant"): UIMessage | null {
  if (!isRecord(value) || value["role"] !== role) return null;
  const id = value["id"];
  const parts = value["parts"];
  if (typeof id !== "string" || id.length === 0 || id.length > 128 || !Array.isArray(parts) || parts.length === 0) {
    return null;
  }

  const safeParts: { type: "text"; text: string }[] = [];
  for (const part of parts) {
    if (!isRecord(part) || part["type"] !== "text" || typeof part["text"] !== "string") return null;
    safeParts.push({ type: "text", text: part["text"] });
  }
  if (!safeParts.some((part) => part.text.trim().length > 0)) return null;
  return { id, role, parts: safeParts };
}

/** Accept only a plain-text user turn; all message roles sent to the model come from stored history. */
export function parseLatestUserMessage(messages: unknown): UIMessage | null {
  if (!Array.isArray(messages) || messages.length === 0) return null;
  return parseTextMessage(messages[messages.length - 1], "user");
}

/** Preserve the visible client transcript without trusting it as model context. */
export function parseDisplayMessages(messages: unknown): UIMessage[] {
  if (!Array.isArray(messages)) return [];
  return messages.flatMap((message: unknown) => {
    if (!isRecord(message)) return [];
    const role = message["role"];
    if (role !== "user" && role !== "assistant") return [];
    const parsed = parseTextMessage(message, role);
    return parsed ? [parsed] : [];
  });
}