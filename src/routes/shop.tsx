import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { Shirt, Layers, HardHat, ShoppingBag, Coffee, Gift, Sparkles, Mail } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/shop" },
      { title: "Shop: Seagull Band" },
      { name: "description", content: "The official Seagull Band merchandise store is coming soon. Premium apparel, accessories, and collectibles." },
      { property: "og:title", content: "Seagull Band Official Shop" },
      { property: "og:description", content: "Premium merchandise, apparel, and collectibles from the coast." },
      { property: "og:image", content: img.carnival2023Four },
      { name: "twitter:image", content: img.carnival2023Four },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/shop" }],
  }),
  component: Shop,
});

const products = [
  { icon: Shirt, name: "T-Shirts", description: "Signature cotton tees made for the parade and beyond." },
  { icon: Layers, name: "Hoodies", description: "Heavyweight fleece hoodies with the Seagull crest." },
  { icon: HardHat, name: "Caps", description: "Classic snapbacks and fitted caps for every season." },
  { icon: ShoppingBag, name: "Tote Bags", description: "Canvas totes built for rehearsals, markets, and travel." },
  { icon: Coffee, name: "Mugs", description: "Ceramic mugs finished with the coastal palette." },
  { icon: Gift, name: "Souvenir Items", description: "Limited keepsakes and collectibles for members and fans." },
];

function Shop() {
  return (
    <PageShell>
      <PageHeader tone="sunset"
        eyebrow="Official Shop"
        title="Wear the coast."
        intro="Our premium merchandise collection is on its way. Browse the upcoming range and be the first to know when the store opens."
        image={img.carnival2023Four}
      />

      {/* Coming soon showcase */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-crimson/30 bg-crimson/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-crimson">
            <Sparkles className="h-3.5 w-3.5" />
            Coming Soon
          </div>
          <h2 className="mt-6 font-display text-4xl md:text-5xl text-crimson leading-tight">
            A store worth waiting for.
          </h2>
          <p className="mt-4 text-foreground/70 leading-relaxed">
            From everyday apparel to limited keepsakes, every piece is designed to carry the Seagull story with you.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group relative flex flex-col rounded-sm border border-border/60 bg-[color:var(--ivory-deep)] p-8 transition hover:border-crimson/40 hover:shadow-[var(--shadow-elegant)]"
            >
              <span className="absolute right-4 top-4 rounded-full border border-crimson/20 bg-crimson/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-crimson">
                Coming Soon
              </span>
              <div className="grid h-16 w-16 place-items-center rounded-full bg-carnival/10 text-carnival transition group-hover:bg-crimson group-hover:text-ivory">
                <product.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-8 font-display text-2xl text-crimson">{product.name}</h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{product.description}</p>
              <div className="mt-6 pt-6 border-t border-border/50">
                <span className="text-xs uppercase tracking-[0.2em] text-foreground/75">Notify me when available</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Notify section */}
      <section className="border-y border-border/60 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="eyebrow">Stay informed</div>
              <h2 className="mt-4 font-display text-3xl md:text-4xl text-crimson leading-tight">
                Be first in line.
              </h2>
              <p className="mt-4 text-foreground/70 leading-relaxed max-w-md">
                Leave your email and we will notify you the moment the store opens, alongside early access drops and member-only releases.
              </p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/75" />
                <input
                  type="email"
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="w-full rounded-full border border-border bg-card pl-11 pr-6 py-4 text-sm text-foreground outline-none focus:border-crimson transition"
                />
              </div>
              <button className="rounded-full bg-crimson px-8 py-4 text-sm font-medium text-ivory hover:bg-carnival transition">
                Notify me
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
