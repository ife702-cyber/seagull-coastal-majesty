import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import {
  Check,
  Sparkles,
  Palette,
  HandHeart,
  Globe2,
  Calendar,
  MessageCircle,
  ChevronDown,
  Quote,
  ShieldCheck,
  Music2,
} from "lucide-react";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Membership — Join Seagull Band 2026" },
      { name: "description", content: "Become a Dancer, Designer, Volunteer or Diaspora Member. Register, pick your costume size, view rehearsals and pay securely with Paystack or Flutterwave." },
      { property: "og:title", content: "Join Seagull Band — Membership 2026" },
      { property: "og:description", content: "Four ways to belong to Africa's leading carnival band." },
      { property: "og:image", content: img.g1 },
      { name: "twitter:image", content: img.g1 },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Membership,
});

const WHATSAPP_URL = "https://chat.whatsapp.com/seagullband";

type CategoryKey = "dancer" | "designer" | "volunteer" | "diaspora";

const categories: {
  key: CategoryKey;
  name: string;
  tag: string;
  icon: typeof Sparkles;
  fee: string;
  feeNote: string;
  image: string;
  perks: string[];
}[] = [
  {
    key: "dancer",
    name: "Dancer",
    tag: "Walk the boulevard",
    icon: Sparkles,
    fee: "₦185,000",
    feeNote: "Full costume + rehearsals included",
    image: img.g1,
    perks: [
      "Official 2026 costume in your section",
      "All rehearsals & technical run-throughs",
      "Road-march refreshments & security",
      "Digital souvenir kit + certificate",
    ],
  },
  {
    key: "designer",
    name: "Designer",
    tag: "Craft the collection",
    icon: Palette,
    fee: "By application",
    feeNote: "Portfolio review — no membership fee",
    image: img.g4,
    perks: [
      "Atelier studio access & materials budget",
      "Credit in the season lookbook",
      "Mentorship from the design directorate",
      "Priority commissions for 2027 season",
    ],
  },
  {
    key: "volunteer",
    name: "Volunteer",
    tag: "Move the machine",
    icon: HandHeart,
    fee: "₦15,000",
    feeNote: "Covers uniform & logistics",
    image: img.parade,
    perks: [
      "Operations, hospitality or medical squad",
      "Backstage & marshalling access",
      "Team meals during carnival week",
      "Reference letter on completion",
    ],
  },
  {
    key: "diaspora",
    name: "Diaspora Member",
    tag: "From anywhere in the world",
    icon: Globe2,
    fee: "$450",
    feeNote: "Includes concierge & airport transfer",
    image: img.about,
    perks: [
      "Priority frontline costume slot",
      "Calabar concierge & hotel guidance",
      "Airport pickup during carnival week",
      "Private welcome dinner with leadership",
    ],
  },
];

const sizes = ["XS", "S", "M", "L", "XL", "XXL", "Custom"] as const;

const rehearsals = [
  { date: "Sat · Sep 12", time: "4:00 – 7:00 PM", type: "Open Call", venue: "Cultural Centre, Calabar" },
  { date: "Sat · Oct 03", time: "4:00 – 7:00 PM", type: "Section Rehearsal", venue: "Cultural Centre, Calabar" },
  { date: "Sun · Oct 25", time: "3:00 – 6:00 PM", type: "Choreography Lock", venue: "Millennium Park" },
  { date: "Sat · Nov 14", time: "4:00 – 8:00 PM", type: "Costume Fitting", venue: "Seagull Atelier" },
  { date: "Sat · Dec 05", time: "6:00 – 9:00 PM", type: "Full Dress Run", venue: "Calabar Stadium" },
  { date: "Sat · Dec 26", time: "12:00 PM", type: "Boulevard Procession", venue: "Mary Slessor Ave." },
];

const faqs = [
  {
    q: "How is my payment secured?",
    a: "All payments are processed through Paystack or Flutterwave over TLS. Seagull Band never sees or stores your card details, and every transaction returns a receipt to your email.",
  },
  {
    q: "Do I have to live in Calabar?",
    a: "No. Dancers travel in from across Nigeria and abroad every year. Diaspora members receive concierge support, hotel guidance and airport transfer during carnival week.",
  },
  {
    q: "What if my costume size changes?",
    a: "Fittings happen in November. Minor adjustments are made on-site by the atelier at no extra cost. Custom sizing is available on request during registration.",
  },
  {
    q: "Are rehearsals mandatory?",
    a: "We require at least four rehearsals for Dancers and the full Dress Run in December. Volunteers attend an orientation and one operations rehearsal.",
  },
  {
    q: "Can I get a refund?",
    a: "Registration fees are refundable up to 30 days before the boulevard procession, less a small processing fee. After that, membership converts to a credit toward the following season.",
  },
];

