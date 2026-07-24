import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { Building2, Landmark, Users, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/beyond/house-of-culture")({
  head: () => ({
    meta: [
      { title: "Seagull House of Culture & Museum — Beyond December" },
      { name: "description", content: "A permanent home for Cross River's carnival heritage — galleries, archives, a donor wall and a virtual museum preview." },
      { property: "og:title", content: "Seagull House of Culture & Museum" },
      { property: "og:description", content: "Concept renders, donor wall and virtual museum preview." },
      { property: "og:image", content: img.stage },
      { name: "twitter:image", content: img.stage },
    ],
  }),
  component: HouseOfCulture,
});

const renders = [
  { title: "The Grand Atrium", body: "A double-height entry hall in coral stone and ivory, framed by a suspended feather installation.", image: img.stage },
  { title: "Heritage Galleries", body: "Rotating exhibits tracing two decades of Seagull costumes, choreography and cultural memory.", image: img.history },
  { title: "The Atelier Wing", body: "Working studios open to the public — feather-workers, beaders and tailors in residence.", image: img.parade },
];

const donors = ["Founding Patron", "Cultural Circle", "Atelier Circle", "Coastal Circle", "Community Circle", "Friends of Seagull"];

function HouseOfCulture() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Beyond December · Flagship"
        title="A permanent home for the coastal story."
        intro="The Seagull House of Culture & Museum will anchor Calabar's carnival heritage — a living institution of galleries, archives, ateliers and public programming."
        image={img.stage}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Concept renders</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">Three volumes. One coastal vision.</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {renders.map((r) => (
            <article key={r.title} className="group overflow-hidden rounded-sm border border-border/70 bg-[color:var(--ivory-deep)]">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={r.image} alt={r.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8">
                <Building2 className="h-6 w-6 text-carnival" />
                <h3 className="mt-4 font-display text-2xl text-crimson">{r.title}</h3>
                <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{r.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-16 lg:grid-cols-2 items-start">
          <div>
            <div className="eyebrow">Virtual museum</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">Step inside before the doors open.</h2>
            <p className="mt-6 text-foreground/75 leading-relaxed">A first-look immersive walkthrough lets patrons, students and diaspora audiences explore the future galleries from anywhere in the world.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="inline-flex items-center gap-3 rounded-full bg-crimson px-7 py-3 text-sm text-ivory hover:bg-carnival transition">Launch preview <ArrowRight className="h-4 w-4" /></button>
              <Link to="/sponsorship" className="inline-flex items-center gap-3 rounded-full border border-crimson/40 px-7 py-3 text-sm text-crimson hover:bg-crimson hover:text-ivory transition">Become a founding patron</Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border">
            <img src={img.awards} alt="Virtual museum preview" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-crimson/20 mix-blend-multiply" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-ivory">
              <span className="eyebrow !text-gold">360° Preview</span>
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Donor wall</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">Names carved into the coast.</h2>
          <p className="mt-6 text-foreground/75 leading-relaxed">Every gift is inscribed on the founding donor wall of the atrium — from individual friends to founding patrons.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {donors.map((d) => (
            <div key={d} className="flex items-center gap-4 rounded-sm border border-border/70 bg-white p-6">
              <Landmark className="h-5 w-5 text-carnival" />
              <div>
                <div className="font-display text-xl text-crimson">{d}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-foreground/50 mt-1">Reserved</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src={img.parade} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85 mix-blend-multiply" />
        <div className="relative mx-auto max-w-5xl px-6 py-24 md:py-32 text-center">
          <div className="eyebrow !text-gold">Future plans</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory leading-tight text-balance">Groundbreaking 2027. Doors open 2029.</h2>
          <p className="mt-6 max-w-2xl mx-auto text-ivory/85 leading-relaxed">A five-year build phased around research, community consultation and craft. Partner with us to shape what stands.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/sponsorship" className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">Fund the build <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/beyond-december" className="inline-flex items-center gap-3 rounded-full border border-ivory/40 px-8 py-4 text-sm text-ivory hover:bg-ivory hover:text-crimson transition"><Users className="h-4 w-4" /> All programmes</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
