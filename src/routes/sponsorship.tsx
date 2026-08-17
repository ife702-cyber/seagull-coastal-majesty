import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { submitSponsorshipInquiry } from "@/lib/sponsorship.functions";

import { PageShell, PageHeader } from "@/components/site/PageShell";
import { ProposalDialog } from "@/components/site/ProposalDialog";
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
  Building2,
  Landmark,
  Quote,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/sponsorship")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/sponsorship" },
      { title: "Corporate Partnerships: Seagull Band" },
      { name: "description", content: "Partner with Seagull Band, one of Africa's leading cultural institutions. Sponsorship packages, ESG opportunities and brand activations at Calabar Carnival." },
      { property: "og:title", content: "Corporate Partnerships: Seagull Band" },
      { property: "og:description", content: "Audience reach, media exposure, tourism impact and ESG opportunities for global partners." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/sponsorship" }],
  }),
  component: Sponsorship,
});

const whyPillars = [
  { icon: Users, title: "Audience Reach", body: "500+ performers on the parade, 2M+ live spectators and an engaged diaspora audience across three continents." },
  { icon: Tv, title: "Media Exposure", body: "National broadcast, tier-1 press coverage and premium digital storytelling reaching an estimated 40M viewers annually." },
  { icon: Plane, title: "Tourism Impact", body: "A cornerstone of Cross River State's cultural tourism economy, driving flights, hospitality and hospitality spend." },
  { icon: HeartHandshake, title: "Community Development", body: "Year-round employment for hundreds of artisans, dancers and youth across our academies and studios." },
  { icon: Leaf, title: "ESG Opportunities", body: "Sustainability, cultural preservation and youth empowerment programmes aligned to global ESG frameworks." },
  { icon: Globe2, title: "Global Platform", body: "A cultural export from Nigeria to the world, from Lagos and Accra to London, Atlanta and beyond." },
];

const stats = [
  { top: "2M+", label: "Live parade audience" },
  { top: "40M", label: "Broadcast & digital reach" },
  { top: "500+", label: "Performers & artisans" },
  { top: "20+ yrs", label: "Of cultural legacy" },
];

const packages = [
  { name: "Bronze Partner", color: "text-charcoal" },
  { name: "Silver Partner", color: "text-carnival" },
  { name: "Gold Partner", color: "text-crimson", featured: true },
  { name: "Platinum Partner", color: "text-crimson" },
];

const matrix: Array<{ feature: string; values: (boolean | string)[] }> = [
  { feature: "Brand Visibility", values: ["Basic", "Enhanced", "Prominent", "Premier"] },
  { feature: "Website Recognition", values: ["Logo listing", "Dedicated profile", "Featured placement", "Permanent partner wall"] },
  { feature: "Social Media Exposure", values: ["Mentions", "Shared posts", "Campaign features", "Dedicated content series"] },
  { feature: "Event Branding", values: ["Programme inclusion", "On-site signage", "Co-branded stage", "Title presentation"] },
  { feature: "Community Impact", values: ["Supported", "Recognised", "Named programme", "Founding partnership"] },
];

const testimonials = [
  { quote: "Partnering with Seagull Band gave our brand an authenticity and scale no traditional media campaign could match. It is culture, and it is craft.", name: "Group Head, Marketing", org: "Leading Nigerian Bank" },
  { quote: "The professionalism of the Seagull team, from creative brief to activation, matched anything we've experienced with global cultural institutions.", name: "Regional Director", org: "Global Consumer Brand" },
  { quote: "Their commitment to community and sustainability made this an obvious ESG partnership for our foundation.", name: "Executive Trustee", org: "Corporate Foundation" },
];

const endorsements = [
  { name: "Cross River State Government", role: "Official cultural partner of Calabar Carnival" },
  { name: "Nigerian Tourism Development Authority", role: "Recognised cultural export of Nigeria" },
  { name: "Ministry of Culture & Tourism", role: "Endorsed heritage institution" },
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="h-5 w-5 text-carnival mx-auto" strokeWidth={2.5} />;
  if (v === false) return <Minus className="h-5 w-5 text-charcoal/75 mx-auto" />;
  return <span className="text-sm text-charcoal">{v}</span>;
}

