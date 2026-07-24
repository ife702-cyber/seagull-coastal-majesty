import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { ArrowRight, Calendar, Clock, GraduationCap, Landmark, Megaphone, Sparkles } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Journal — Seagull Band" },
      { name: "description", content: "Dispatches from the Seagull atelier, dry-run announcements, academy applications, museum updates and the 2026 Carnival Calabar countdown." },
      { property: "og:title", content: "Seagull Band — News & Journal" },
      { property: "og:description", content: "Announcements, editorial features and press from the atelier and the boulevard." },
      { property: "og:image", content: img.history },
      { name: "twitter:image", content: img.history },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: News,
});

const posts = [
  {
    date: "Nov 15, 2026",
    tag: "Announcement",
    readTime: "6 min read",
    title: "Seagull unveils the 2026 procession: Rethinking Our Collective Destiny",
    excerpt: "The band's creative direction for the 2026 edition draws on unity and imagination, with five sections carrying the theme along the boulevard.",
    image: img.hero,
    slug: "2026-procession",
  },
  {
    date: "Oct 22, 2026",
    tag: "Atelier",
    readTime: "8 min read",
    title: "Inside the feather room: crafting the 2026 frontline",
    excerpt: "A visit to the Seagull atelier as designers, feather-workers and beaders shape the season's signature silhouettes.",
    image: img.about,
    slug: "feather-room-2026",
  },
  {
    date: "Sep 30, 2026",
    tag: "Academy",
    readTime: "4 min read",
    title: "Cultural Academy welcomes its largest cohort yet",
    excerpt: "Ninety new students begin the year's programme in dance, drum and costume design across three Calabar campuses.",
    image: img.g4,
    slug: "academy-cohort",
  },
  {
    date: "Aug 12, 2026",
    tag: "Museum",
    readTime: "5 min read",
    title: "House of Culture breaks ground on the Calabar waterfront",
    excerpt: "The permanent home for Seagull's archives and living heritage moves from concept renders to construction site.",
    image: img.awards,
    slug: "museum-groundbreaking",
  },
  {
    date: "Jul 04, 2026",
    tag: "Press",
    readTime: "7 min read",
    title: "Seagull featured in the international carnival review",
    excerpt: "A wide-ranging profile on the band's craft, leadership and place among the world's great carnival institutions.",
    image: img.g3,
    slug: "international-review",
  },
  {
    date: "Jun 20, 2026",
    tag: "Dry Run",
    readTime: "3 min read",
    title: "First dry run of the season — Marian Road, 14 June",
    excerpt: "Frontline and mass sections meet for the season's opening rehearsal on the boulevard.",
    image: img.parade,
    slug: "dry-run-june",
  },
];

const events = [
  { date: "14 Jun 2026", label: "Season opening dry run", place: "Marian Road, Calabar" },
  { date: "22 Aug 2026", label: "Academy application deadline", place: "Online" },
  { date: "05 Sep 2026", label: "Costume unveiling — 2026 collection", place: "Seagull Atelier" },
  { date: "18 Oct 2026", label: "Public dry run & band showcase", place: "U.J. Esuene Stadium" },
  { date: "19 Dec 2026", label: "Carnival Calabar Boulevard Procession", place: "Calabar" },
];

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

