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
          <div className="eyebrow">Our programmes</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
            Four pillars that carry the band through the year.
          </h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {programmes.map((p) => (
            <article key={p.title} className="group relative rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] p-10 hover:border-carnival transition">
              <p.icon className="h-7 w-7 text-carnival" />
              <h3 className="mt-6 font-display text-3xl text-crimson">{p.title}</h3>
              <p className="mt-4 text-foreground/75 leading-relaxed">{p.body}</p>
            </article>
          ))}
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
