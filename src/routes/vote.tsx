import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Vote } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { VOTING_LINK_PROPS } from "@/content/voting";
import { img } from "@/assets/images";

export const Route = createFileRoute("/vote")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/vote" },
      { title: "Vote for Seagull | Carnival Calabar Voting" },
      { name: "description", content: "Seagull Band will be participating in the Carnival Calabar voting. Voting hasn't started yet — when it opens, the official voting link to support Seagull will be right here." },
      { property: "og:title", content: "Vote for Seagull Band — Carnival Calabar Voting" },
      { property: "og:description", content: "Seagull Band will be participating in the Carnival Calabar voting. Voting hasn't started yet — the official voting link will be ready here when it opens." },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/vote" }],
  }),
  component: VotePage,
});

function VotePage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-crimson">
        <img src={img.parade} alt="Seagull Band on the Calabar carnival parade route" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/75" />
        <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-24 md:pt-52 md:pb-32">
          <div className="eyebrow !text-gold-bright flex items-center gap-2"><Vote className="h-3.5 w-3.5" />Carnival Calabar voting</div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-ivory text-balance sm:text-5xl md:text-7xl">Vote for <span className="text-gold-hero">Seagull</span></h1>
          <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-ivory/90">Seagull Band will be participating in the Carnival Calabar voting. Voting hasn't started yet.</p>
          <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-ivory/80">When voting opens, this is where you'll find the official voting link to support Seagull.</p>
          <Button asChild size="lg" className="mt-10 h-auto w-full whitespace-normal rounded-none bg-gold-bright px-10 py-5 text-crimson shadow-none hover:bg-ivory focus-visible:ring-gold-bright sm:w-auto">
            <a {...VOTING_LINK_PROPS}>VIEW OFFICIAL VOTING PAGE <ArrowUpRight className="h-5 w-5" /></a>
          </Button>
          <p className="mt-4 text-sm text-ivory/80">Official Carnival Calabar platform · Opens in a new tab</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="eyebrow">Carnival Calabar digital voting</div>
        <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-crimson text-balance md:text-5xl">Your vote can carry Seagull further.</h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">Voting hasn't started yet. When voting opens, the official voting link will be available right here. All official voting takes place on the Carnival Calabar platform — Seagull Band does not collect votes or voting payments on this website.</p>
        <Button asChild variant="link" className="mt-6 h-auto whitespace-normal px-0 py-3 text-carnival">
          <a {...VOTING_LINK_PROPS}>OFFICIAL VOTING LINK <ArrowUpRight /></a>
        </Button>
      </section>
    </PageShell>
  );
}
