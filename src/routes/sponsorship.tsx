import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { ArrowRight, Award, Users, Globe2 } from "lucide-react";

export const Route = createFileRoute("/sponsorship")({
  head: () => ({
    meta: [
      { title: "Sponsorship — Seagull Band" },
      { name: "description", content: "Partner with Seagull Band for Carnival Calabar 2026. Sponsorship tiers, brand activations, and cultural impact across Africa's Biggest Street Party." },
      { property: "og:title", content: "Sponsor Seagull Band" },
      { property: "og:description", content: "Align your brand with one of Africa's leading cultural institutions." },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
    ],
  }),
  component: Sponsorship,
});

const reach = [
  { icon: Users, top: "500+", label: "Active performers" },
  { icon: Globe2, top: "2M+", label: "Boulevard audience" },
  { icon: Award, top: "17 yrs", label: "Of cultural legacy" },
];

const tiers = [
  { name: "Headline Partner", body: "Presenting-level partnership with lead brand integration across the 2026 procession, atelier and digital channels." },
  { name: "Section Sponsor", body: "Align your brand with a signature section of the band — from frontline to closing tableau." },
  { name: "Cultural Patron", body: "Support year-round programmes: the Cultural Academy, Artisan Atelier and community outreach." },
];

function Sponsorship() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Partnership"
        title="Align with one of Africa's leading cultural institutions."
        intro="Sponsoring Seagull Band means more than logo placement. It means joining a movement that reaches millions, employs hundreds of artisans, and represents Cross River State on the world stage."
        image={img.parade}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-6 md:grid-cols-3">
          {reach.map((r) => (
            <div key={r.label} className="rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] p-10">
              <r.icon className="h-6 w-6 text-carnival" />
              <div className="mt-6 font-display text-5xl md:text-6xl text-crimson">{r.top}</div>
              <div className="mt-3 eyebrow">{r.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="eyebrow !text-gold">Partnership tiers</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-ivory leading-tight text-balance">
              Three ways to walk with us.
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {tiers.map((t, i) => (
              <article key={t.name} className="rounded-sm border border-gold/30 bg-crimson/40 backdrop-blur p-10 hover:border-gold transition">
                <div className="font-display text-6xl text-gold/40">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-4 font-display text-2xl text-ivory">{t.name}</h3>
                <div className="mt-4 h-px w-12 bg-gold" />
                <p className="mt-4 text-ivory/80 leading-relaxed text-sm">{t.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-14">
            <Link to="/contact" className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">
              Request the sponsorship deck <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
