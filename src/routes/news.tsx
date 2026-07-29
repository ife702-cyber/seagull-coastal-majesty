import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { ArrowUpRight, Calendar, Newspaper, Search } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "Sea Gull in the News: Press & Coverage" },
      {
        name: "description",
        content:
          "Verified press coverage of Seagull Band from Punch Newspapers, BusinessDay, the Cross River State Government and the official Carnival Calabar website.",
      },
      { property: "og:title", content: "Sea Gull in the News" },
      {
        property: "og:description",
        content: "Verified articles and official announcements about Seagull Band and Carnival Calabar.",
      },
      { property: "og:image", content: img.history },
      { name: "twitter:image", content: img.history },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: News,
});

type Article = {
  title: string;
  publication: string;
  date: string;
  category: "Awards" | "Culture" | "Carnival" | "Official News";
  summary: string;
  url: string;
  image?: string;
};

const articles: Article[] = [
  {
    title: "Seagull Band on the official Carnival Calabar website",
    publication: "Carnival Calabar Official Website",
    date: "Official source",
    category: "Official News",
    summary:
      "The Cross River State Government's official Carnival Calabar portal maintains a dedicated profile for Seagull Band among the festival's competing bands. It sets out the band's place within the official parade structure and its participation in the annual festival.",
    url: "https://www.carnival.crossriverstate.gov.ng/carnival/seagull/",
    image: img.hero,
  },
  {
    title: "Calabar Carnival: Ita-Giwa's band celebrates victory",
    publication: "Punch Newspapers",
    date: "2016",
    category: "Awards",
    summary:
      "Punch reports on Seagull Band, led by Senator Florence Ita-Giwa, marking its victory at the 2016 Carnival Calabar. The article covers the celebration that followed the band's win and the reception given to its performers.",
    url: "https://punchng.com/calabar-carnival-ita-giwas-band-celebrates-victory/",
    image: img.awards,
  },
  {
    title: "Calas Vegas wins 2024 Carnival Calabar",
    publication: "Cross River State Government",
    date: "2024",
    category: "Carnival",
    summary:
      "The state government's official news service publishes the results of the 2024 Carnival Calabar grand parade. It names the winning band and lists the placements across the competing bands of that year's festival.",
    url: "https://news.crossriverstate.gov.ng/calasvegas-wins-2024-carnival-calabar/",
    image: img.parade,
  },
  {
    title: "Carnival Calabar: enthralling peak wrap-up of the 2025 Nigerian tourism calendar",
    publication: "BusinessDay",
    date: "2025",
    category: "Culture",
    summary:
      "BusinessDay reviews Carnival Calabar as the closing highlight of Nigeria's 2025 tourism calendar. The feature looks at the scale of the street parade, its cultural weight and its place in the country's festival economy.",
    url: "https://businessday.ng/life-arts/article/carnival-calabar-enthralling-peak-wrap-up-of-2025-nigerian-tourism-calendar/",
    image: img.g3,
  },
  {
    title:
      "Africa Calas Vegas wins Carnival Calabar a third time in a row as Rivers, Calabar South and Freedom band shine at 20th festival parade",
    publication: "Cross River State Government",
    date: "2025",
    category: "Official News",
    summary:
      "The official state news service reports the results of the 20th Carnival Calabar festival parade. It records the winning band's third consecutive victory alongside the other bands recognised at the 2025 edition.",
    url: "https://news.crossriverstate.gov.ng/africa-calas-vegas-wins-carnival-calabar-3rd-time-in-a-row-as-rivers-calabar-south-freedom-band-shine-at-20th-festival-parade/",
    image: img.gLineup,
  },
];

const categories = ["All", "Awards", "Culture", "Carnival", "Official News"] as const;

function News() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCat = active === "All" || a.category === active;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.publication.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, active]);

  const [featured, ...rest] = filtered;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Press & Coverage"
        title="Sea Gull in the News."
        intro="Verified reporting and official announcements about Seagull Band and Carnival Calabar, linked directly to their original publishers."
        image={img.history}
      />

      {/* Search & filters */}
      <section className="border-b border-border/60 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles or publications"
              aria-label="Search articles"
              className="w-full rounded-full border border-border bg-ivory pl-12 pr-6 py-3 text-sm outline-none transition focus:border-crimson"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-5 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
                  active === c
                    ? "border-crimson bg-crimson text-ivory"
                    : "border-border text-foreground/70 hover:border-crimson hover:text-crimson"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        {filtered.length === 0 && (
          <p className="text-center text-foreground/60 py-16">
            No articles match that search. Try a different term or category.
          </p>
        )}

        {featured && (
          <article className="group grid gap-10 md:grid-cols-12 items-center">
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="md:col-span-7 relative overflow-hidden rounded-sm bg-[color:var(--ivory-deep)]"
            >
              {featured.image ? (
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full aspect-[16/10] object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="grid aspect-[16/10] w-full place-items-center text-foreground/30">
                  <Newspaper className="h-10 w-10" />
                </div>
              )}
            </a>
            <div className="md:col-span-5">
              <div className="flex flex-wrap items-center gap-3 eyebrow">
                <span className="rounded-full border border-carnival/40 px-3 py-1 text-[10px] text-carnival">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5" /> {featured.date}
                </span>
              </div>
              <h2 className="mt-5 font-display text-3xl md:text-4xl text-crimson leading-tight text-balance">
                {featured.title}
              </h2>
              <div className="mt-3 text-xs uppercase tracking-[0.25em] text-foreground/55">
                {featured.publication}
              </div>
              <p className="mt-5 text-foreground/75 leading-relaxed">{featured.summary}</p>
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3 text-sm font-medium text-ivory transition hover:bg-carnival"
              >
                Read Full Article <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="mt-24 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <article
                key={a.url}
                className="group flex flex-col rounded-sm border border-border/60 bg-card overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-lg"
              >
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="relative block overflow-hidden">
                  {a.image ? (
                    <img
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid aspect-[4/3] w-full place-items-center bg-[color:var(--ivory-deep)] text-foreground/30">
                      <Newspaper className="h-8 w-8" />
                    </div>
                  )}
                  <span className="absolute top-4 left-4 rounded-full bg-ivory/95 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-crimson">
                    {a.category}
                  </span>
                </a>
                <div className="flex flex-1 flex-col p-7">
                  <div className="eyebrow flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" /> {a.date}
                  </div>
                  <h3 className="mt-3 font-display text-2xl text-crimson leading-snug">{a.title}</h3>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.25em] text-foreground/55">
                    {a.publication}
                  </div>
                  <p className="mt-4 text-sm text-foreground/70 leading-relaxed">{a.summary}</p>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-crimson px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-crimson transition hover:bg-crimson hover:text-ivory"
                  >
                    Read Full Article <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-20 text-center text-xs text-foreground/50 max-w-2xl mx-auto leading-relaxed">
          All coverage links to the original publisher. Seagull Band does not host or reproduce third-party
          articles.
        </p>
      </section>
    </PageShell>
  );
}
