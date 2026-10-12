import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { BellRing, CheckCircle2, Info, Loader2, Vote } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { useServerFn } from "@tanstack/react-start";
import { joinVoteNotifyList } from "@/lib/engagement.functions";
import { useSiteSetting, type VoteSettings } from "@/lib/site-content";
import { img } from "@/assets/images";

export const Route = createFileRoute("/vote")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/vote" },
      { title: "Vote Seagull: Carnival Calabar Digital Voting" },
      {
        name: "description",
        content:
          "Support Seagull Band in the Carnival Calabar digital voting initiative. Learn how voting works and get notified the moment official voting opens.",
      },
      { property: "og:title", content: "Vote for Seagull Band" },
      {
        property: "og:description",
        content:
          "When official Carnival Calabar voting opens, this page becomes your gateway to cast your vote for Seagull Band.",
      },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/vote" }],
  }),
  component: VotePage,
});

const notifySchema = z.object({
  full_name: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email address").max(200),
});

function NotifyForm() {
  const joinNotify = useServerFn(joinVoteNotifyList);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = notifySchema.safeParse({ email, full_name: fullName });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details");
      return;
    }
    setBusy(true);
    try {
      await joinNotify({
        data: { email: parsed.data.email, full_name: parsed.data.full_name || "" },
      });
      setDone(true);
    } catch {
      setError("We could not add you to the list. Please try again.");
    } finally {
      setBusy(false);
    }
  }


  if (done) {
    return (
      <div className="mt-10 flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold/10 p-6">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
        <div>
          <p className="font-display text-xl text-ivory">You are on the list.</p>
          <p className="mt-1 text-sm text-ivory/70">
            Check your inbox for a confirmation. We will email you the moment official voting opens
            for Seagull Band.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 w-full max-w-xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="notify-name" className="eyebrow mb-2 block !text-ivory/80">
            Name (optional)
          </label>
          <input
            id="notify-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            maxLength={120}
            className="w-full border-b border-ivory/30 bg-transparent py-3 text-ivory outline-none placeholder:text-ivory/80 focus:border-gold"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="notify-email" className="eyebrow mb-2 block !text-ivory/80">
            Email
          </label>
          <input
            id="notify-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={200}
            className="w-full border-b border-ivory/30 bg-transparent py-3 text-ivory outline-none placeholder:text-ivory/80 focus:border-gold"
            placeholder="you@example.com"
          />
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-gold">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-[color:var(--charcoal,#2F3437)] transition hover:bg-ivory disabled:opacity-60 sm:w-auto"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <BellRing className="h-4 w-4" />}
        Notify me when voting opens
      </button>
      <p className="mt-4 text-xs text-ivory/80">
        We will only use your email to tell you about Seagull Band voting.
      </p>
    </form>
  );
}

function naira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function VotePage() {
  const { data: vote } = useSiteSetting<VoteSettings>("vote");
  const fee = vote?.fee_naira ?? 100;
  const platform = vote?.platform_name ?? "the official Carnival Calabar platform";
  const isOpen = vote?.status === "open";

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={img.parade}
          alt="Seagull Band on the Calabar carnival parade route"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[color:var(--charcoal,#2F3437)]/75" />
        <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-24 md:pt-52 md:pb-32">
          <div className="eyebrow !text-gold-bright flex items-center gap-2">
            <Vote className="h-3.5 w-3.5" />
            {isOpen ? "Voting is open" : "Coming soon"}
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02] text-ivory text-balance max-w-[16ch]">
            Vote for <em className="not-italic inline-block text-gold-hero">Seagull Band.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-ivory/80">
            Support Seagull Band in the upcoming Carnival Calabar Digital Voting initiative. When
            official voting opens, this page will become your gateway to cast your vote and support
            our journey.
          </p>
          <NotifyForm />
        </div>
      </section>

      {/* Reserved area for the official voting widget */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="eyebrow">Official voting</div>
        <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-crimson leading-[1.08] text-balance max-w-3xl">
          The official voting widget will appear here.
        </h2>
        <div className="mt-10 rounded-3xl border-2 border-dashed border-border p-6 sm:p-10">
          {vote?.widget_embed_url ? (
            <iframe
              src={vote.widget_embed_url}
              title="Official Carnival Calabar voting"
              loading="lazy"
              className="h-[640px] w-full rounded-2xl border border-border"
            />
          ) : (
            <div className="mx-auto max-w-2xl text-center">
              <Vote className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-5 font-display text-2xl text-foreground">
                Reserved for the official voting integration
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {vote?.opens_note ??
                  "Voting has not opened yet. Dates will be announced by the Carnival Calabar organisers."}{" "}
                As soon as {platform} publishes its voting widget, it will be embedded in this space
                with no change to the rest of this page.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Information */}
      <section className="border-y border-border/60 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="eyebrow">How it works</div>
          <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-crimson leading-[1.08] text-balance max-w-3xl">
            What you should know before voting opens.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                t: "How the voting process works",
                b: `Voting takes place through ${platform}, not on this website. When it opens, supporters choose Seagull Band on the official platform, confirm the vote, and the tally is recorded by the carnival organisers.`,
              },
              {
                t: "Why every vote matters",
                b: "Public votes show the reach of a band beyond the parade route. Strong support raises Seagull's visibility with organisers, sponsors and the wider Carnival Calabar audience.",
              },
              {
                t: "Where voting happens",
                b: `All votes are cast on ${platform}. Seagull Band does not collect votes or payments for votes on this site. Be careful of any other channel claiming to take votes on our behalf.`,
              },
              {
                t: "Voting is one part of judging",
                b: "Public voting is only one component of the overall judging process. Costume design, choreography, discipline on the route, storytelling and adherence to the theme are all assessed by official judges.",
              },
            ].map((c) => (
              <article key={c.t} className="rounded-2xl border border-border bg-background/60 p-7">
                <h3 className="font-display text-2xl text-foreground text-balance">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-carnival/40 bg-carnival/5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-carnival" />
              <div>
                <p className="font-display text-xl text-foreground">
                  Announced fee: {naira(fee)} per vote
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  This is the fee announced for the official platform and may change. Any payment is
                  made on {platform}, never to Seagull Band.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
