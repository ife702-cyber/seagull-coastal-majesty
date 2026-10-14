import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
const awardsImg = img.parade;
import { Trophy } from "lucide-react";

export const Route = createFileRoute("/awards")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/awards" },
      { title: "Awards: Seagull Band" },
      { name: "description", content: "The awards and honours that define Seagull Band's journey at Carnival Calabar." },
      { property: "og:title", content: "Awards: Seagull Band" },
      { property: "og:description", content: "Excellence, elegance, grace and majesty, the honours of Seagull Band." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/awards" }],
  }),
  component: Awards,
});

const awards = [
  { year: "2020", name: "Seagull Excellence", desc: "Recognised for craft, discipline and artistic contribution to Carnival Calabar." },
  { year: "2021", name: "Elegant Performance Award", desc: "Honoured for a performance defined by refinement and precision." },
  { year: "2022", name: "Grace and Power Award", desc: "A landmark night, strength and softness meeting on the same stage." },
  { year: "2023", name: "Coastal Majesty Award", desc: "Crowned for the fullest embodiment of the band's signature theme." },
  { year: "Recent", name: "Overall Second Place, Carnival Calabar", desc: "One of the finest showings in the band's history, cementing our top-tier legacy." },
];

function Awards() {
  return (
    <PageShell>
      <PageHeader tone="gold"
        eyebrow="Honours & recognition"
        title="A shelf worthy of the coast."
        intro="Five defining honours that trace the arc of Seagull Band from strong contender to carnival royalty."
        image={awardsImg}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-6">
          {awards.map((a, i) => (
            <article
              key={i}
              className="group grid md:grid-cols-12 gap-6 md:gap-8 items-center bg-card border border-border/60 hover:border-gold hover:shadow-[var(--shadow-gold)] transition-all duration-500 rounded-sm p-6 md:p-10"
            >
              <div className="md:col-span-2">
                <div className="font-display text-4xl md:text-5xl text-crimson">{a.year}</div>
              </div>
              <div className="md:col-span-1 hidden md:block">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-carnival/10 text-carnival group-hover:bg-carnival group-hover:text-ivory transition">
                  <Trophy className="h-5 w-5" />
                </div>
              </div>
              <div className="md:col-span-9">
                <div className="eyebrow">Award #{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-2 font-display text-2xl md:text-3xl text-foreground">{a.name}</h3>
                <p className="mt-3 text-foreground/70 leading-relaxed max-w-2xl">{a.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
