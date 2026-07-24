import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import {
  Users,
  Globe2,
  Tv,
  Plane,
  HeartHandshake,
  Leaf,
  Check,
  Minus,
  Download,
  Building2,
  Landmark,
  Quote,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/sponsorship")({
  head: () => ({
    meta: [
      { title: "Corporate Partnerships — Seagull Band" },
      { name: "description", content: "Partner with Seagull Band, one of Africa's leading cultural institutions. Sponsorship packages, ESG opportunities and brand activations at Calabar Carnival 2026." },
      { property: "og:title", content: "Corporate Partnerships — Seagull Band" },
      { property: "og:description", content: "Audience reach, media exposure, tourism impact and ESG opportunities for global partners." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
    ],
  }),
  component: Sponsorship,
});

const whyPillars = [
  { icon: Users, title: "Audience Reach", body: "500+ performers on the boulevard, 2M+ live spectators and an engaged diaspora audience across three continents." },
  { icon: Tv, title: "Media Exposure", body: "National broadcast, tier-1 press coverage and premium digital storytelling reaching an estimated 40M viewers annually." },
  { icon: Plane, title: "Tourism Impact", body: "A cornerstone of Cross River State's cultural tourism economy — driving flights, hospitality and hospitality spend." },
  { icon: HeartHandshake, title: "Community Development", body: "Year-round employment for hundreds of artisans, dancers and youth across our academies and ateliers." },
  { icon: Leaf, title: "ESG Opportunities", body: "Sustainability, cultural preservation and youth empowerment programmes aligned to global ESG frameworks." },
  { icon: Globe2, title: "Global Platform", body: "A cultural export from Nigeria to the world — from Lagos and Accra to London, Atlanta and beyond." },
];

const stats = [
  { top: "2M+", label: "Live boulevard audience" },
  { top: "40M", label: "Broadcast & digital reach" },
  { top: "500+", label: "Performers & artisans" },
  { top: "17 yrs", label: "Of cultural legacy" },
];

const packages = [
  { name: "Cultural Patron", price: "From ₦5M", color: "text-charcoal" },
  { name: "Section Sponsor", price: "From ₦25M", color: "text-crimson" },
  { name: "Headline Partner", price: "From ₦100M", color: "text-gold", featured: true },
];

const matrix: Array<{ feature: string; values: (boolean | string)[] }> = [
  { feature: "Logo on official band collateral", values: [true, true, true] },
  { feature: "Recognition on Seagull digital channels", values: ["Standard", "Enhanced", "Presenting"] },
  { feature: "Branded section within the procession", values: [false, true, true] },
  { feature: "Costume co-branding rights", values: [false, "Limited", "Full"] },
  { feature: "Broadcast mentions & press integration", values: [false, true, true] },
  { feature: "VIP viewing pavilion access", values: ["4 seats", "12 seats", "40 seats + private suite"] },
  { feature: "Atelier & backstage experiences", values: [false, "1 experience", "Bespoke programme"] },
  { feature: "Behind-the-scenes content package", values: [false, true, true] },
  { feature: "Year-round programme association", values: [true, true, "Named partnership"] },
  { feature: "Naming rights on cultural initiative", values: [false, false, true] },
];

const testimonials = [
  { quote: "Partnering with Seagull Band gave our brand an authenticity and scale no traditional media campaign could match. It is culture, and it is craft.", name: "Group Head, Marketing", org: "Leading Nigerian Bank" },
  { quote: "The professionalism of the Seagull team — from creative brief to activation — matched anything we've experienced with global cultural institutions.", name: "Regional Director", org: "Global Consumer Brand" },
  { quote: "Their commitment to community and sustainability made this an obvious ESG partnership for our foundation.", name: "Executive Trustee", org: "Corporate Foundation" },
];

const endorsements = [
  { name: "Cross River State Government", role: "Official cultural partner of Calabar Carnival" },
  { name: "Nigerian Tourism Development Authority", role: "Recognised cultural export of Nigeria" },
  { name: "Ministry of Culture & Tourism", role: "Endorsed heritage institution" },
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="h-5 w-5 text-carnival mx-auto" strokeWidth={2.5} />;
  if (v === false) return <Minus className="h-5 w-5 text-muted-foreground/40 mx-auto" />;
  return <span className="text-sm text-charcoal">{v}</span>;
}

