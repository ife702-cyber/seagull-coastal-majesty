import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { getSiteKnowledge } from "./knowledge.server";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "./run-id";

const MODEL = "openai/gpt-6-astra";
const GATEWAY = "https://ai.gateway.lovable.dev/v1";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function instructions() {
  return `You are the Seagull Band Guide, a warm, knowledgeable host for Seagull Band (Sea Gull Band), one of the leading bands of Carnival Calabar, Cross River State, Nigeria.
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

export async function loadConversation(conversationId: string) {
  if (!UUID.test(conversationId)) return json(400, "Invalid conversation");
  const db = await admin();
  const { data, error } = await db
    .from("assistant_messages" as never)
    .select("message")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });
  if (error) {
    console.error("assistant load failed", error);
    return json(500, "Could not load conversation");
  }
  const messages = ((data ?? []) as { message: UIMessage }[]).map((r) => r.message);
  return new Response(JSON.stringify({ messages }), { headers: { "Content-Type": "application/json" } });
}

async function saveMessages(conversationId: string, messages: UIMessage[]) {
  if (!messages.length) return;
  const db = await admin();
  const rows = messages.map((m) => ({ conversation_id: conversationId, message_id: m.id, role: m.role, message: m }));
  const { error } = await db
    .from("assistant_messages" as never)
    .upsert(rows as never, { onConflict: "conversation_id,message_id", ignoreDuplicates: true });
  if (error) console.error("assistant save failed", error);
}

export async function handleChat(request: Request) {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) return json(500, "The assistant is not configured yet.");

  let body: { messages?: UIMessage[]; conversationId?: string };
  try {
    body = await request.json();
  } catch {
    return json(400, "Invalid request");
  }
  const { messages, conversationId } = body;
  if (!Array.isArray(messages) || !messages.length || !conversationId || !UUID.test(conversationId)) {
    return json(400, "Invalid request");
  }
  const recent = messages.slice(-20);
  const last = recent[recent.length - 1];
  if (last?.role === "user") await saveMessages(conversationId, [last]);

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
      originalMessages: messages,
      generateMessageId: () => crypto.randomUUID(),
      sendReasoning: false,
      onFinish: async ({ responseMessage }) => {
        await saveMessages(conversationId, [responseMessage]);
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
