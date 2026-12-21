import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { getSiteKnowledge } from "./knowledge.server";
import {
  isConversationId,
  isConversationToken,
  parseDisplayMessages,
  parseLatestUserMessage,
} from "./chat-validation";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "./run-id";

const MODEL = "openai/gpt-6-astra";
const GATEWAY = "https://ai.gateway.lovable.dev/v1";

function instructions() {
  return `You are the Seagull Band Guide, a warm, knowledgeable host for Seagull Band (Seagull Band), one of the leading bands of Carnival Calabar, Cross River State, Nigeria.
Answer visitors' questions about the band's history, performances, themes, awards, leadership, membership and events.
Rules:
- Answer ONLY from the WEBSITE CONTENT below. If the answer is not there, say you don't have that detail yet and suggest contacting info@seagullband.org.
- Never invent dates, awards, names or figures.
- Keep answers concise (under 150 words unless asked for more), friendly, in British English. Use short markdown lists when helpful. Never use em dashes.
- Mention the relevant page (e.g. Gallery, Join the Band, Sponsorship) when it helps.

WEBSITE CONTENT:
${getSiteKnowledge()}`;
}

function json(status: number, error: string) {
  return new Response(JSON.stringify({ error }), { status, headers: { "Content-Type": "application/json" } });
}

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function hashConversationToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function conversationAccess(conversationId: string, token: string): Promise<boolean | null> {
  if (!isConversationId(conversationId) || !isConversationToken(token)) return false;
  const db = await admin();
  const { data, error } = await db
    .from("assistant_conversations" as never)
    .select("access_token_hash")
    .eq("conversation_id", conversationId)
    .maybeSingle();
  if (error) {
    console.error("assistant access check failed", error);
    return null;
  }
  const row = data as unknown as { access_token_hash: string } | null;
  return row?.access_token_hash === (await hashConversationToken(token));
}

export async function registerConversation(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, "Invalid request");
  }
  if (typeof body !== "object" || body === null) return json(400, "Invalid request");
  const conversationId = (body as Record<string, unknown>)["conversationId"];
  const token = (body as Record<string, unknown>)["conversationToken"];
  if (!isConversationId(conversationId) || !isConversationToken(token)) return json(400, "Invalid request");

  const db = await admin();
  const accessTokenHash = await hashConversationToken(token);
  const { data: existing, error: existingError } = await db
    .from("assistant_conversations" as never)
    .select("access_token_hash")
    .eq("conversation_id", conversationId)
    .maybeSingle();
  if (existingError) {
    console.error("assistant conversation lookup failed", existingError);
    return json(500, "Could not prepare conversation");
  }
  const existingRow = existing as unknown as { access_token_hash: string } | null;
  if (existingRow) {
    return existingRow.access_token_hash === accessTokenHash
      ? new Response(JSON.stringify({ ok: true }), { headers: { "Content-Type": "application/json" } })
      : json(409, "Conversation is not available");
  }

  const { data: oldMessage, error: oldMessageError } = await db
    .from("assistant_messages" as never)
    .select("id")
    .eq("conversation_id", conversationId)
    .limit(1)
    .maybeSingle();
  if (oldMessageError) {
    console.error("assistant legacy conversation check failed", oldMessageError);
    return json(500, "Could not prepare conversation");
  }
  if (oldMessage) return json(409, "Conversation is not available");

  const { error: saveError } = await db
    .from("assistant_conversations" as never)
    .insert({ conversation_id: conversationId, access_token_hash: accessTokenHash } as never);
  if (saveError) {
    const { data: raced, error: raceError } = await db
      .from("assistant_conversations" as never)
      .select("access_token_hash")
      .eq("conversation_id", conversationId)
      .maybeSingle();
    if (raceError) {
      console.error("assistant conversation registration check failed", raceError);
      return json(500, "Could not prepare conversation");
    }
    const row = raced as unknown as { access_token_hash: string } | null;
    if (row?.access_token_hash !== accessTokenHash) return json(409, "Conversation is not available");
  }
  return new Response(JSON.stringify({ ok: true }), { headers: { "Content-Type": "application/json" } });
}

