import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { Plane, Calendar, FileText, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/beyond/siarp")({
  head: () => ({
    meta: [
      { title: "S.I.A.R.P. — Seagull International Artists Residency Programme" },
      { name: "description", content: "A six-week residency in Calabar for international artists working across costume, choreography, film, sound and craft." },
      { property: "og:title", content: "Seagull International Artists Residency Programme" },
      { property: "og:description", content: "Residency overview, application process, calendar and artist opportunities." },
      { property: "og:image", content: img.about },
      { name: "twitter:image", content: img.about },
    ],
  }),
  component: SIARP,
});

const steps = [
  { n: "01", title: "Open Call", body: "Applications open annually in March. Portfolio, statement of intent and two references." },
  { n: "02", title: "Curatorial Review", body: "A panel of Seagull artistic directors and guest curators shortlists twelve artists." },
  { n: "03", title: "Residency", body: "Six weeks in Calabar — studio, stipend, mentorship, and access to the Seagull atelier." },
  { n: "04", title: "Public Showing", body: "Works are presented during Carnival Calabar and toured with our exhibition programme." },
];

const calendar = [
  { month: "March", event: "Open call launches" },
  { month: "May", event: "Shortlist announced" },
  { month: "Sept – Oct", event: "Residency in Calabar" },
  { month: "December", event: "Carnival showing" },
];

const opportunities = ["Studio + accommodation", "Monthly stipend", "Atelier access & craft mentors", "Public exhibition at Carnival", "Touring exhibition inclusion", "Documentary film feature"];

function SIARP() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Beyond December · Residency"
        title="Six weeks on the coast. A lifetime in the work."
        intro="S.I.A.R.P. brings twelve international artists to Calabar each year to live, make and show alongside the Seagull atelier — costume, choreography, film, sound and craft."
        image={img.about}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">Overview</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">A residency shaped by the sea and the street.</h2>
          <p className="mt-6 text-foreground/75 leading-relaxed">Selected artists are hosted for six weeks in Calabar with dedicated studio space, a monthly stipend and unrestricted access to the Seagull atelier — feather-workers, beaders, tailors, choreographers.</p>
          <p className="mt-4 text-foreground/75 leading-relaxed">Work made in residence is shown during Carnival Calabar and travels with our touring exhibition through Lagos, Abuja, Accra, London and Atlanta.</p>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {opportunities.map((o) => (
              <div key={o} className="flex items-start gap-3 rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] p-6">
                <CheckCircle2 className="h-5 w-5 text-carnival shrink-0 mt-0.5" />
                <span className="text-foreground/80">{o}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="eyebrow">Application process</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">Four steps from portfolio to platform.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <article key={s.n} className="relative rounded-sm border border-border/70 bg-white p-8">
                <div className="font-display text-5xl text-gold/60">{s.n}</div>
                <h3 className="mt-4 font-display text-2xl text-crimson">{s.title}</h3>
                <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{s.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-3 rounded-full bg-crimson px-7 py-3 text-sm text-ivory hover:bg-carnival transition"><FileText className="h-4 w-4" /> Start application</button>
            <button className="inline-flex items-center gap-3 rounded-full border border-crimson/40 px-7 py-3 text-sm text-crimson hover:bg-crimson hover:text-ivory transition">Download prospectus</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-12 lg:grid-cols-2 items-start">
        <div>
          <div className="eyebrow">Calendar</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">The residency year.</h2>
          <ul className="mt-10 divide-y divide-border/70 border-y border-border/70">
            {calendar.map((c) => (
              <li key={c.month} className="flex items-center justify-between gap-6 py-6">
                <div className="flex items-center gap-4">
                  <Calendar className="h-5 w-5 text-carnival" />
                  <span className="font-display text-2xl text-crimson">{c.month}</span>
                </div>
                <span className="text-sm text-foreground/70">{c.event}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <img src={img.leader} alt="" className="h-full w-full object-cover object-[center_20%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-crimson/70 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-ivory">
            <Sparkles className="h-5 w-5 text-gold" />
            <p className="mt-3 font-display text-2xl leading-tight">"The most generous studio I've ever worked in — the coast writes back to you."</p>
            <p className="mt-3 text-sm text-ivory/70">— 2025 Resident, Accra</p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src={img.parade} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85 mix-blend-multiply" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <Plane className="h-6 w-6 text-gold mx-auto" />
          <h2 className="mt-6 font-display text-4xl md:text-5xl text-ivory">Twelve artists. One coastline.</h2>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">Enquire about the next cohort <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </PageShell>
  );
}
