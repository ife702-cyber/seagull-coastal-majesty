import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { MEMBERSHIP_COUNT } from "@/content/membership";
const { parade, g1, g3, g4, hero } = img;
import { Play } from "lucide-react";

export const Route = createFileRoute("/performances")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/performances" },
      { title: "Performances: Seagull Band" },
      { name: "description", content: "Coastal Majesty Display, Grace and Power Show, Elegant Coastal Performance and the Seagull Finale, signature performances of Seagull Band." },
      { property: "og:title", content: "Performances: Seagull Band" },
      { property: "og:description", content: "Signature shows that define the Seagull stage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: parade },
      { name: "twitter:image", content: parade },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/performances" }],
  }),
  component: Performances,
});

const shows = [
  { name: "Coastal Majesty Display", img: hero, tag: "Signature", desc: "The band's flagship set, a living portrait of the coast in motion, told in feathers, tide and fire.", link: "https://share.google/oliEsP0G0qtBPZ9m7" },
  { name: "Grace and Power Show", img: g4, tag: "Award-winning", desc: "Refinement meets raw energy, the performance that earned the Grace and Power Award.", link: "https://www.tiktok.com/@calabargist/video/7589396046233505044?is_from_webapp=1&sender_device=pc" },
  { name: "Elegant Coastal Performance", img: g1, tag: "Choreography", desc: "A study in poise, precision choreography wrapped in crimson silk and gold.", link: "https://www.facebook.com/joseph.okache.31/videos/seagull-bandcarnival-calabar-2025/660427227001647/" },
  { name: "Seagull Finale", img: g3, tag: "Closing act", desc: `The final flourish, ${MEMBERSHIP_COUNT}+ members, one sweeping crescendo that closes the parade.` },
];

function Performances() {
  return (
    <PageShell>
      <PageHeader tone="sunset"
        eyebrow="Performances"
        title="Four acts. One coast."
        intro="Signature shows that make Seagull Band unmistakable, each one an act of storytelling, precision and pride."
        image={parade}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 space-y-24 md:space-y-40">
        {shows.map((s, i) => {
          const Card = (
            <article className={`grid gap-10 md:gap-16 md:grid-cols-12 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="md:col-span-7 relative group overflow-hidden rounded-sm">
                <img src={s.img} alt={s.name} loading="lazy" className="w-full aspect-[4/3] object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(15,30,45,0.7))" }} />
                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-crimson">
                    <Play className="h-5 w-5 fill-current" />
                  </span>
                  <span className="text-ivory eyebrow !text-gold">{s.link ? "Watch preview" : "Preview coming soon"}</span>
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="eyebrow">Act {String(i + 1).padStart(2, "0")} · {s.tag}</div>
                <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">{s.name}</h2>
                <div className="mt-5 gold-line w-16" />
                <p className="mt-6 text-lg leading-relaxed text-foreground/80">{s.desc}</p>
              </div>
            </article>
          );
          return s.link ? (
            <a key={i} href={s.link} target="_blank" rel="noopener noreferrer" className="block group/card">
              {Card}
            </a>
          ) : (
            <div key={i}>{Card}</div>
          );
        })}
      </section>
    </PageShell>
  );
}
