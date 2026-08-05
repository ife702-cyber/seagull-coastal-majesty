import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { subscribeNewsletter } from "@/lib/engagement.functions";

type Tone = "light" | "dark";

/** Newsletter subscribe form. Sends a welcome email on success. */
export function NewsletterForm({ tone = "light", source = "website" }: { tone?: Tone; source?: string }) {
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dark = tone === "dark";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      await subscribe({ data: { email, source } });
      setDone(true);
    } catch {
      setError("We could not subscribe you. Please check the address and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div
        className={`mt-10 mx-auto flex max-w-lg items-start gap-3 rounded-2xl border p-6 text-left ${
          dark ? "border-gold/50 bg-gold/10" : "border-carnival/40 bg-carnival/5"
        }`}
      >
        <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-gold" : "text-carnival"}`} />
        <div>
          <p className={`font-display text-xl ${dark ? "text-ivory" : "text-foreground"}`}>
            You are subscribed.
          </p>
          <p className={`mt-1 text-sm ${dark ? "text-ivory/70" : "text-foreground/70"}`}>
            A welcome email is on its way. You will be among the first to hear about our events and
            newsletters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
    <form
      onSubmit={onSubmit}
      className={`mt-10 mx-auto flex max-w-lg items-center gap-2 rounded-full border p-2 transition ${
        dark
          ? "border-ivory/30 bg-ivory/5 focus-within:border-gold"
          : "border-border bg-card focus-within:border-carnival"
      }`}
    >
      <Mail className={`h-4 w-4 shrink-0 ml-3 ${dark ? "text-gold" : "text-carnival"}`} aria-hidden="true" />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        maxLength={200}
        aria-label="Email address"
        placeholder="your@email.com"
        className={`min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none ${
          dark ? "text-ivory placeholder:text-ivory/40" : "placeholder:text-foreground/40"
        }`}
      />
      <button
        type="submit"
        disabled={busy}
        className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 sm:px-6 py-3 text-sm font-medium transition disabled:opacity-60 ${
          dark
            ? "bg-gold text-crimson hover:bg-ivory"
            : "bg-crimson text-ivory hover:bg-[color:var(--carnival-bright)]"
        }`}
      >
        {busy && <Loader2 className="h-4 w-4 animate-spin" />}
        Subscribe
      </button>
    </form>
      {error && (
        <p role="alert" className={`mt-4 text-sm ${dark ? "text-gold" : "text-crimson"}`}>
          {error}
        </p>
      )}
    </div>
  );
}
