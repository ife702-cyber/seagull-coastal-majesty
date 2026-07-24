import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { X, Download, Play, Instagram, Youtube, Film, FileText, Image as ImageIcon, Package, Users, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media Centre — Seagull Band" },
      { name: "description", content: "Filterable photo galleries, a 4K video library, social reels and downloadable press resources from Seagull Band." },
      { property: "og:title", content: "Media Centre — Seagull Band" },
      { property: "og:description", content: "Photos, films, reels and press resources — the Seagull archive, in one place." },
      { property: "og:image", content: img.parade },
      { name: "twitter:image", content: img.parade },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: MediaCentre,
});

type Category = "All" | "Backstage" | "Parade" | "Awards" | "Costumes" | "Drone";
type Year = "All" | "2025" | "2024" | "2023";
type Theme = "All" | "Coastal Majesty" | "Rethinking Our Collective Destiny" | "Africa: The Ultimate Frontier";

type Photo = {
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
  year: Exclude<Year, "All">;
  theme: Exclude<Theme, "All">;
  span?: string;
};

const photos: Photo[] = [
  { src: img.hero, alt: "Frontline procession", category: "Parade", year: "2025", theme: "Coastal Majesty", span: "row-span-2" },
  { src: img.parade, alt: "Boulevard at dusk", category: "Drone", year: "2025", theme: "Coastal Majesty" },
  { src: img.g1, alt: "Dancer mid-performance", category: "Costumes", year: "2025", theme: "Coastal Majesty", span: "row-span-2" },
  { src: img.g2, alt: "Costume detail", category: "Costumes", year: "2025", theme: "Coastal Majesty" },
  { src: img.g3, alt: "Group of performers", category: "Parade", year: "2025", theme: "Coastal Majesty" },
  { src: img.g4, alt: "Solo performer portrait", category: "Backstage", year: "2025", theme: "Coastal Majesty", span: "row-span-2" },
  { src: img.about, alt: "Portrait in headdress", category: "Backstage", year: "2024", theme: "Rethinking Our Collective Destiny" },
  { src: img.stage, alt: "On stage with the Senator", category: "Awards", year: "2024", theme: "Rethinking Our Collective Destiny" },
  { src: img.awards, alt: "Throne portrait — awards night", category: "Awards", year: "2023", theme: "Africa: The Ultimate Frontier" },
  { src: img.history, alt: "Archival procession", category: "Parade", year: "2023", theme: "Africa: The Ultimate Frontier" },
  { src: img.leader, alt: "Senator in feathered headdress", category: "Backstage", year: "2024", theme: "Rethinking Our Collective Destiny", span: "row-span-2" },
];

const categories: Category[] = ["All", "Backstage", "Parade", "Awards", "Costumes", "Drone"];
const years: Year[] = ["All", "2025", "2024", "2023"];
const themes: Theme[] = ["All", "Coastal Majesty", "Rethinking Our Collective Destiny", "Africa: The Ultimate Frontier"];

const videos = [
  { title: "Coastal Majesty — 4K Highlight Film", duration: "3:42", year: "2025", poster: img.hero, kind: "Film" as const },
  { title: "Behind the Feather Room", duration: "5:18", year: "2025", poster: img.g4, kind: "Documentary" as const },
  { title: "Drone Over the Boulevard", duration: "2:04", year: "2025", poster: img.parade, kind: "Drone" as const },
  { title: "Rethinking Our Collective Destiny — Teaser", duration: "1:12", year: "2026", poster: img.g1, kind: "Teaser" as const },
];

const socials = [
  { platform: "Instagram", handle: "@seagullband — Reel", poster: img.g2, icon: Instagram },
  { platform: "TikTok", handle: "@seagullband — Frontline", poster: img.g3, icon: Film },
  { platform: "YouTube", handle: "Seagull Band — Film", poster: img.stage, icon: Youtube },
  { platform: "Instagram", handle: "@seagullband — Atelier", poster: img.about, icon: Instagram },
];

const resources = [
  { icon: ImageIcon, title: "Official Logos", desc: "Primary, monochrome and reversed marks in SVG, PNG and EPS.", size: "12 MB · ZIP" },
  { icon: ImageIcon, title: "High-Resolution Images", desc: "Editorial-approved 300dpi photography for print and digital.", size: "480 MB · ZIP" },
  { icon: FileText, title: "Fact Sheet", desc: "Band history, leadership, statistics and current-season summary.", size: "1.2 MB · PDF" },
  { icon: Package, title: "Press Kit", desc: "Bios, boilerplate copy, quotes and a curated image selection.", size: "68 MB · ZIP" },
  { icon: Users, title: "Sponsor Resources", desc: "Partnership deck, brand guidelines and co-branding lockups.", size: "22 MB · ZIP" },
];