const testimonials = [
  {
    quote: "Walking with Seagull was the most electric week of my life. The costume, the crowd, the discipline of the rehearsals — everything felt world-class.",
    name: "Amaka Obi",
    role: "Dancer · 2024, 2025",
    image: img.g2,
  },
  {
    quote: "I flew in from London and Seagull handled everything — airport pickup, hotel, fittings. I only had to show up and shine on Mary Slessor Avenue.",
    name: "Kelechi Umeh",
    role: "Diaspora Member · 2025",
    image: img.g3,
  },
  {
    quote: "As a young designer, the atelier gave me a mentor and a real budget. My beading work was on the frontline costume last year.",
    name: "Bassey Effiom",
    role: "Designer · 2025",
    image: img.g4,
  },
];

function Membership() {
  const [category, setCategory] = useState<CategoryKey>("dancer");
  const [size, setSize] = useState<(typeof sizes)[number]>("M");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selected = useMemo(() => categories.find((c) => c.key === category)!, [category]);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Membership 2026"
        title="Belong to the band."
        intro="Four ways to walk with Seagull — as a Dancer, Designer, Volunteer or Diaspora Member. Register, choose your costume size, secure your place."
        image={img.g1}
      />

      {/* Trust strip */}
      <div className="border-y border-border/60 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs tracking-widest uppercase text-foreground/60">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-carnival" /> Secure Paystack Checkout</span>
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-carnival" /> Flutterwave Verified</span>
          <span className="inline-flex items-center gap-2"><Music2 className="h-4 w-4 text-carnival" /> 500+ Members Strong</span>
        </div>
      </div>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <div className="eyebrow">Choose your path</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Membership categories.</h2>
          <p className="mt-4 text-foreground/70">Every category is a different way to shape carnival — on the street, in the atelier, backstage, or from across the world.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const active = c.key === category;
            return (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`group relative overflow-hidden rounded-sm border text-left transition ${
                  active ? "border-carnival ring-2 ring-carnival/40" : "border-border/70 hover:border-carnival"
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson/90 via-crimson/20 to-transparent" />
                  <div className="absolute top-4 left-4 grid h-10 w-10 place-items-center rounded-full bg-ivory/90 text-crimson">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <div className="text-[10px] tracking-widest uppercase text-gold">{c.tag}</div>
                    <div className="mt-1 font-display text-3xl leading-tight">{c.name}</div>
                    <div className="mt-2 text-sm text-ivory/85">{c.fee}</div>
                  </div>
                </div>
                <div className="p-5 bg-ivory">
                  <ul className="space-y-1.5">
                    {c.perks.slice(0, 2).map((p) => (
                      <li key={p} className="flex gap-2 text-xs text-foreground/75">
                        <Check className="h-3.5 w-3.5 text-carnival mt-0.5 shrink-0" /> {p}
                      </li>
                    ))}
                  </ul>
                  <div className={`mt-4 text-xs tracking-widest uppercase ${active ? "text-carnival" : "text-foreground/50"}`}>
                    {active ? "Selected" : "Select"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Registration form + summary */}
      <section id="register" className="bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="eyebrow !text-gold">Registration</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-ivory leading-tight">Reserve your place for 2026.</h2>
            <p className="mt-4 text-ivory/80 max-w-xl">You&apos;re registering as a <span className="text-gold">{selected.name}</span>. Complete the form to lock in your costume size and rehearsal seat.</p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-10 grid gap-5 md:grid-cols-2"
            >
              <Field label="Full name" required>
                <input type="text" required maxLength={100} className="input" placeholder="Ada Effiom" />
              </Field>
              <Field label="Email" required>
                <input type="email" required maxLength={255} className="input" placeholder="you@email.com" />
              </Field>
              <Field label="Phone (WhatsApp preferred)" required>
                <input type="tel" required maxLength={30} className="input" placeholder="+234 800 000 0000" />
              </Field>
              <Field label="City & Country" required>
                <input type="text" required maxLength={100} className="input" placeholder="Calabar, Nigeria" />
              </Field>

              <Field label="Membership category" required>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryKey)}
                  className="input"
                >
                  {categories.map((c) => (
                    <option key={c.key} value={c.key}>{c.name}</option>
                  ))}
                </select>
              </Field>

              <Field label="Costume size" required>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 text-xs tracking-widest uppercase border transition ${
                        size === s
                          ? "bg-gold text-crimson border-gold"
                          : "border-ivory/40 text-ivory/80 hover:border-gold hover:text-gold"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Field>

              <div className="md:col-span-2">
                <Field label="Anything we should know? (allergies, dietary, accessibility)">
                  <textarea rows={3} maxLength={500} className="input resize-none" placeholder="Optional notes for the atelier & operations team" />
                </Field>
              </div>

              <label className="md:col-span-2 flex items-start gap-3 text-sm text-ivory/80">
                <input type="checkbox" required className="mt-1 h-4 w-4 accent-gold" />
                <span>I agree to Seagull Band&apos;s membership terms, rehearsal commitment and code of conduct.</span>
              </label>

              <div className="md:col-span-2 mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 bg-[#00C3F7] text-crimson px-6 py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory transition"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-crimson text-[#00C3F7] font-bold text-[11px]">P</span>
                  Pay with Paystack
                </button>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 bg-[#F5A623] text-crimson px-6 py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory transition"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-crimson text-[#F5A623] font-bold text-[11px]">F</span>
                  Pay with Flutterwave
                </button>
              </div>
              <p className="md:col-span-2 text-[11px] text-ivory/60">
                Secure checkout in ₦, $ and £ · Instant email receipt · 30-day money-back guarantee
              </p>
            </form>
          </div>

          {/* Summary card */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-sm border border-ivory/25 bg-ivory/[0.06] backdrop-blur-sm p-8">
              <div className="eyebrow !text-gold">Your membership</div>
              <div className="mt-3 flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/60 text-gold">
                  <selected.icon className="h-6 w-6" />
                </span>
                <div>
                  <div className="font-display text-3xl text-ivory">{selected.name}</div>
                  <div className="text-xs tracking-widest uppercase text-ivory/60">{selected.tag}</div>
                </div>
              </div>

              <div className="mt-8 flex items-baseline justify-between border-b border-ivory/20 pb-4">
                <span className="text-ivory/70 text-sm">Membership fee</span>
                <span className="font-display text-3xl text-gold">{selected.fee}</span>
              </div>
              <div className="mt-2 text-xs text-ivory/60">{selected.feeNote}</div>

              <ul className="mt-6 space-y-3">
                {selected.perks.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-ivory/85">
                    <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center justify-between text-sm">
                <span className="text-ivory/70">Costume size</span>
                <span className="text-gold tracking-widest">{size}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Rehearsal calendar */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="eyebrow">Rehearsals</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">The road to December.</h2>
            <p className="mt-4 text-foreground/70">Six mandatory milestones from open call to the boulevard procession.</p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-carnival hover:text-crimson"
          >
            <Calendar className="h-4 w-4" /> Add to calendar
          </a>
        </div>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {rehearsals.map((r) => (
            <div key={r.date + r.type} className="grid grid-cols-12 gap-4 py-5 items-center hover:bg-[color:var(--ivory-deep)] px-2 transition">
              <div className="col-span-4 md:col-span-3 font-display text-xl text-crimson">{r.date}</div>
              <div className="col-span-4 md:col-span-2 text-sm text-foreground/70">{r.time}</div>
              <div className="col-span-4 md:col-span-3 text-sm tracking-widest uppercase text-carnival">{r.type}</div>
              <div className="hidden md:block md:col-span-4 text-sm text-foreground/70">{r.venue}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="eyebrow">Voices of the band</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Members on their season.</h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="group relative overflow-hidden rounded-sm border border-border/60 bg-ivory">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={t.image} alt={t.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson/85 via-crimson/10 to-transparent" />
                  <Quote className="absolute top-5 right-5 h-8 w-8 text-gold/80" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <blockquote className="font-display text-lg leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                    <div className="mt-4 text-[11px] tracking-widest uppercase text-gold">{t.name}</div>
                    <div className="text-xs text-ivory/75">{t.role}</div>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-28">
        <div className="text-center">
          <div className="eyebrow">Questions</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Frequently asked.</h2>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const open = openFaq === i;
            return (
              <button
                key={f.q}
                onClick={() => setOpenFaq(open ? null : i)}
                className="w-full py-6 text-left"
              >
                <div className="flex items-center justify-between gap-6">
                  <span className="font-display text-xl md:text-2xl text-crimson">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 text-carnival shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                </div>
                {open && (
                  <p className="mt-4 text-foreground/75 leading-relaxed max-w-3xl reveal">{f.a}</p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden">
        <img src={img.parade} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 md:py-32 text-center text-ivory">
          <div className="eyebrow !text-gold">The band awaits</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-tight text-balance">
            Register now — join us on the boulevard.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-ivory/85">
            Complete registration in under three minutes. Pay securely with Paystack or Flutterwave, then join our WhatsApp community for updates.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#register"
              className="inline-flex items-center gap-2 bg-gold text-crimson px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory transition"
            >
              Register now
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory hover:text-crimson transition"
            >
              <MessageCircle className="h-4 w-4" /> Join WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 text-sm font-medium shadow-2xl hover:scale-105 transition"
        aria-label="Join Seagull Band on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" /> WhatsApp
      </a>
    </PageShell>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] tracking-widest uppercase text-ivory/70 mb-2">
        {label}{required && <span className="text-gold"> *</span>}
      </span>
      {children}
    </label>
  );
}
