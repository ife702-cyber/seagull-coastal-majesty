import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Join the Band — Seagull Band" },
      { name: "description", content: "Become part of Seagull Band for the 2026 Carnival Calabar season. Membership, costume packages, rehearsals, and how to walk with us on the boulevard." },
      { property: "og:title", content: "Join Seagull Band — Carnival Calabar 2026" },
      { property: "og:description", content: "Walk with 500+ performers in Africa's Biggest Street Party." },
      { property: "og:image", content: img.g1 },
      { name: "twitter:image", content: img.g1 },
    ],
  }),
  component: Join,
});

const tiers = [
  {
    name: "Revellers",
    tag: "Walk with us",
    price: "Standard",
    features: [
      "Official Seagull 2026 costume",
      "Access to all rehearsals",
      "Road-march refreshments",
      "Digital souvenir kit",
    ],
  },
  {
    name: "Frontline",
    tag: "Featured section",
    price: "Premium",
    featured: true,
    features: [
      "Signature frontline costume",
      "Priority fittings & rehearsals",
      "Hospitality lounge access",
      "Professional photo package",
      "VIP viewing at closing gala",
    ],
  },
  {
    name: "Patron",
    tag: "Behind the band",
    price: "Bespoke",
    features: [
      "Named recognition on programme",
      "Atelier visit & designer meet",
      "Reserved boulevard viewing",
      "Invitation to season events",
    ],
  },
];

function Join() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Membership · 2026 season"
        title="Walk with Seagull."
        intro="Every year, hundreds join us for one of the most extraordinary experiences in African culture. Choose a way to belong to the 2026 edition."
        image={img.g1}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-8 lg:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`relative flex flex-col rounded-sm border p-10 transition ${
                t.featured
                  ? "bg-crimson text-ivory border-crimson lg:-mt-6"
                  : "bg-[color:var(--ivory-deep)] text-foreground border-border/70 hover:border-carnival"
              }`}
            >
              <div className={`eyebrow ${t.featured ? "!text-gold" : ""}`}>{t.tag}</div>
              <h3 className={`mt-4 font-display text-4xl ${t.featured ? "text-ivory" : "text-crimson"}`}>{t.name}</h3>
              <div className={`mt-1 text-sm ${t.featured ? "text-gold" : "text-muted-foreground"}`}>{t.price}</div>
              <div className={`mt-6 h-px w-16 ${t.featured ? "bg-gold" : "bg-carnival"}`} />
              <ul className={`mt-6 space-y-3 text-sm leading-relaxed ${t.featured ? "text-ivory/85" : "text-foreground/80"}`}>
                {t.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className={`h-4 w-4 mt-1 shrink-0 ${t.featured ? "text-gold" : "text-carnival"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-10 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                  t.featured
                    ? "bg-gold text-crimson hover:bg-ivory"
                    : "bg-crimson text-ivory hover:bg-carnival"
                }`}
              >
                Register interest <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--ivory-deep)] border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <div className="eyebrow">The season</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
              Rehearsals begin in September. The boulevard calls in December.
            </h2>
            <p className="mt-6 text-foreground/75 leading-relaxed">
              Members join weekly rehearsals in Calabar, costume fittings at the atelier, and preview events throughout the season — culminating in the December road march.
            </p>
          </div>
          <img src={img.g4} alt="Seagull Band members" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-sm" />
        </div>
      </section>
    </PageShell>
  );
}