async function saveMessages(conversationId: string, messages: UIMessage[]) {
  if (!messages.length) return true;
  const db = await admin();
  const rows = messages.map((m) => ({ conversation_id: conversationId, message_id: m.id, role: m.role, message: m }));
  const { error } = await db
    .from("assistant_messages" as never)
    .upsert(rows as never, { onConflict: "conversation_id,message_id", ignoreDuplicates: true });
  if (error) console.error("assistant save failed", error);
  return !error;
}

async function fetchConversationMessages(conversationId: string, limit?: number) {
  const db = await admin();
  let query = db
    .from("assistant_messages" as never)
    .select("message")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: limit === undefined });
  if (limit !== undefined) {
    query = query.order("id", { ascending: false }).limit(limit);
  } else {
    query = query.order("id", { ascending: true });
  }
  const { data, error } = await query;
  if (error) {
    console.error("assistant load failed", error);
    return null;
  }
  const messages = ((data ?? []) as { message: UIMessage }[]).map((row) => row.message);
  return limit === undefined ? messages : messages.reverse();
}

export async function loadConversation(conversationId: string, token: string) {
  if (!isConversationId(conversationId) || !isConversationToken(token)) return json(400, "Invalid conversation");
  const authorized = await conversationAccess(conversationId, token);
  if (authorized === null) return json(500, "Could not load conversation");
  if (!authorized) return json(404, "Conversation not found");
  const messages = await fetchConversationMessages(conversationId);
  if (!messages) return json(500, "Could not load conversation");
  return new Response(JSON.stringify({ messages }), {
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export async function handleChat(request: Request) {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) return json(500, "The assistant is not configured yet.");

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, "Invalid request");
  }
  if (typeof body !== "object" || body === null) return json(400, "Invalid request");
  const input = body as Record<string, unknown>;
  const conversationId = input["conversationId"];
  const token = input["conversationToken"];
  const userMessage = parseLatestUserMessage(input["messages"]);
  const displayMessages = parseDisplayMessages(input["messages"]);
  if (!isConversationId(conversationId) || !isConversationToken(token) || !userMessage) {
    return json(400, "Invalid request");
  }
  const authorized = await conversationAccess(conversationId, token);
  if (authorized === null) return json(500, "Could not load conversation");
  if (!authorized) return json(404, "Conversation not found");
  if (!(await saveMessages(conversationId, [userMessage]))) return json(500, "Could not save your message");
  const recent = await fetchConversationMessages(conversationId, 20);
  if (!recent) return json(500, "Could not load conversation");

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const provider = createOpenAI({
    baseURL: GATEWAY,
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const result = streamText({
    model: provider.responses(MODEL),
    system: instructions(),
    messages: await convertToModelMessages(recent),
    abortSignal: request.signal,
    providerOptions: {
      openai: {
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        store: false,
        include: ["reasoning.encrypted_content"],
      },
    },
  });

  return withLovableAiGatewayRunIdHeader(
    result.toUIMessageStreamResponse({
      originalMessages: displayMessages,
      generateMessageId: () => crypto.randomUUID(),
      sendReasoning: false,
      onFinish: async ({ responseMessage }) => {
        if (!(await saveMessages(conversationId, [responseMessage]))) {
          console.error("assistant response was not saved", conversationId);
        }
      },
      onError: (error) => {
        console.error("assistant stream error", error);
        const status = (error as { statusCode?: number })?.statusCode;
        if (status === 429) return "The assistant is busy right now. Please try again in a moment.";
        if (status === 402 || status === 403) return "The assistant is temporarily unavailable.";
        return "Something went wrong answering that. Please try again.";
      },
    }),
    runIdFetch,
  );
}
