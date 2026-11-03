import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { MEMBERSHIP_LABEL } from "@/content/membership";
import { ArrowRight, Sparkles, Music, Crown, Flame } from "lucide-react";

export const Route = createFileRoute("/carnival-experience")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/carnival-experience" },
      { title: "Carnival Experience: Seagull Band" },
      { name: "description", content: "Inside Seagull Band's Carnival Calabar experience: the 2026 theme Rethinking Our Collective Destiny, costume studios, choreography, and the road march that turns Calabar into Africa's Biggest Street Party." },
      { property: "og:title", content: "Carnival Experience: Seagull Band" },
      { property: "og:description", content: "The 2026 theme, the costumes, the choreography, and the road march." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/carnival-experience" }],
  }),
  component: CarnivalExperience,
});

const pillars = [
  { icon: Sparkles, title: "The Theme", body: "Each carnival, Seagull interprets the year's official theme through a bold visual language. 2026 brings Rethinking Our Collective Destiny, a meditation on unity and imagination." },
  { icon: Crown, title: "The Costumes", body: "Months of design, feather-work, beading and tailoring in the Seagull studio. Every silhouette is drawn to move, catch light, and read from across the parade." },
  { icon: Music, title: "The Choreography", body: `${MEMBERSHIP_LABEL} performers rehearsed into a single, breathing formation. Sections rotate, solos ignite, and the whole band moves as one on the 12-kilometre route.` },
  { icon: Flame, title: "The Road March", body: "December in Calabar. Africa's Biggest Street Party. Seagull takes the parade in crimson and gold, an unforgettable, cinematic procession." },
];

function CarnivalExperience() {
  return (
    <PageShell>
      <PageHeader tone="sunset"
        eyebrow="Carnival Calabar"
        title="A carnival, staged as a story."
        intro="From studio to parade, the Seagull Carnival Experience is a year-long crescendo. This is how the 2026 theme, Rethinking Our Collective Destiny, is being brought to life."
        image={img.parade}
      />

      {/* 2026 THEME */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 items-start">
          <div className="md:col-span-5">
            <div className="eyebrow">2026 Theme</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
              Rethinking Our Collective Destiny.
            </h2>
            <div className="mt-4 gold-line w-24" />
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg leading-relaxed text-foreground/80">
            <p>
              The 2026 edition invites Cross River, and the world, to imagine what comes next. Seagull answers with a procession built around unity, courage, and the quiet grandeur of the coast.
            </p>
            <p>
              Expect sculptural silhouettes, layered feather-work, and a colour story that moves from deep crimson through ivory and gold, a portrait of a people reaching, together, for the horizon.
            </p>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="eyebrow">Four movements</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
              How the experience is built.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <article key={p.title} className="group rounded-sm border border-border/70 bg-background p-8 hover:border-carnival hover:shadow-elegant transition" style={{ boxShadow: undefined }}>
                <p.icon className="h-6 w-6 text-carnival" />
                <h3 className="mt-6 font-display text-2xl text-crimson">{p.title}</h3>
                <p className="mt-3 text-foreground/75 leading-relaxed text-sm">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CINEMATIC BANNER */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img src={img.parade2026Four} alt="Seagull Band on parade" className="absolute inset-0 h-full w-full object-cover ken-burns" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(15,30,45,0.4) 0%, rgba(15,30,45,0.75) 100%)" }} />
        <div className="relative z-10 h-full flex items-end px-6 md:px-16 pb-16">
          <div className="max-w-3xl">
            <div className="eyebrow !text-gold">On the parade</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory leading-tight text-balance">
              Twelve kilometres. Five thousand performers. One breath.
            </h2>
            <Link to="/performances" className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">
              Signature performances <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24 md:py-32 text-center">
        <div className="eyebrow">Witness it</div>
        <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-tight text-balance">
          Join us on the parade this December.
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/join" className="inline-flex items-center gap-3 rounded-full bg-carnival px-8 py-4 text-sm font-medium text-ivory hover:bg-crimson transition">
            Join the Band <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/sponsorship" className="inline-flex items-center gap-3 rounded-full border border-crimson/30 px-8 py-4 text-sm font-medium text-crimson hover:bg-crimson hover:text-ivory transition">
            Become a sponsor
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
