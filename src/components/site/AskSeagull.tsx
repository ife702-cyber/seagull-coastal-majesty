import { useEffect, useMemo, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { MessageCircleQuestion, RotateCcw, X } from "lucide-react";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { SeagullMark } from "@/components/site/Logo";

const KEY = "seagull-assistant-conversation";
const TOKEN_KEY = "seagull-assistant-access-token";
const SUGGESTIONS = [
  "When was Seagull Band founded?",
  "Who leads Seagull Band?",
  "Tell me about the BIPORAL performance",
  "What were your recent carnival themes?",
];

function newId() {
  return crypto.randomUUID();
}

function newToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function prepareConversation(id: string, token: string) {
  const registered = await fetch("/api/assistant/conversation", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId: id, conversationToken: token }),
  });
  if (registered.status === 409) return null;
  if (!registered.ok) throw new Error("Could not prepare the conversation.");
  const response = await fetch(`/api/assistant?id=${encodeURIComponent(id)}`, {
    headers: { "X-Seagull-Conversation-Token": token },
  });
  if (!response.ok) throw new Error("Could not load the conversation.");
  const data = (await response.json()) as { messages?: UIMessage[] };
  return data.messages ?? [];
}

export function AskSeagull() {
  const [open, setOpen] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversationToken, setConversationToken] = useState<string | null>(null);
  const [initial, setInitial] = useState<UIMessage[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // On short screens the homepage buttons reach the bottom edge, so the
  // assistant tab stays out of their way until the visitor scrolls past them.
  const [outOfTheWay, setOutOfTheWay] = useState(false);

  useEffect(() => {
    const check = () => setOutOfTheWay(window.innerHeight < 700 && window.scrollY < 90);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (!open || conversationId) return;
    let cancelled = false;
    setLoadError(null);
    void (async () => {
      let id = localStorage.getItem(KEY) ?? newId();
      let token = localStorage.getItem(TOKEN_KEY) ?? newToken();
      let messages = await prepareConversation(id, token);
      if (messages === null) {
        id = newId();
        token = newToken();
        messages = await prepareConversation(id, token);
      }
      if (messages === null) throw new Error("Could not create a private conversation.");
      localStorage.setItem(KEY, id);
      localStorage.setItem(TOKEN_KEY, token);
      if (!cancelled) {
        setInitial(messages);
        setConversationId(id);
        setConversationToken(token);
      }
    })().catch((error: unknown) => {
      if (!cancelled) setLoadError(error instanceof Error ? error.message : "Could not load the conversation.");
    });
    return () => {
      cancelled = true;
    };
  }, [open, conversationId]);

  const reset = async () => {
    setLoadError(null);
    const id = newId();
    const token = newToken();
    try {
      const messages = await prepareConversation(id, token);
      if (messages === null) throw new Error("Could not create a private conversation.");
      localStorage.setItem(KEY, id);
      localStorage.setItem(TOKEN_KEY, token);
      setInitial([]);
      setConversationId(id);
      setConversationToken(token);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not start a new conversation.");
    }
  };

  return (
    <>
      {(open || !outOfTheWay) && <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close Ask Seagull" : "Ask Seagull a question"}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-crimson px-4 py-3 text-sm font-medium text-ivory shadow-elegant ring-1 ring-gold/40 transition hover:-translate-y-0.5"
      >
        {open ? <X className="size-5" /> : <MessageCircleQuestion className="size-5" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask Seagull"}</span>
      </button>}

      {open && (
        <div
          role="dialog"
          aria-label="Ask Seagull"
          className="fixed inset-x-3 bottom-20 top-20 z-50 flex flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-elegant sm:inset-x-auto sm:right-5 sm:top-auto sm:h-[600px] sm:max-h-[calc(100vh-7rem)] sm:w-[400px]"
        >
          <header className="flex items-center gap-3 border-b border-border bg-crimson px-5 py-4 text-ivory">
            <span className="flex size-10 items-center justify-center rounded-full bg-ivory/10 ring-1 ring-gold/40">
              <SeagullMark className="size-6" tone="light" />
            </span>
            <div className="flex-1">
              <p className="font-display text-xl leading-none">Ask Seagull</p>
              <p className="mt-1 text-xs text-ivory/75">History, leadership and performances</p>
            </div>
            <button type="button" onClick={reset} aria-label="Start a new conversation" className="rounded-full p-2 hover:bg-ivory/10">
              <RotateCcw className="size-4" />
            </button>
          </header>
          {conversationId && conversationToken && initial ? (
            <ChatWindow
              key={conversationId}
              conversationId={conversationId}
              conversationToken={conversationToken}
              initial={initial}
            />
          ) : loadError ? (
            <p className="flex flex-1 items-center justify-center px-6 text-center text-sm text-destructive">{loadError}</p>
          ) : (
            <div className="flex flex-1 items-center justify-center"><Shimmer>Loading…</Shimmer></div>
          )}
        </div>
      )}
    </>
  );
}

function ChatWindow({ conversationId, conversationToken, initial }: { conversationId: string; conversationToken: string; initial: UIMessage[] }) {
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/assistant", body: { conversationId, conversationToken } }),
    [conversationId, conversationToken],
  );
  const { messages, sendMessage, status, stop } = useChat({
    id: conversationId,
    messages: initial,
    transport,
    onError: (e) => {
      let msg = e.message;
      try {
        msg = JSON.parse(e.message).error ?? msg;
      } catch {
        /* plain text */
      }
      setError(msg || "Something went wrong. Please try again.");
    },
  });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (!busy) inputRef.current?.focus();
  }, [busy]);

  const send = (value: string) => {
    const q = value.trim();
    if (!q || busy) return;
    setError(null);
    sendMessage({ text: q });
    setText("");
  };

  return (
    <>
      <Conversation className="flex-1">
        <ConversationContent className="gap-5 px-4 py-5">
          {messages.length === 0 && (
            <div className="space-y-4">
              <p className="font-display text-2xl leading-tight">Welcome. What would you like to know about Seagull Band?</p>
              <div className="flex flex-col gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-2xl border border-border px-4 py-2.5 text-left text-sm text-foreground/80 transition hover:border-crimson hover:text-crimson"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m) => (
            <Message key={m.id} from={m.role}>
              <MessageContent
                className={
                  m.role === "user"
                    ? "group-[.is-user]:bg-crimson group-[.is-user]:text-ivory"
                    : "bg-transparent px-0 text-foreground"
                }
              >
                {m.parts.map((p, i) =>
                  p.type === "text" ? (
                    m.role === "assistant" ? <MessageResponse key={i}>{p.text}</MessageResponse> : <span key={i}>{p.text}</span>
                  ) : null,
                )}
              </MessageContent>
            </Message>
          ))}
          {status === "submitted" && <Shimmer className="text-sm">Looking through the archive…</Shimmer>}
          {error && <p className="rounded-xl border border-destructive/40 px-3 py-2 text-sm text-destructive">{error}</p>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className="border-t border-border p-3">
        <PromptInput onSubmit={(msg) => send(msg.text ?? "")}>
          <PromptInputTextarea
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.currentTarget.value)}
            placeholder="Ask about our history, leaders, performances…"
            autoFocus
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit status={status} onStop={stop} disabled={!busy && !text.trim()} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </>
  );
}
