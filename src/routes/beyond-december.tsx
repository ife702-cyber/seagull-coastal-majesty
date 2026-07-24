import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { GraduationCap, HandHeart, Globe2, Palette, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/beyond-december")({
  head: () => ({
    meta: [
      { title: "Beyond December — Seagull Band" },
      { name: "description", content: "Seagull Band's year-round work: cultural education, community outreach, artisan development, and international ambassadorship — carrying the coastal spirit far beyond Carnival Calabar." },
      { property: "og:title", content: "Beyond December — Year-round with Seagull Band" },
      { property: "og:description", content: "Education, community, craft and international ambassadorship." },
      { property: "og:image", content: img.about },
      { name: "twitter:image", content: img.about },
    ],
  }),
  component: BeyondDecember,
});

const programmes = [
  { icon: GraduationCap, title: "Cultural Academy", body: "Workshops in dance, drum, costume design and stagecraft — training the next generation of Cross River performers." },
  { icon: HandHeart, title: "Community Outreach", body: "Health drives, school visits and youth mentorship across Calabar and beyond — carnival as service, not just spectacle." },
  { icon: Palette, title: "Artisan Atelier", body: "A year-round studio for feather-workers, beaders, and tailors — preserving craft and creating livelihoods." },
  { icon: Globe2, title: "Cultural Diplomacy", body: "Delegations, exhibitions and appearances that carry the coastal story of Cross River State to international stages." },
];

const hubs = [
  { to: "/beyond/house-of-culture", eyebrow: "Flagship", title: "House of Culture & Museum", body: "A permanent home for the coastal story — galleries, archives, donor wall and a virtual museum preview.", image: img.stage },
  { to: "/beyond/siarp", eyebrow: "Residency", title: "S.I.A.R.P.", body: "The Seagull International Artists Residency Programme — twelve artists, six weeks, one coastline.", image: img.about },
  { to: "/beyond/gull-nest", eyebrow: "Incubator", title: "The Gull Nest", body: "Costume, floats, digital storytelling, AR/VR and youth mentorship inside the working atelier.", image: img.g3 },
  { to: "/beyond/touring-exhibition", eyebrow: "Touring", title: "Touring Exhibition", body: "Lagos, Abuja, Accra, London, Atlanta — book the exhibition into your city.", image: img.parade },
  { to: "/beyond/green-carnival-labs", eyebrow: "Sustainability", title: "Green Carnival Labs", body: "Recycled materials, bio-innovation, tree planting and a measurable path to a low-carbon parade.", image: img.g1 },
] as const;

function BeyondDecember() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Year-round work"
        title="Carnival is one week. Culture is every day."
        intro="Beyond December, Seagull Band is a living cultural institution — teaching, training, employing artisans, and representing the coastal identity of Cross River State on stages around the world."
        image={img.about}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Innovation hub</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
            Five year-round initiatives.
          </h2>
          <p className="mt-6 text-foreground/75 leading-relaxed">A permanent museum, an international residency, a youth incubator, a touring exhibition and a sustainability lab — the architecture of Seagull beyond the parade.</p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hubs.map((h) => (
            <Link key={h.to} to={h.to} className="group relative overflow-hidden rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] hover:border-carnival transition">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={h.image} alt={h.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-crimson/80 via-crimson/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
                <span className="eyebrow !text-gold">{h.eyebrow}</span>
                <h3 className="mt-3 font-display text-3xl leading-tight">{h.title}</h3>
                <p className="mt-3 text-sm text-ivory/85 leading-relaxed">{h.body}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-gold">Explore <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="eyebrow">Our programmes</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
              Four pillars that carry the band through the year.
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {programmes.map((p) => (
              <article key={p.title} className="group relative rounded-sm border border-border/70 bg-white p-10 hover:border-carnival transition">
                <p.icon className="h-7 w-7 text-carnival" />
                <h3 className="mt-6 font-display text-3xl text-crimson">{p.title}</h3>
                <p className="mt-4 text-foreground/75 leading-relaxed">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src={img.stage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85 mix-blend-multiply" />
        <div className="relative mx-auto max-w-5xl px-6 py-24 md:py-32 text-center">
          <div className="eyebrow !text-gold">A cultural institution</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory leading-tight text-balance">
            Rooted in the coast. Present on the world stage.
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-ivory/85 leading-relaxed">
            From classrooms in Calabar to festivals abroad, Seagull's year-round work is what makes December possible — and what makes the culture last.
          </p>
          <Link to="/sponsorship" className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">
            Support the programmes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