function MediaCentre() {
  const [category, setCategory] = useState<Category>("All");
  const [year, setYear] = useState<Year>("All");
  const [theme, setTheme] = useState<Theme>("All");
  const [open, setOpen] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      photos.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          (year === "All" || p.year === year) &&
          (theme === "All" || p.theme === theme)
      ),
    [category, year, theme]
  );

  return (
    <PageShell>
      <PageHeader
        eyebrow="Media Centre"
        title="The Seagull archive."
        intro="Filterable photography, a 4K video library, social reels and press-ready resources — one home for every image and every story."
        image={img.parade}
      />

      {/* Photo library */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="eyebrow">Photography</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Filter the archive.</h2>
          </div>
          <div className="text-sm text-foreground/60">{filtered.length} images</div>
        </div>

        <div className="mt-10 space-y-4">
          <FilterRow label="Category" options={categories} value={category} onChange={(v) => setCategory(v as Category)} />
          <FilterRow label="Year" options={years} value={year} onChange={(v) => setYear(v as Year)} />
          <FilterRow label="Theme" options={themes} value={theme} onChange={(v) => setTheme(v as Theme)} />
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 text-center text-foreground/60 font-display text-2xl">No images match this combination.</div>
        ) : (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
            {filtered.map((p, i) => (
              <button
                key={`${p.src}-${i}`}
                onClick={() => setOpen(i)}
                className={`group relative overflow-hidden rounded-sm ${p.span ?? ""}`}
              >
                <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-crimson/0 group-hover:bg-crimson/40 transition duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition">
                  <div className="text-ivory text-xs tracking-wide">{p.year} · {p.category}</div>
                  <div className="text-ivory/90 text-[11px]">{p.alt}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 4K Video library */}
      <section className="bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Video Library</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">4K films & documentaries.</h2>
              <p className="mt-4 max-w-xl text-foreground/70">Cinematic captures from the boulevard, the atelier and the sky — all mastered in 4K.</p>
            </div>
            <span className="inline-flex items-center gap-2 border border-gold px-3 py-1 text-xs tracking-widest uppercase text-crimson">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Ultra HD 4K
            </span>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {videos.map((v) => (
              <article key={v.title} className="group relative overflow-hidden rounded-sm border border-border/60 bg-ivory">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={v.poster} alt={v.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson/85 via-crimson/20 to-transparent" />
                  <div className="absolute top-4 left-4 text-[10px] tracking-widest uppercase text-ivory bg-crimson/70 px-2 py-1">{v.kind} · {v.year}</div>
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-ivory/90 text-crimson shadow-2xl transition group-hover:scale-110">
                      <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                    <div className="font-display text-xl leading-snug">{v.title}</div>
                    <div className="mt-1 text-xs text-ivory/80">{v.duration}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Social reels */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <div className="eyebrow">Social</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Reels, shorts & vertical film.</h2>
          <p className="mt-4 text-foreground/70">Embeds from Instagram, TikTok and YouTube — the boulevard in your pocket.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {socials.map((s) => (
            <a
              key={s.handle}
              href="#"
              className="group relative block overflow-hidden rounded-sm border border-border/60 bg-ivory aspect-[9/16]"
            >
              <img src={s.poster} alt={s.handle} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-crimson/90 via-crimson/30 to-transparent" />
              <div className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-crimson">
                <s.icon className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                <div className="text-[10px] tracking-widest uppercase text-gold">{s.platform}</div>
                <div className="mt-1 font-display text-lg leading-tight">{s.handle}</div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs text-ivory/85">
                  Watch <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Downloadable resources */}
      <section className="bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="eyebrow !text-gold">Press & Resources</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-ivory leading-tight">Everything, in one download.</h2>
            <p className="mt-4 text-ivory/80">Official assets for editorial, broadcast and partnership use. For custom requests, contact our press office.</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((r) => (
              <div key={r.title} className="group relative overflow-hidden border border-ivory/20 bg-ivory/[0.04] p-8 backdrop-blur-sm hover:border-gold transition">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/60 text-gold">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] tracking-widest uppercase text-ivory/60">{r.size}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-ivory">{r.title}</h3>
                <p className="mt-2 text-sm text-ivory/75 leading-relaxed">{r.desc}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm text-gold hover:text-ivory">
                  <Download className="h-4 w-4" /> Download
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {open !== null && filtered[open] && (
        <div
          className="fixed inset-0 z-[100] bg-crimson/95 backdrop-blur-sm flex items-center justify-center p-6 reveal"
          onClick={() => setOpen(null)}
        >
          <button
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full border border-ivory/40 text-ivory hover:bg-ivory hover:text-crimson transition"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-6xl">
            <img src={filtered[open].src} alt={filtered[open].alt} className="max-h-[85vh] max-w-full object-contain rounded-sm shadow-2xl" />
            <figcaption className="mt-4 text-center text-ivory/85 text-sm tracking-wide">
              {filtered[open].year} · {filtered[open].category} — {filtered[open].alt}
            </figcaption>
          </figure>
        </div>
      )}
    </PageShell>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-[11px] tracking-widest uppercase text-foreground/50 w-20">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o === value;
          return (
            <button
              key={o}
              onClick={() => onChange(o)}
              className={`px-4 py-1.5 text-xs tracking-wide rounded-full border transition ${
                active
                  ? "bg-crimson text-ivory border-crimson"
                  : "bg-transparent text-foreground/70 border-border hover:border-crimson hover:text-crimson"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
