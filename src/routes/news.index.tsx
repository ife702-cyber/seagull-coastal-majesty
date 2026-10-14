import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { ArticleCard } from "@/components/site/ArticleCard";
import { img } from "@/assets/images";
import { Search } from "lucide-react";
import { categories, sortedArticles, years } from "@/content/articles";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/news" },
      { title: "News & Stories: Seagull Band" },
      {
        name: "description",
        content:
          "Procession announcements, costume reveals, academy updates and verified press coverage of Seagull Band at Carnival Calabar.",
      },
      { property: "og:title", content: "News & Stories: Seagull Band" },
      {
        property: "og:description",
        content: "Stories, announcements and press coverage from Seagull Band, Calabar.",
      },
      { property: "og:image", content: img.parade2026Eight },
      { name: "twitter:image", content: img.parade2026Eight },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/news" }],
  }),
  component: NewsArchive,
});

const PAGE_SIZE = 6;

function NewsArchive() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [year, setYear] = useState<string>("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedArticles.filter((a) => {
      const matchesCat = cat === "All" || a.category === cat;
      const matchesYear = year === "All" || new Date(a.date).getFullYear().toString() === year;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        (a.publication ?? "").toLowerCase().includes(q);
      return matchesCat && matchesYear && matchesQuery;
    });
  }, [query, cat, year]);

  const shown = filtered.slice(0, visible);

  const reset = (fn: () => void) => {
    fn();
    setVisible(PAGE_SIZE);
  };

  return (
    <PageShell>
      <PageHeader tone="ink"
        eyebrow="News & Stories"
        title="Seagull in the News."
        intro="Procession announcements, studio reports, community updates and verified press coverage, published as the season unfolds."
        image={img.parade2026Eight}
      />

      <section className="border-b border-border/60 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/75" />
            <input
              type="search"
              value={query}
              onChange={(e) => reset(() => setQuery(e.target.value))}
              placeholder="Search stories or publications"
              aria-label="Search articles"
              className="w-full rounded-full border border-border bg-ivory pl-12 pr-6 py-3 text-sm outline-none transition focus:border-crimson"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={year}
              onChange={(e) => reset(() => setYear(e.target.value))}
              aria-label="Filter by year"
              className="rounded-full border border-border bg-ivory px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-foreground/70 outline-none transition focus:border-crimson"
            >
              <option value="All">All years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-2">
              {["All", ...categories].map((c) => (
                <button
                  key={c}
                  onClick={() => reset(() => setCat(c))}
                  className={`rounded-full border px-5 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
                    cat === c
                      ? "border-crimson bg-crimson text-ivory"
                      : "border-border text-foreground/70 hover:border-crimson hover:text-crimson"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="eyebrow">
          {filtered.length} {filtered.length === 1 ? "story" : "stories"} · sorted by newest
        </div>

        {filtered.length === 0 ? (
          <p className="py-20 text-center text-foreground/75">
            No stories match that search. Try a different term, year or category.
          </p>
        ) : (
          <div className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((a, i) => (
              <ArticleCard key={a.slug} a={a} priority={i < 3} />
            ))}
          </div>
        )}

        {visible < filtered.length && (
          <div className="mt-20 text-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-full border border-crimson px-9 py-3 text-xs uppercase tracking-[0.25em] text-crimson transition hover:bg-crimson hover:text-ivory"
            >
              Load more stories
            </button>
          </div>
        )}

        <p className="mt-20 text-center text-xs text-foreground/75 max-w-2xl mx-auto leading-relaxed">
          Press coverage links to the original publisher. Seagull Band does not host or reproduce
          third-party articles.
        </p>
      </section>
    </PageShell>
  );
}
