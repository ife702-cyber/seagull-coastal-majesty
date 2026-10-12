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
  sunset: "var(--sunset)",
  lagoon: "var(--lagoon)",
  violet: "var(--violet)",
  palm: "var(--palm)",
  gold: "var(--gold)",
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
        <img src={image} alt="" className="h-full w-full object-cover ken-burns" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(115deg, color-mix(in oklab, ${c} 88%, black) 0%, color-mix(in oklab, ${c} 55%, transparent) 55%, rgba(0,0,0,0.25) 100%)` }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 35%, transparent 70%, rgba(0,0,0,0.45) 100%)" }} />
        <div aria-hidden="true" className="carnival-dots absolute inset-0 opacity-30 mix-blend-screen" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pt-40 pb-28 md:grid-cols-12 md:pt-48 md:pb-36">
        <div className="md:col-span-9 reveal">
          <div className="flex items-center gap-4">
            <span className="h-[3px] w-14 rounded-full bg-gold-bright" />
            <span className="eyebrow !text-gold-bright">{eyebrow}</span>
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl text-ivory leading-[0.95] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            {title}
          </h1>
          {intro && (
            <p className="mt-8 max-w-2xl text-lg text-ivory/90 leading-relaxed">{intro}</p>
          )}
        </div>
        <div aria-hidden="true" className="hidden md:col-span-3 md:flex md:items-end md:justify-end">
          <span className="font-display text-[9rem] leading-none text-ivory/15 select-none">✦</span>
        </div>
      </div>
      <CarnivalRibbon className="absolute inset-x-0 -bottom-px" />
    </section>
  );
}
