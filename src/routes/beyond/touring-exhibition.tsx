import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { MapPin, Calendar, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/beyond/touring-exhibition")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/beyond/touring-exhibition" },
      { title: "Touring Exhibition, Seagull Beyond December" },
      { name: "description", content: "Seagull's touring exhibition of costume, photography and film, Lagos, Abuja, Accra, London and Atlanta." },
      { property: "og:title", content: "Seagull Touring Exhibition" },
      { property: "og:description", content: "Five cities. One coastal story. Book an inquiry." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/beyond/touring-exhibition" }],
  }),
  component: Touring,
});

const cities = [
  { city: "Lagos", venue: "TBD · Lagos Island", window: "Feb 2026", status: "Confirmed" },
  { city: "Abuja", venue: "National Museum Annex", window: "Apr 2026", status: "Confirmed" },
  { city: "Accra", venue: "Nubuke Foundation", window: "Jun 2026", status: "In planning" },
  { city: "London", venue: "Somerset House · East Wing", window: "Sept 2026", status: "In planning" },
  { city: "Atlanta", venue: "High Museum · Special Exhibitions", window: "Nov 2026", status: "In discussion" },
];

function Touring() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <PageHeader
        eyebrow="Beyond December · Touring"
        title="Five cities. One coastal story."
        intro="A curated touring exhibition of Seagull costumes, archival photography, documentary film and immersive rooms, travelling through 2026."
        image={img.parade}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">2026 tour</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">Upcoming stops.</h2>
        </div>
        <ul className="mt-14 divide-y divide-border/70 border-y border-border/70">
          {cities.map((c) => (
            <li key={c.city} className="grid gap-4 md:grid-cols-12 items-center py-8">
              <div className="md:col-span-3 flex items-center gap-3">
                <MapPin className="h-5 w-5 text-carnival" />
                <span className="font-display text-3xl text-crimson">{c.city}</span>
              </div>
              <div className="md:col-span-5 text-foreground/75">{c.venue}</div>
              <div className="md:col-span-2 flex items-center gap-2 text-sm text-foreground/70"><Calendar className="h-4 w-4" /> {c.window}</div>
              <div className="md:col-span-2 text-xs uppercase tracking-[0.2em] text-gold">{c.status}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
          <div className="eyebrow">Booking inquiry</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">Host the exhibition.</h2>
          <p className="mt-6 text-foreground/75 leading-relaxed">Museums, festivals and cultural institutions are invited to enquire about additional 2026–2027 dates.</p>

          {sent ? (
            <div className="mt-10 rounded-sm border border-carnival bg-white p-8 text-crimson">
              <div className="font-display text-2xl">Thank you.</div>
              <p className="mt-2 text-sm text-foreground/70">Our touring team will respond within five business days.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="mt-10 grid gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <input required placeholder="Institution" className="rounded-sm border border-border bg-white px-5 py-4 text-sm focus:border-crimson outline-none" />
                <input required placeholder="Contact name" className="rounded-sm border border-border bg-white px-5 py-4 text-sm focus:border-crimson outline-none" />
                <input required type="email" placeholder="Email" className="rounded-sm border border-border bg-white px-5 py-4 text-sm focus:border-crimson outline-none" />
                <input placeholder="City" className="rounded-sm border border-border bg-white px-5 py-4 text-sm focus:border-crimson outline-none" />
              </div>
              <input placeholder="Preferred window (e.g. Autumn 2026)" className="rounded-sm border border-border bg-white px-5 py-4 text-sm focus:border-crimson outline-none" />
              <textarea rows={5} placeholder="Venue, footprint, notes" className="rounded-sm border border-border bg-white px-5 py-4 text-sm focus:border-crimson outline-none" />
              <button className="inline-flex items-center justify-center gap-3 rounded-full bg-crimson px-7 py-4 text-sm text-ivory hover:bg-carnival transition">
                Submit inquiry <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}
