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
const SUGGESTIONS = [
  "When was Seagull Band founded?",
  "Who leads Seagull Band?",
  "Tell me about the BIPORAL performance",
  "What were your recent carnival themes?",
];

function newId() {
  return crypto.randomUUID();
}

export function AskSeagull() {
  const [open, setOpen] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [initial, setInitial] = useState<UIMessage[] | null>(null);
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
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = newId();
      localStorage.setItem(KEY, id);
    }
    setConversationId(id);
    fetch(`/api/assistant?id=${id}`)
      .then((r) => (r.ok ? r.json() : { messages: [] }))
      .then((d) => setInitial(d.messages ?? []))
      .catch(() => setInitial([]));
  }, [open, conversationId]);

  const reset = () => {
    const id = newId();
    localStorage.setItem(KEY, id);
    setInitial([]);
    setConversationId(id);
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
          {conversationId && initial ? (
            <ChatWindow key={conversationId} conversationId={conversationId} initial={initial} />
          ) : (
            <div className="flex flex-1 items-center justify-center"><Shimmer>Loading…</Shimmer></div>
          )}
        </div>
      )}
    </>
  );
}

function ChatWindow({ conversationId, initial }: { conversationId: string; initial: UIMessage[] }) {
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/assistant", body: { conversationId } }),
    [conversationId],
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