function Sponsorship() {
  const [form, setForm] = useState({ name: "", company: "", email: "", tier: "Platinum Partner", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [proposalsOpen, setProposalsOpen] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submitInquiry = useServerFn(submitSponsorshipInquiry);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);
    setError(null);
    try {
      await submitInquiry({ data: { ...form, tier: form.tier as never } });
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please try again or email info@seagullband.org.",
      );
    } finally {
      setSubmitting(false);
    }
  }


  return (
    <PageShell>
      <PageHeader
        eyebrow="Strategic Partnerships"
        title="Partner with a living cultural institution."
        intro="Sea Gull Band is one of Africa's foremost carnival institutions. We invite corporations, foundations and government agencies to join us as strategic partners in preserving, producing and exporting Calabar's cultural heritage to the world."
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
              <p className="mt-3 text-sm leading-relaxed text-charcoal">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial image band */}
      <section className="relative h-[50vh] min-h-[420px] overflow-hidden">
        <img src={img.g3} alt="Seagull Band procession" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85" />
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-center px-6 text-center">
          <div className="eyebrow !text-gold">A Cultural Institution</div>
          <p className="mt-6 font-display text-3xl md:text-5xl text-ivory leading-tight">
            "Sponsoring Seagull is not sponsorship of an event. It is investment in a living cultural institution."
          </p>
        </div>
      </section>

      {/* Packages comparison */}
      <section id="packages" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Sponsorship Tiers</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-charcoal">Choose your level of partnership.</h2>
          <p className="mt-4 text-charcoal">
            Each tier is designed to deliver meaningful brand value and community impact. All sponsorship packages can be customised to suit each partner's objectives.
          </p>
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
                  <th key={p.name} className={`px-6 py-8 text-center align-bottom ${p.featured ? "bg-crimson text-ivory" : ""}`}>
                    <div className={`eyebrow ${p.featured ? "!text-gold" : ""}`}>{p.featured ? "Most Requested" : "Tier"}</div>
                    <div className={`mt-3 font-display text-2xl ${p.featured ? "text-ivory" : p.color}`}>{p.name}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, i) => (
                <tr key={row.feature} className={i % 2 === 0 ? "bg-white" : "bg-[color:var(--ivory-deep)]/50"}>
                  <td className="px-6 py-5 text-sm text-charcoal font-medium">{row.feature}</td>
                  {row.values.map((v, j) => (
                    <td key={j} className={`px-6 py-5 text-center ${packages[j].featured ? "bg-crimson/[.04]" : ""}`}>
                      <Cell v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: full-width brochure cards with a vertical benefit checklist */}
        <div className="mt-10 flex flex-col gap-8 md:hidden">
          {packages.map((p, idx) => (
            <article
              key={p.name}
              className={`w-full rounded-sm border px-6 py-8 text-left ${
                p.featured ? "bg-crimson text-ivory border-crimson" : "bg-white border-border/70"
              }`}
            >
              <div className={`eyebrow ${p.featured ? "!text-gold" : ""}`}>
                {p.featured ? "Most Requested" : "Sponsorship Tier"}
              </div>
              <h3 className={`mt-3 font-display text-3xl leading-tight ${p.featured ? "text-ivory" : p.color}`}>
                {p.name}
              </h3>
              <div className={`mt-6 h-px w-full ${p.featured ? "bg-gold/40" : "bg-border/70"}`} />
              <ul className="mt-6 flex flex-col gap-5">
                {matrix.map((row) => (
                  <li key={row.feature} className="flex items-start gap-3">
                    <Check
                      className={`mt-1 h-4 w-4 shrink-0 ${p.featured ? "text-gold" : "text-carnival"}`}
                      strokeWidth={2.5}
                    />
                    <div className="min-w-0">
                      <div
                        className={`text-[0.95rem] font-medium leading-snug ${
                          p.featured ? "text-ivory" : "text-charcoal"
                        }`}
                      >
                        {row.feature}
                      </div>
                      <div
                        className={`mt-1 text-sm leading-relaxed ${
                          p.featured ? "text-ivory/80" : "text-charcoal/70"
                        }`}
                      >
                        {typeof row.values[idx] === "string" ? row.values[idx] : "Included"}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setProposalsOpen(true)}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 px-6 py-4 text-xs uppercase tracking-[0.2em] font-medium transition ${
                  p.featured
                    ? "bg-gold text-crimson hover:bg-ivory"
                    : "bg-crimson text-ivory hover:bg-gold hover:text-crimson"
                }`}
              >
                Request this package <ArrowRight className="h-4 w-4" />
              </button>

            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            type="button"
            onClick={() => setProposalsOpen(true)}
            className="inline-flex items-center gap-2 bg-crimson px-8 py-4 text-sm tracking-widest uppercase font-medium text-ivory transition hover:bg-gold hover:text-crimson"
          >
            Request a Sponsorship Proposal <ArrowRight className="h-4 w-4" />
          </button>

          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 border border-crimson px-8 py-4 text-sm tracking-widest uppercase font-medium text-crimson transition hover:bg-crimson hover:text-ivory"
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
                <div className="mt-2 text-sm text-charcoal">{e.role}</div>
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
                <div className="text-xs text-charcoal">{t.org}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Inquiry form */}
      <section id="inquiry" className="bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-16 lg:grid-cols-2">
          <div>
            <div className="eyebrow !text-gold">Sponsor Inquiry</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-ivory">Begin the conversation.</h2>
            <p className="mt-6 text-ivory/90 leading-relaxed max-w-md">
              Share a few details and our partnerships team will reach out within two business days with a bespoke proposal tailored to your objectives.
            </p>
            <div className="mt-10 space-y-4 text-sm text-ivory/90">
              <div className="flex items-center gap-3"><Building2 className="h-4 w-4 text-gold" /> info@seagullband.org</div>
              <div className="flex items-center gap-3"><Globe2 className="h-4 w-4 text-gold" /> Lagos · Calabar · London</div>
            </div>
          </div>

          {submitted ? (
            <div className="rounded-sm border border-gold/40 bg-ivory/[0.06] backdrop-blur-sm p-10 text-center">
              <div className="eyebrow !text-gold">Request received</div>
              <h3 className="mt-4 font-display text-3xl text-ivory">Thank you, {form.name.split(" ")[0] || "partner"}.</h3>
              <p className="mt-4 text-ivory/90 leading-relaxed">
                A confirmation has been sent to {form.email}, and our partnerships team has been notified.
                They will follow up with the full sponsorship proposal shortly.
              </p>
            </div>
          ) : (
          <form
            onSubmit={handleSubmit}
            className="grid gap-4 rounded-sm border border-gold/40 bg-ivory/[0.06] backdrop-blur-sm p-8"
          >
            <input required aria-label="Full name" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
            <input required aria-label="Company or organisation" placeholder="Company / Organisation" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input" />
            <input required type="email" aria-label="Corporate email" placeholder="Corporate email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
            <select aria-label="Sponsorship tier" value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })} className="input">
              <option className="text-charcoal">Platinum Partner</option>
              <option className="text-charcoal">Gold Partner</option>
              <option className="text-charcoal">Silver Partner</option>
              <option className="text-charcoal">Bronze Partner</option>
              <option className="text-charcoal">Custom partnership</option>
            </select>
            <textarea rows={4} aria-label="Your objectives" placeholder="Tell us about your objectives" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input" />
            {error && <p role="alert" className="text-sm text-gold">{error}</p>}
            <button type="submit" disabled={submitting} className="mt-2 inline-flex items-center justify-center gap-2 bg-gold px-8 py-4 text-sm tracking-widest uppercase font-medium text-crimson transition hover:bg-ivory disabled:opacity-60 disabled:cursor-not-allowed">
              {submitting ? "Sending your request..." : (<>Request a Sponsorship Proposal <ArrowRight className="h-4 w-4" /></>)}
            </button>
          </form>
          )}

        </div>
      </section>

      <ProposalDialog open={proposalsOpen} onOpenChange={setProposalsOpen} />
    </PageShell>

  );
}
