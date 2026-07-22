import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { ArrowRight, Calendar } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Journal — Seagull Band" },
      { name: "description", content: "Dispatches from the Seagull atelier, rehearsals, and the boulevard. Announcements, editorial features, and press coverage for the 2026 Carnival Calabar season." },
      { property: "og:title", content: "Seagull Band — News & Journal" },
      { property: "og:description", content: "Dispatches from the atelier, rehearsals and the boulevard." },
      { property: "og:image", content: img.history },
      { name: "twitter:image", content: img.history },
    ],
  }),
  component: News,
});

const posts = [
  {
    date: "Nov 2026",
    tag: "Announcement",
    title: "Seagull unveils the 2026 procession: Rethinking Our Collective Destiny",
    excerpt: "The band's creative direction for the 2026 edition draws on unity and imagination, with five sections carrying the theme along the boulevard.",
    image: img.hero,
  },
  {
    date: "Oct 2026",
    tag: "Atelier",
    title: "Inside the feather room: crafting the 2026 frontline",
    excerpt: "A visit to the Seagull atelier as designers, feather-workers and beaders shape the season's signature silhouettes.",
    image: img.about,
  },
  {
    date: "Sep 2026",
    tag: "Community",
    title: "Cultural Academy welcomes its largest cohort yet",
    excerpt: "Ninety new students begin the year's programme in dance, drum and costume design across three Calabar campuses.",
    image: img.g4,
  },
  {
    date: "Jul 2026",
    tag: "Press",
    title: "Seagull featured in the international carnival review",
    excerpt: "A wide-ranging profile on the band's craft, leadership and place among the world's great carnival institutions.",
    image: img.g3,
  },
];

function News() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="News & Journal"
        title="Dispatches from the band."
        intro="Announcements, editorial features and press coverage — from the atelier to the boulevard."
        image={img.history}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        {/* Featured */}
        <article className="grid gap-10 md:grid-cols-12 items-center">
          <div className="md:col-span-7 relative overflow-hidden rounded-sm">
            <img src={posts[0].image} alt={posts[0].title} className="w-full aspect-[16/10] object-cover" />
          </div>
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 eyebrow">
              <Calendar className="h-3.5 w-3.5" /> {posts[0].date} · {posts[0].tag}
            </div>
            <h2 className="mt-5 font-display text-3xl md:text-5xl text-crimson leading-tight text-balance">
              {posts[0].title}
            </h2>
            <p className="mt-5 text-foreground/75 leading-relaxed">{posts[0].excerpt}</p>
            <Link to="/carnival-experience" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-carnival hover:text-crimson">
              Read the story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>

        <div className="mt-24 grid gap-10 md:grid-cols-3">
          {posts.slice(1).map((p) => (
            <article key={p.title} className="group">
              <div className="relative overflow-hidden rounded-sm">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full aspect-[4/3] object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-5 eyebrow flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5" /> {p.date} · {p.tag}
              </div>
              <h3 className="mt-3 font-display text-2xl text-crimson leading-snug">{p.title}</h3>
              <p className="mt-3 text-foreground/75 leading-relaxed text-sm">{p.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
