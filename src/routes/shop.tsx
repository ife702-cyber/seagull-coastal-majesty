import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Seagull Band" },
      { name: "description", content: "The official Seagull Band shop: apparel, prints, and collectibles from the 2026 Rethinking Our Collective Destiny collection and the Coastal Majesty archive." },
      { property: "og:title", content: "Seagull Band Official Shop" },
      { property: "og:description", content: "Apparel, prints and collectibles from the atelier." },
      { property: "og:image", content: img.g2 },
      { name: "twitter:image", content: img.g2 },
    ],
  }),
  component: Shop,
});

const collections = [
  { title: "2026 Capsule", tag: "New", body: "Apparel and accessories inspired by Rethinking Our Collective Destiny.", image: img.g1 },
  { title: "Coastal Majesty Archive", tag: "2025", body: "Prints, posters and limited pieces from the 2025 collection.", image: img.g3 },
  { title: "Atelier Editions", tag: "Limited", body: "Numbered fine-art prints of signature Seagull costumes.", image: img.g4 },
  { title: "Everyday Seagull", tag: "Essentials", body: "Tees, caps and totes carrying the seagull mark.", image: img.g2 },
];

function Shop() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Official shop"
        title="Take a piece of the coast home."
        intro="From limited-run prints to everyday essentials, the Seagull shop brings the atelier to your door. Full storefront launching for the 2026 season."
        image={img.g2}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-8 md:grid-cols-2">
          {collections.map((c) => (
            <article key={c.title} className="group relative overflow-hidden rounded-sm border border-border/60 bg-[color:var(--ivory-deep)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(15,30,45,0.55) 100%)" }} />
                <span className="absolute top-4 left-4 rounded-full bg-ivory/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-crimson">{c.tag}</span>
              </div>
              <div className="p-8">
                <h3 className="font-display text-3xl text-crimson">{c.title}</h3>
                <p className="mt-3 text-foreground/75 leading-relaxed">{c.body}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-carnival group-hover:text-crimson transition">
                  Notify me <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] p-10 md:p-14 text-center">
          <div className="eyebrow">Storefront launching soon</div>
          <h2 className="mt-4 font-display text-3xl md:text-4xl text-crimson leading-tight text-balance">
            Be first to shop the 2026 collection.
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-foreground/75">
            Join the mailing list and we'll let you know the moment the shop opens.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-crimson px-8 py-4 text-sm font-medium text-ivory hover:bg-carnival transition">
            Notify me <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
