import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { CarnivalRibbon } from "./CarnivalRibbon";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Nav />
      <main>{children}</main>
      <CarnivalRibbon className="-mb-px" />
      <Footer />
    </div>
  );
}

export type PageTone = "crimson" | "sunset" | "lagoon" | "violet" | "palm" | "gold" | "ink";

/* Each inner page gets its own carnival mood: a tinted photo wash, a matching
   accent for the eyebrow rule and ribbon, and a costume-inspired motif. The
   typography, ribbon and layout stay shared so the site reads as one band. */
const toneVar: Record<PageTone, string> = {
  crimson: "var(--crimson)",
  // Restrained palette: every mood resolves to Seagull red, deep burgundy or charcoal.
  sunset: "var(--burgundy)",
  lagoon: "var(--charcoal)",
  violet: "var(--burgundy)",
  palm: "var(--charcoal)",
  gold: "var(--burgundy)",
  ink: "var(--charcoal)",
};

export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  tone = "crimson",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  tone?: PageTone;
}) {
  const c = toneVar[tone];
  return (
    <section className="relative overflow-hidden" data-tone={tone}>
      <div className="absolute inset-0">
        <img src={image} alt="" decoding="async" fetchPriority="high" className="h-full w-full object-cover object-[center_40%] ken-burns" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(115deg, color-mix(in oklab, ${c} 82%, black) 0%, color-mix(in oklab, ${c} 50%, transparent) 50%, rgba(0,0,0,0.35) 100%)` }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 35%, transparent 70%, rgba(0,0,0,0.45) 100%)" }} />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pt-40 pb-28 md:grid-cols-12 md:pt-48 md:pb-36">
        <div className="md:col-span-9 reveal">
          <div className="flex items-center gap-4">
            <span className="h-px w-14 bg-gold-bright" />
            <span className="eyebrow !text-gold-bright">{eyebrow}</span>
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl text-ivory leading-[0.95] text-balance">
            {title}
          </h1>
          {intro && (
            <p className="mt-8 max-w-2xl text-lg text-ivory/90 leading-relaxed">{intro}</p>
          )}
        </div>
      </div>
      <CarnivalRibbon className="absolute inset-x-0 -bottom-px" />
    </section>
  );
}
