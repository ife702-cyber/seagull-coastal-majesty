import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { SeagullLogo } from "@/components/site/Logo";
import { Loader2 } from "lucide-react";

function safeNext(value: unknown): string | undefined {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : undefined;
}

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { next?: string } => ({
    next: safeNext(search.next),
  }),
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/auth" },
      { title: "Admin Sign In: Seagull Band" },
      {
        name: "description",
        content: "Sign in to the Seagull Band administration area to manage member registrations.",
      },
      { property: "og:title", content: "Admin Sign In: Seagull Band" },
      { property: "og:description", content: "Secure sign in for Seagull Band administrators." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/auth" }],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { next } = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const goNext = () => {
    if (next) window.location.href = next;
    else navigate({ to: "/admin" });
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) goNext();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate, next]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setError(error.message);
      goNext();
    } else {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + (next || "/admin") },
      });
      setBusy(false);
      if (error) return setError(error.message);
      if (!data.session) {
        setMessage("Check your email to confirm your account, then sign in.");
      } else {
        goNext();
      }
    }
  }

  return (
    <PageShell>
      <section className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-6 py-40">
        <div className="mb-10">
          <SeagullLogo tone="dark" />
        </div>
        <h1 className="font-display text-4xl text-foreground">
          {mode === "signin" ? "Administrator sign in" : "Create an administrator account"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Access to registration records is restricted to Seagull Band administrators.
        </p>

        <form onSubmit={onSubmit} className="mt-10 space-y-6">
          <div>
            <label htmlFor="auth-email" className="eyebrow mb-2 block">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-carnival"
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="eyebrow mb-2 block">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-carnival"
            />
          </div>

          {error && <p className="text-sm text-crimson">{error}</p>}
          {message && <p className="text-sm text-muted-foreground">{message}</p>}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-3 rounded-full bg-crimson px-8 py-3.5 text-sm text-ivory transition hover:bg-carnival disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        <button
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setError(null);
            setMessage(null);
          }}
          className="mt-8 text-left text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          {mode === "signin" ? "Need an account? Create one" : "Already have an account? Sign in"}
        </button>
      </section>
    </PageShell>
  );
}