function News() {
  const carnival = new Date("2026-12-19T09:00:00+01:00");
  const { days, hours, minutes, seconds } = useCountdown(carnival);

  return (
    <PageShell>
      <PageHeader
        eyebrow="News & Journal"
        title="Dispatches from the band."
        intro="Announcements, editorial features, dry-run schedules, academy news and museum updates — from the atelier to the boulevard."
        image={img.history}
      />

      {/* Countdown */}
      <section className="border-b border-border/60 bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-14 grid gap-8 md:grid-cols-2 items-center">
          <div>
            <div className="eyebrow !text-gold">Carnival Calabar 2026</div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl leading-tight">Countdown to the boulevard.</h2>
            <p className="mt-3 text-ivory/75 text-sm">19 December 2026 · Calabar, Cross River State.</p>
          </div>
          <div className="grid grid-cols-4 gap-3 md:gap-4">
            {[
              { v: days, l: "Days" },
              { v: hours, l: "Hours" },
              { v: minutes, l: "Minutes" },
              { v: seconds, l: "Seconds" },
            ].map((u) => (
              <div key={u.l} className="rounded-sm border border-gold/30 bg-ivory/5 backdrop-blur px-3 py-5 text-center">
                <div className="font-display text-4xl md:text-5xl text-gold tabular-nums">{String(u.v).padStart(2, "0")}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-ivory/70">{u.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured + posts */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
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
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-foreground/60"><Clock className="h-3.5 w-3.5" /> {posts[0].readTime}</div>
            <Link to="/carnival-experience" className="mt-6 flex items-center gap-2 text-sm font-medium text-carnival hover:text-crimson">
              Read the story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>

        <div className="mt-24 grid gap-10 md:grid-cols-3">
          {posts.slice(1).map((p) => (
            <article key={p.slug} className="group">
              <div className="relative overflow-hidden rounded-sm">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full aspect-[4/3] object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute top-4 left-4 rounded-full bg-ivory/95 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-crimson">{p.tag}</span>
              </div>
              <div className="mt-5 eyebrow flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5" /> {p.date} · {p.readTime}
              </div>
              <h3 className="mt-3 font-display text-2xl text-crimson leading-snug">{p.title}</h3>
              <p className="mt-3 text-foreground/75 leading-relaxed text-sm">{p.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Event calendar */}
      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="eyebrow">Event calendar</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson">Season 2026.</h2>
              <div className="mt-4 gold-line w-16" />
            </div>
            <p className="max-w-md text-foreground/70">Dry runs, showcases, applications and the boulevard procession — key dates for the 2026 season.</p>
          </div>
          <div className="mt-12 divide-y divide-border/70 border-t border-b border-border/70">
            {events.map((e) => (
              <div key={e.label} className="grid md:grid-cols-12 gap-4 py-6 items-center">
                <div className="md:col-span-3 font-display text-2xl text-crimson">{e.date}</div>
                <div className="md:col-span-6 text-foreground">{e.label}</div>
                <div className="md:col-span-3 text-sm text-foreground/60 md:text-right">{e.place}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Update columns */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-8 md:grid-cols-3">
        {[
          { icon: Megaphone, tag: "Dry Runs", title: "2026 rehearsal calendar published", body: "Six public dry-run dates announced across Calabar between June and November." },
          { icon: GraduationCap, tag: "Academy", title: "Applications open for Sept 2026 intake", body: "Dance, drum, and costume-design tracks. Scholarships available for Cross River residents." },
          { icon: Landmark, tag: "Museum", title: "House of Culture — construction diary", body: "Monthly updates from the waterfront site as the museum moves toward its 2027 opening." },
        ].map((c) => (
          <article key={c.title} className="rounded-sm border border-border/60 bg-card p-8">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-carnival/10 text-carnival"><c.icon className="h-4 w-4" /></div>
            <div className="mt-6 eyebrow">{c.tag}</div>
            <h3 className="mt-2 font-display text-2xl text-crimson leading-snug">{c.title}</h3>
            <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{c.body}</p>
            <Link to="/beyond-december" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-carnival hover:text-crimson">
              Learn more <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        ))}
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:pb-32">
        <div className="rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] p-10 md:p-14 text-center">
          <div className="inline-flex items-center gap-2 eyebrow"><Sparkles className="h-3.5 w-3.5" /> Journal</div>
          <h2 className="mt-4 font-display text-3xl md:text-4xl text-crimson leading-tight text-balance">
            Get dispatches from the atelier.
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-foreground/75">
            Monthly editorial letters — announcements, dry-run dates, and stories from the boulevard.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-8 mx-auto flex max-w-md flex-col sm:flex-row gap-3">
            <input type="email" placeholder="Your email" className="flex-1 rounded-full border border-border bg-ivory px-6 py-3 text-sm outline-none focus:border-crimson" />
            <button className="rounded-full bg-crimson px-8 py-3 text-sm font-medium text-ivory hover:bg-carnival transition">Subscribe</button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