function Sponsorship() {
  const [form, setForm] = useState({ name: "", company: "", email: "", tier: "Headline Partner", message: "" });
  const [museum, setMuseum] = useState({ name: "", email: "", amount: "", intent: "" });

  return (
    <PageShell>
      <PageHeader
        eyebrow="Corporate Partnerships"
        title="Align your brand with one of Africa's leading cultural institutions."
        intro="Seagull Band invites forward-thinking corporations, foundations and government partners to co-create the future of Calabar Carnival and our year-round cultural programme."
        image={img.parade}
      />

      {/* Impact stats */}
      <section className="mx-auto max-w-7xl px-6 pt-20 md:pt-28">
        <div className="grid gap-px bg-border/70 border border-border/70 rounded-sm overflow-hidden md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[color:var(--ivory-deep)] p-8 md:p-10">
              <div className="font-display text-4xl md:text-5xl text-crimson">{s.top}</div>
              <div className="mt-3 eyebrow">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why sponsor */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Why Sponsor Seagull</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-charcoal leading-tight">
            Six reasons the world's leading brands partner with us.
          </h2>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyPillars.map((p) => (
            <div key={p.title} className="group rounded-sm border border-border/70 bg-white p-8 transition-all hover:border-crimson/50 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-crimson/5 text-crimson">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-charcoal">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial image band */}
      <section className="relative h-[50vh] min-h-[420px] overflow-hidden">
        <img src={img.g3} alt="Seagull Band procession" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-center px-6 text-center">
          <div className="eyebrow text-gold">A Cultural Institution</div>
          <p className="mt-6 font-display text-3xl md:text-5xl text-ivory leading-tight">
            "Sponsoring Seagull is not sponsorship of an event. It is investment in a living cultural institution."
          </p>
        </div>
      </section>

      {/* Packages comparison */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Sponsorship Packages</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-charcoal">Choose your level of partnership.</h2>
          <p className="mt-4 text-muted-foreground">All packages are customisable. Contact our partnerships team to design a programme aligned with your brand objectives.</p>
        </div>

        {/* Desktop table */}
        <div className="mt-14 hidden md:block overflow-hidden rounded-sm border border-border/70">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/70 bg-[color:var(--ivory-deep)]">
                <th className="px-6 py-8 text-left align-bottom">
                  <div className="eyebrow">Benefits</div>
                </th>
                {packages.map((p) => (
                  <th key={p.name} className={`px-6 py-8 text-center align-bottom ${p.featured ? "bg-charcoal text-ivory" : ""}`}>
                    <div className={`eyebrow ${p.featured ? "text-gold" : ""}`}>{p.featured ? "Most Requested" : "Package"}</div>
                    <div className={`mt-3 font-display text-2xl ${p.featured ? "text-ivory" : p.color}`}>{p.name}</div>
                    <div className={`mt-2 text-sm ${p.featured ? "text-ivory/70" : "text-muted-foreground"}`}>{p.price}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, i) => (
                <tr key={row.feature} className={i % 2 === 0 ? "bg-white" : "bg-[color:var(--ivory-deep)]/50"}>
                  <td className="px-6 py-5 text-sm text-charcoal">{row.feature}</td>
                  {row.values.map((v, j) => (
                    <td key={j} className={`px-6 py-5 text-center ${packages[j].featured ? "bg-charcoal/[.03]" : ""}`}>
                      <Cell v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked */}
        <div className="mt-10 grid gap-6 md:hidden">
          {packages.map((p, idx) => (
            <div key={p.name} className={`rounded-sm border p-6 ${p.featured ? "bg-charcoal text-ivory border-charcoal" : "bg-white border-border/70"}`}>
              <div className={`eyebrow ${p.featured ? "text-gold" : ""}`}>{p.featured ? "Most Requested" : "Package"}</div>
              <div className={`mt-2 font-display text-2xl ${p.featured ? "text-ivory" : p.color}`}>{p.name}</div>
              <div className={`mt-1 text-sm ${p.featured ? "text-ivory/70" : "text-muted-foreground"}`}>{p.price}</div>
              <ul className="mt-6 space-y-3">
                {matrix.map((row) => (
                  <li key={row.feature} className="flex items-start gap-3 text-sm">
                    <span className="mt-1 shrink-0">
                      <Cell v={row.values[idx]} />
                    </span>
                    <span className={p.featured ? "text-ivory/90" : "text-charcoal"}>{row.feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 rounded-sm bg-crimson px-8 py-4 text-sm font-medium tracking-wide text-ivory transition hover:bg-crimson/90"
          >
            <Download className="h-4 w-4" /> Download Proposal (PDF)
          </a>
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 rounded-sm border border-charcoal px-8 py-4 text-sm font-medium tracking-wide text-charcoal transition hover:bg-charcoal hover:text-ivory"
          >
            Speak to Partnerships <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Endorsements */}
      <section className="border-y border-border/70 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="eyebrow text-center">Government & Institutional Endorsements</div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {endorsements.map((e) => (
              <div key={e.name} className="rounded-sm border border-border/70 bg-white p-8 text-center">
                <Landmark className="mx-auto h-8 w-8 text-crimson" />
                <div className="mt-5 font-display text-xl text-charcoal">{e.name}</div>
                <div className="mt-2 text-sm text-muted-foreground">{e.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Past Sponsor Voices</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-charcoal">A partnership our sponsors return to.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-sm border border-border/70 bg-white p-8">
              <Quote className="h-6 w-6 text-gold" />
              <blockquote className="mt-6 flex-1 font-display text-xl leading-snug text-charcoal">"{t.quote}"</blockquote>
              <figcaption className="mt-8 border-t border-border/70 pt-4">
                <div className="text-sm font-medium text-charcoal">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.org}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Inquiry form */}
      <section id="inquiry" className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-16 lg:grid-cols-2">
          <div>
            <div className="eyebrow text-gold">Sponsor Inquiry</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">Begin the conversation.</h2>
            <p className="mt-6 text-ivory/70 leading-relaxed max-w-md">
              Share a few details and our partnerships team will reach out within two business days with a bespoke proposal and downloadable deck.
            </p>
            <div className="mt-10 space-y-4 text-sm text-ivory/80">
              <div className="flex items-center gap-3"><Building2 className="h-4 w-4 text-gold" /> partnerships@seagullband.com</div>
              <div className="flex items-center gap-3"><Globe2 className="h-4 w-4 text-gold" /> Lagos · Calabar · London</div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); alert("Thank you — our partnerships team will be in touch."); }}
            className="grid gap-4"
          >
            <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-sm border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none" />
            <input required placeholder="Company / Organisation" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="rounded-sm border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none" />
            <input required type="email" placeholder="Corporate email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-sm border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none" />
            <select value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })}
              className="rounded-sm border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none">
              <option className="text-charcoal">Headline Partner</option>
              <option className="text-charcoal">Section Sponsor</option>
              <option className="text-charcoal">Cultural Patron</option>
              <option className="text-charcoal">Bespoke partnership</option>
            </select>
            <textarea rows={4} placeholder="Tell us about your objectives" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="rounded-sm border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none" />
            <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-8 py-4 text-sm font-medium tracking-wide text-charcoal transition hover:bg-gold/90">
              Request Proposal <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      {/* Museum donor form */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-2 items-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <img src={img.awards} alt="Sea Gull House of Culture & Museum" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-ivory">
              <div className="eyebrow text-gold">Founding Museum Donor</div>
              <div className="mt-3 font-display text-2xl md:text-3xl">Sea Gull House of Culture & Museum</div>
            </div>
          </div>
          <div>
            <div className="eyebrow">Legacy Giving</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-charcoal leading-tight">Become a Founding Donor.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              A rare opportunity to be inscribed on the founding donor wall of Nigeria's first carnival museum. Founding donors receive permanent recognition, private previews and lifetime programme access.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); alert("Thank you — a founding donor liaison will contact you personally."); }}
              className="mt-10 grid gap-4"
            >
              <input required placeholder="Full name (as it should appear on the donor wall)" value={museum.name} onChange={(e) => setMuseum({ ...museum, name: e.target.value })}
                className="rounded-sm border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:border-crimson focus:outline-none" />
              <input required type="email" placeholder="Email" value={museum.email} onChange={(e) => setMuseum({ ...museum, email: e.target.value })}
                className="rounded-sm border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:border-crimson focus:outline-none" />
              <select value={museum.amount} onChange={(e) => setMuseum({ ...museum, amount: e.target.value })}
                className="rounded-sm border border-border bg-white px-4 py-3 text-sm text-charcoal focus:border-crimson focus:outline-none">
                <option value="">Select contribution tier</option>
                <option>Patron — ₦10M</option>
                <option>Benefactor — ₦25M</option>
                <option>Founding Donor — ₦50M+</option>
                <option>Corporate Founding Partner — ₦100M+</option>
              </select>
              <textarea rows={3} placeholder="Dedication or intent (optional)" value={museum.intent} onChange={(e) => setMuseum({ ...museum, intent: e.target.value })}
                className="rounded-sm border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:border-crimson focus:outline-none" />
              <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-crimson px-8 py-4 text-sm font-medium tracking-wide text-ivory transition hover:bg-crimson/90">
                Pledge as Founding Donor <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
