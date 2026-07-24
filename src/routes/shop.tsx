import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { ArrowRight, ShoppingBag, Download, Shirt, Palette, Gift, Music, Sparkles, Film, Image as ImageIcon, Lock } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Seagull Band" },
      { name: "description", content: "Official Seagull Band shop: apparel, collectibles, artwork, and digital downloads from the atelier. Wear the coast. Collect the story." },
      { property: "og:title", content: "Seagull Band Official Shop" },
      { property: "og:description", content: "Physical merchandise, artwork, and digital collectibles from the atelier." },
      { property: "og:image", content: img.g2 },
      { name: "twitter:image", content: img.g2 },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

type Product = {
  title: string;
  category: string;
  price: string;
  image: string;
  tag?: string;
};

const physical: Product[] = [
  { title: "Coastal Majesty Tee", category: "Shirts", price: "₦18,500", image: img.g1, tag: "Signature" },
  { title: "Seagull Crest Cap", category: "Caps", price: "₦12,000", image: img.g2 },
  { title: "Atelier Hoodie — Ivory", category: "Hoodies", price: "₦42,000", image: img.g3, tag: "New" },
  { title: "Silk Feather Scarf", category: "Scarves", price: "₦28,000", image: img.g4 },
  { title: "Enamel Pin Set (3)", category: "Collectibles", price: "₦9,500", image: img.parade },
  { title: "Bronze Gull Sculpture", category: "Artwork", price: "₦185,000", image: img.awards, tag: "Limited" },
  { title: "Boulevard Souvenir Mug", category: "Souvenirs", price: "₦7,500", image: img.stage },
  { title: "Numbered Costume Print", category: "Artwork", price: "₦65,000", image: img.hero, tag: "1 of 50" },
];

const digital: Product[] = [
  { title: "4K Wallpaper Pack — 2026", category: "Wallpapers", price: "Free", image: img.hero, tag: "Free" },
  { title: "Coastal Majesty Documentary", category: "Documentary", price: "$14.99", image: img.parade, tag: "HD" },
  { title: "Digital Collectible — Frontline No. 07", category: "Collectibles", price: "$49", image: img.g1, tag: "NFT" },
  { title: "Atelier Sketchbook (PDF)", category: "Exclusive", price: "$9.99", image: img.about },
  { title: "Behind the Feathers — Series", category: "Documentary", price: "$24.99", image: img.g3 },
  { title: "Members-only Rehearsal Cuts", category: "Exclusive", price: "Members", image: img.g4, tag: "Locked" },
];

const categories = ["All", "Shirts", "Caps", "Hoodies", "Scarves", "Collectibles", "Souvenirs", "Artwork"];

function Shop() {
  const [active, setActive] = useState<string>("All");
  const [tab, setTab] = useState<"physical" | "digital">("physical");

  const filtered = tab === "physical"
    ? physical.filter((p) => active === "All" || p.category === active)
    : digital;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Official Shop"
        title="Wear the coast. Collect the story."
        intro="From atelier-crafted apparel to numbered artworks and digital editions — take a piece of Seagull Band home with you."
        image={img.g2}
      />

      {/* Tabs */}
      <section className="mx-auto max-w-7xl px-6 pt-20 md:pt-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <div className="eyebrow">Storefront</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson">
              {tab === "physical" ? "Physical goods" : "Digital editions"}
            </h2>
            <div className="mt-4 gold-line w-16" />
          </div>
          <div className="inline-flex self-start rounded-full border border-border/70 bg-card p-1">
            {(["physical", "digital"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-6 py-2.5 text-xs uppercase tracking-[0.25em] transition ${
                  tab === t ? "bg-crimson text-ivory" : "text-foreground/70 hover:text-crimson"
                }`}
              >
                {t === "physical" ? "Physical" : "Digital"}
              </button>
            ))}
          </div>
        </div>

        {tab === "physical" && (
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
                  active === c
                    ? "bg-crimson text-ivory border-crimson"
                    : "border-border text-foreground/70 hover:border-crimson hover:text-crimson"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-24 md:pb-32">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.title}
              className="group relative overflow-hidden rounded-sm border border-border/60 bg-[color:var(--ivory-deep)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                {p.tag && (
                  <span className="absolute top-4 left-4 rounded-full bg-ivory/95 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-crimson">
                    {p.tag}
                  </span>
                )}
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 55%, rgba(15,30,45,0.5) 100%)" }} />
              </div>
              <div className="p-6">
                <div className="eyebrow">{p.category}</div>
                <h3 className="mt-2 font-display text-2xl text-crimson leading-tight">{p.title}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg text-foreground">{p.price}</span>
                  <button className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-carnival hover:text-crimson transition">
                    {tab === "digital" ? (p.tag === "Locked" ? <>Unlock <Lock className="h-3.5 w-3.5" /></> : <>Download <Download className="h-3.5 w-3.5" /></>) : <>Add <ShoppingBag className="h-3.5 w-3.5" /></>}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Categories Strip */}
      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20 grid gap-8 md:grid-cols-4">
          {[
            { icon: Shirt, label: "Apparel", body: "Tees, caps, hoodies and scarves." },
            { icon: Gift, label: "Collectibles", body: "Pins, sculptures and souvenirs." },
            { icon: Palette, label: "Artwork", body: "Numbered prints from the atelier." },
            { icon: Sparkles, label: "Digital", body: "Wallpapers, films and editions." },
          ].map((c) => (
            <div key={c.label} className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-carnival/10 text-carnival">
                <c.icon className="h-4 w-4" />
              </div>
              <div>
                <div className="eyebrow">{c.label}</div>
                <p className="mt-1 text-sm text-foreground/70 leading-relaxed">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Digital showcase */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 items-center">
          <div className="md:col-span-5">
            <div className="eyebrow">Exclusive access</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
              Films, wallpapers, and members-only cuts.
            </h2>
            <p className="mt-6 text-foreground/75 leading-relaxed">
              Our digital catalogue brings the atelier into your home — from 4K documentaries to numbered digital collectibles minted for each season.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={() => setTab("digital")} className="inline-flex items-center gap-3 rounded-full bg-crimson px-8 py-4 text-sm font-medium text-ivory hover:bg-carnival transition">
                Browse digital <ArrowRight className="h-4 w-4" />
              </button>
              <Link to="/join" className="inline-flex items-center gap-3 rounded-full border border-border px-8 py-4 text-sm font-medium text-foreground hover:border-crimson hover:text-crimson transition">
                Become a member
              </Link>
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-4">
            {[Film, ImageIcon, Music, Sparkles].map((Icon, i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-sm">
                <img src={[img.hero, img.parade, img.g1, img.g3][i]} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-crimson/30" />
                <Icon className="absolute inset-0 m-auto h-10 w-10 text-ivory" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
