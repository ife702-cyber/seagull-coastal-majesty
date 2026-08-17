import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Users,
  Calendar,
  Sparkles,
  Award,
  HeartHandshake,
  Globe2,
  MapPin,
  Trophy,
  Play,
  Mail,
} from "lucide-react";
import { recentPressNews, formatPressDate, officialChannels } from "@/content/pressNews";

import { img } from "@/assets/images";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { CountUp, useInView } from "@/components/site/CountUp";
import { CarnivalCountdown } from "@/components/site/Countdown";
import {
  ThisWeekSection,
  FeaturedRotator,
  SpotlightsSection,
  SeagullExperience,
} from "@/components/site/LivingSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/" },
      { title: "Seagull Band: Leading Africa's Biggest Street Party Since 2004" },
      {
        name: "description",
        content:
          "For over 20 years, Seagull Band has led the Calabar Carnival. 500+ members, award-winning performances, and a cultural legacy reaching millions.",
      },
      { property: "og:title", content: "Seagull Band: Africa's Biggest Street Party" },
      {
        property: "og:description",
        content:
          "Two decades of cultural excellence. Join the band, sponsor the movement, or witness the 2026 procession, Rethinking Our Collective Destiny.",
      },
      { property: "og:image", content: img.hero },
      { name: "twitter:image", content: img.hero },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Seagull Band",
          alternateName: "Sea Gull Band",
          url: "https://seagullband.org/",
          logo: "https://seagullband.org/favicon.png",
          foundingDate: "2004",
          description:
            "One of the leading bands of Carnival Calabar, founded in 2004 by Senator Florence Ita-Giwa.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Calabar",
            addressRegion: "Cross River State",
            addressCountry: "NG",
          },
          email: "info@seagullband.org",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          events.map((e) => ({
            "@context": "https://schema.org",
            "@type": "Event",
            name: e.title,
            startDate: new Date(`${e.date} 00:00:00 GMT+0100`).toISOString().slice(0, 10),
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: {
              "@type": "Place",
              name: e.place,
              address: {
                "@type": "PostalAddress",
                streetAddress: e.place,
                addressLocality: "Calabar",
                addressRegion: "Cross River State",
                addressCountry: "NG",
              },
            },
            organizer: { "@type": "Organization", name: "Seagull Band", url: "https://seagullband.org/" },
            url: "https://seagullband.org/",
          }))
        ),
      },
    ],
  }),
  component: Home,
});

// ---- HERO looping media (cinematic crossfade slideshow acts as background video) ----
const heroFrames = [img.hero, img.parade, img.g1, img.g3, img.g4, img.about];

function HeroMedia() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroFrames.length), 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {heroFrames.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
            i === idx ? "opacity-100 ken-burns" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

const heroStats = [
  { value: 2004, suffix: "", label: "Founded", icon: Calendar },
  { value: 20, suffix: "+", label: "Years of Excellence", icon: Sparkles },
  { value: 500, suffix: "+", label: "Band Members", icon: Users },
  { value: 0, suffix: "", label: "Reached Through Carnival", icon: Globe2, static: "Millions" },
];

const quickFacts = [
  { value: "2004", label: "Founded", icon: Calendar },
  { value: "500+", label: "Members", icon: Users },
  { value: "Calabar, Cross River State, Nigeria", label: "Location", icon: MapPin, wide: true },
  { value: "20+", label: "Years of Carnival Excellence", icon: Sparkles },
];

const whyPillars = [
  {
    icon: Trophy,
    title: "Founding Carnival Band",
    body: "Present at the beginning of Carnival Calabar and central to its rise into Africa's Biggest Street Party.",
  },
  {
    icon: Award,
    title: "Award-Winning Performances",
    body: "Repeatedly recognised for creative direction, costume craft, choreography and parade presence.",
  },
  {
    icon: HeartHandshake,
    title: "Community Impact",
    body: "Year-round programmes in education, artisan livelihoods, and youth mentorship across Cross River State.",
  },
  {
    icon: Globe2,
    title: "Global Cultural Vision",
    body: "Delegations, exhibitions and appearances that carry the coastal spirit of Calabar to the world stage.",
  },
];

const pastThemes = [
  {
    year: "2026",
    title: "Rethinking Our Collective Destiny",
    tone: "current",
    description:
      "A forward-looking theme focused on shaping the future of Carnival Calabar through culture, innovation, unity, and sustainable tourism.",
  },
  {
    year: "2025",
    title: "Traces of Time",
    tone: "past",
    description:
      "Celebrating the 20th Anniversary of Carnival Calabar by honoring two decades of history, cultural excellence, creativity, and growth.",
  },
  {
    year: "2024",
    title: "Our Shared Prosperity",
    tone: "past",
    description:
      "Emphasizing collective growth, economic development, tourism, and the shared success of the people of Cross River State.",
  },
  {
    year: "2023",
    title: "Season of Sweetness",
    tone: "past",
    description:
      "Celebrating hope, peace, hospitality, resilience, and the joy of experiencing Carnival Calabar together.",
  },
  {
    year: "2022",
    title: "Agro-Industrialisation",
    tone: "past",
    description:
      "Highlighting agriculture, industrial development, innovation, youth empowerment, and economic transformation in Cross River State.",
  },
];
const newsPreview = recentPressNews().slice(0, 3);


const events = [
  { date: "Dec 27, 2026", title: "Carnival Calabar Grand Parade", place: "Mary Slessor Ave, Calabar" },
  { date: "Dec 20, 2026", title: "Seagull Preview Night", place: "Cultural Centre, Calabar" },
  { date: "Nov 15, 2026", title: "Studio Open Studio", place: "Seagull Studio, Calabar" },
];

const sponsors = [
  "Cross River State",
  "Ministry of Culture",
  "Calabar Carnival Commission",
  "Tinapa Resort",
  "Marina Resort",
  "Channels TV",
  "AIT",
  "Silverbird",
  "MTN Nigeria",
  "Guinness",
];

function QuickFactCard({ fact, index }: { fact: typeof quickFacts[0]; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const numericMatch = fact.value.match(/^(\d+)/);
  const suffix = fact.value.replace(/^\d+/, "");
  const endValue = numericMatch ? Number(numericMatch[1]) : null;
  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center px-2 md:px-4 transition-all duration-1000 ${
        index !== quickFacts.length - 1 ? "md:border-r md:border-border/40" : ""
      } ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <fact.icon className="h-5 w-5 text-carnival/80 mb-5" strokeWidth={1.5} />
      <div
        className={`font-display leading-none text-crimson ${
          fact.wide ? "text-xl md:text-2xl text-balance" : "text-4xl md:text-5xl"
        }`}
      >
        {endValue !== null ? (
          <CountUp end={endValue} suffix={suffix} duration={2000} />
        ) : (
          fact.value
        )}
      </div>
      <div className="mt-3 text-[11px] md:text-xs tracking-[0.2em] uppercase text-foreground/75">
        {fact.label}
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="overflow-x-hidden bg-background">
      <Nav />
      <main>

      {/* ============ HERO ============ */}
      <section className="relative h-dvh min-h-[720px] w-full overflow-hidden">
        <HeroMedia />

        {/* 50% dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />

        {/* subtle bottom vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.35) 100%)",
          }}
        />

        {/* grain */}
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
          }}
        />

        {/* content, left-aligned, editorial, generous whitespace */}
        <div className="relative z-10 flex h-full items-center px-6 sm:px-8 md:px-16 lg:px-24">
          <div className="reveal flex w-full flex-col items-start max-w-3xl">
            {/* Headline */}
            <h1 className="font-display text-[clamp(2.5rem,7vw,7rem)] leading-[1.02] md:leading-[0.95] text-ivory text-balance max-w-[16ch]">
              A Carnival, Staged as a <em className="not-italic text-gold-shimmer">Story.</em>
            </h1>

            {/* Supporting sentence */}
            <p className="mt-8 sm:mt-12 md:mt-16 max-w-xl text-[0.95rem] sm:text-base md:text-lg text-ivory/85 leading-[1.75] md:leading-relaxed">
              Seagull Band is one of the leading cultural bands in Carnival Calabar, bringing
              together performers, artisans, creatives, and community members to celebrate the
              heritage, creativity, and spirit of Cross River State on a global stage.
            </p>

            {/* CTAs */}
            <div className="mt-10 sm:mt-14 md:mt-20 flex w-full flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                to="/join"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-ivory px-9 py-4 text-sm font-medium tracking-wide text-crimson transition hover:bg-gold"
              >
                Join the Band
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-ivory/50 px-9 py-4 text-sm font-medium tracking-wide text-ivory transition hover:bg-ivory/10"
              >
                Explore Our Story
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-ivory/80 text-[10px] tracking-[0.5em] uppercase">
          Scroll
          <span className="mt-3 block h-8 w-px bg-ivory/30 animate-pulse" />
        </div>
      </section>

      {/* ============ QUICK FACTS ============ */}
      <section className="border-b border-border/50 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">
            {quickFacts.map((fact, i) => (
              <QuickFactCard key={fact.label} fact={fact} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ LIVE COUNTDOWN ============ */}
      <section className="border-b border-border/50 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <CarnivalCountdown />
        </div>
      </section>

      {/* ============ THIS WEEK AT SEAGULL ============ */}
      <ThisWeekSection />


      {/* ============ WHY SEA GULL / ABOUT ============ */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-6">
            <div className="eyebrow">About Seagull</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
              For over 20 years, we've led Africa's biggest street party.
            </h2>
          </div>
          <p className="md:col-span-5 md:col-start-8 text-foreground/70 leading-relaxed">
            Seagull Band is a founding force of the Calabar Carnival, 500 performers strong, two
            decades of craft, and a living cultural institution that carries the coastal spirit of
            Cross River State to millions each year. A founding band, a school for craft, and a
            global cultural ambassador.
          </p>
        </div>


        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {whyPillars.map((p) => (
            <article
              key={p.title}
              className="group relative rounded-sm border border-border bg-card p-8 hover:border-carnival hover:shadow-[0_20px_60px_-30px_rgba(139,30,45,0.35)] transition"
            >
              <p.icon className="h-6 w-6 text-carnival" />
              <h3 className="mt-6 font-display text-2xl text-crimson leading-tight">{p.title}</h3>
              <div className="mt-4 h-px w-10 bg-gold transition-all duration-500 group-hover:w-20" />
              <p className="mt-4 text-sm text-foreground/75 leading-relaxed">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ CINEMATIC BREAK ============ */}
      <section className="relative h-[60vh] min-h-[440px] overflow-hidden">
        <img
          src={img.parade}
          alt="Seagull Band on the Calabar parade"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover ken-burns"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,20,30,0.75) 0%, rgba(10,20,30,0.2) 55%, rgba(10,20,30,0.75) 100%)",
          }}
        />
        <div className="relative z-10 h-full flex items-center px-6 md:px-14">
          <div className="mx-auto max-w-7xl w-full">
            <div className="max-w-2xl">
              <div className="eyebrow !text-gold">On the streets of Calabar</div>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory leading-tight text-balance">
                Africa's Biggest Street Party, and we bring the tide.
              </h2>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                <a
                  href="https://youtu.be/WzOsWq3Tk1Q?si=XifLGKVZjbfyFFVw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-ivory hover:text-gold transition text-sm font-medium"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40 group-hover:border-gold">
                    <Play className="h-4 w-4" />
                  </span>
                  Experience the 2025 procession
                </a>
                <a
                  href="https://youtu.be/mZFZ95mVim4?si=a6HBlpuaicTsj8mF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-ivory hover:text-gold transition text-sm font-medium"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40 group-hover:border-gold">
                    <Play className="h-4 w-4" />
                  </span>
                  Experience the 2024 procession
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LATEST NEWS ============ */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow">Latest News</div>
            <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-6xl text-crimson leading-[1.08] md:leading-[1.05] text-balance max-w-3xl">
              Seagull Band in the press.
            </h2>
            <p className="mt-5 max-w-2xl text-[0.95rem] sm:text-base text-foreground/75 leading-[1.75]">
              Recent, verified coverage of the band and Carnival Calabar from credible newsrooms.
              Every headline links to the original article.
            </p>
          </div>
          <Link
            to="/news"
            className="shrink-0 text-sm font-medium text-carnival hover:text-crimson inline-flex items-center gap-2"
          >
            All news &amp; archive <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {newsPreview.length === 0 ? (
          <div className="mt-12 rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] px-6 py-12 text-left sm:px-10 sm:py-16 sm:text-center">
            <p className="font-display text-2xl md:text-3xl text-crimson text-balance">
              Latest verified Seagull Band news coming soon
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-foreground/70">
              Until the next verified article is published, follow the band's official channels for
              the most recent updates.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              {officialChannels.map((c) => (
                <a
                  key={c.name}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-crimson px-7 py-3 text-xs uppercase tracking-[0.2em] text-crimson transition hover:bg-crimson hover:text-ivory"
                >
                  {c.name} <ArrowRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:gap-8 md:mt-14 md:grid-cols-3">
            {newsPreview.map((n) => (
              <article
                key={n.url}
                className="group flex flex-col overflow-hidden rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] transition duration-500 hover:-translate-y-1 hover:border-carnival/50"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/5 sm:aspect-[3/2]">
                  <img
                    src={n.image}
                    alt={n.headline}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Calendar className="h-3 w-3 shrink-0" />
                    {formatPressDate(n.date)}
                    <span className="text-foreground/75">· {n.source}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.5rem] sm:text-2xl leading-snug text-crimson transition group-hover:text-carnival text-balance">
                    {n.headline}
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-[1.75] text-foreground/80">
                    {n.summary}
                  </p>
                  <a
                    href={n.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 self-start border-b border-carnival/40 pb-1 text-xs uppercase tracking-[0.2em] text-carnival transition hover:border-carnival focus:outline-none focus-visible:ring-2 focus-visible:ring-carnival/50"
                  >
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                    <span className="sr-only">
                      {n.headline}, opens on {n.source} in a new tab
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ============ FEATURED, ROTATING ============ */}
      <FeaturedRotator />


      {/* ============ UPCOMING EVENTS ============ */}
      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid gap-10 md:grid-cols-12 items-end">
            <div className="md:col-span-6">
              <div className="eyebrow">Upcoming Events</div>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
                The road to the parade.
              </h2>
            </div>
            <p className="md:col-span-5 md:col-start-8 text-foreground/70 leading-relaxed">
              Rehearsals, open studios and the December procession, mark your calendar for the
              2026 Seagull season.
            </p>
          </div>

          <div className="mt-14 divide-y divide-border/70 border-y border-border/70">
            {events.map((e) => (
              <div
                key={e.title}
                className="grid grid-cols-12 gap-6 items-center py-6 md:py-8 group hover:bg-ivory transition px-2"
              >
                <div className="col-span-12 md:col-span-3 font-display text-2xl md:text-3xl text-crimson">
                  {e.date}
                </div>
                <div className="col-span-12 md:col-span-6 font-display text-xl md:text-2xl text-foreground">
                  {e.title}
                </div>
                <div className="col-span-12 md:col-span-3 text-sm text-foreground/70 md:text-right">
                  {e.place}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PAST THEMES ============ */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Past Themes</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
            A new story, told every year.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pastThemes.map((t) => {
            const featured = t.tone === "current";
            return (
              <article
                key={t.year}
                className={`relative rounded-sm border p-8 md:p-10 min-h-[260px] flex flex-col justify-between transition ${
                  featured
                    ? "bg-crimson text-ivory border-crimson"
                    : "bg-ivory text-foreground border-border/70 hover:border-gold"
                }`}
              >
                <div className={`eyebrow ${featured ? "!text-gold" : ""}`}>
                  {featured ? "Current" : "Past"}
                </div>
                <div>
                  <div
                    className={`font-display text-6xl leading-none ${
                      featured ? "text-ivory" : "text-crimson"
                    }`}
                  >
                    {t.year}
                  </div>
                  <div className={`mt-4 h-px w-12 ${featured ? "bg-gold" : "bg-carnival"}`} />
                  <h3
                    className={`mt-4 font-display text-xl leading-snug ${
                      featured ? "text-ivory" : "text-foreground"
                    }`}
                  >
                    {t.title}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      featured ? "text-ivory/80" : "text-foreground/70"
                    }`}
                  >
                    {t.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ============ LEADERSHIP ============ */}
      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-12 md:gap-16 md:grid-cols-12 items-center">
          <div className="md:col-span-5 relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-gold/25 via-transparent to-carnival/15 blur-2xl" />
            <img
              src={img.leader}
              alt="Senator Florence Ita-Giwa, leader of Seagull Band"
              loading="lazy"
              className="relative w-full mx-auto aspect-[4/5] sm:aspect-[3/5] sm:max-w-md object-cover object-[center_20%] rounded-sm"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            />
          </div>

          <div className="md:col-span-7">
            <div className="eyebrow">Leadership</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
              Senator <em className="not-italic text-carnival">Florence Ita-Giwa.</em>
            </h2>
            <div className="mt-6 gold-line w-32" />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/80">
              The visionary at the heart of Seagull Band. Her leadership has played a defining role
              in shaping the band's identity, cultural depth, and enduring success at Carnival
              Calabar.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <div className="font-display text-4xl text-crimson">20+</div>
                <div className="eyebrow mt-1">Years leading</div>
              </div>
              <div>
                <div className="font-display text-4xl text-crimson">500+</div>
                <div className="eyebrow mt-1">Members</div>
              </div>
              <div>
                <div className="font-display text-4xl text-crimson">5</div>
                <div className="eyebrow mt-1">Major awards</div>
              </div>
            </div>
            <Link
              to="/leadership"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-carnival hover:text-crimson"
            >
              Meet the leadership <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SPOTLIGHTS ============ */}
      <SpotlightsSection />

      {/* ============ THE SEAGULL EXPERIENCE ============ */}
      <SeagullExperience />


      {/* ============ GALLERY PREVIEW ============ */}
      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 text-center">
          <div className="eyebrow">Gallery</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
            Moments from the parade.
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-foreground/70 leading-relaxed">
            A curated visual archive of costumes, processions, and the people who bring the Seagull story to life each December.
          </p>
          <Link
            to="/gallery"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-crimson px-9 py-4 text-sm font-medium text-ivory hover:bg-[color:var(--carnival-bright)] transition"
          >
            View Gallery
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* ============ CONTACT MINI ============ */}
      <section className="relative overflow-hidden bg-crimson text-ivory">
        <img
          src={img.stage}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-crimson via-crimson/95 to-crimson/70" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28 grid gap-10 md:grid-cols-12 items-center">
          <div className="md:col-span-6">
            <div className="eyebrow !text-gold">Contact Us</div>
            <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-ivory leading-[1.08] text-balance">
              Let's talk carnival.
            </h2>
            <p className="mt-5 max-w-xl text-ivory/85 leading-relaxed">
              Enquiries about joining the band, sponsorship, media or bookings? Our team is happy
              to hear from you.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition"
            >
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="md:col-span-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-sm border border-gold/30 bg-crimson/40 backdrop-blur p-6">
              <Mail className="h-5 w-5 text-gold" />
              <div className="mt-4 text-[11px] tracking-[0.28em] uppercase text-ivory/75">Email</div>
              <a
                href="mailto:info@seagullband.org"
                className="mt-2 block break-words text-ivory hover:text-gold transition"
              >
                info@seagullband.org
              </a>
            </div>
            <div className="rounded-sm border border-gold/30 bg-crimson/40 backdrop-blur p-6">
              <MapPin className="h-5 w-5 text-gold" />
              <div className="mt-4 text-[11px] tracking-[0.28em] uppercase text-ivory/75">Visit</div>
              <p className="mt-2 text-ivory/90 leading-relaxed">
                Big Qua Shopping Mall, Calabar, Cross River State, Nigeria
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ============ SPONSORS CAROUSEL ============ */}
      <section className="border-y border-border/60 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="eyebrow">Sponsors & Partners</div>
            <Link to="/sponsorship" className="text-sm text-carnival hover:text-crimson font-medium">
              Become a partner →
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-16 py-8 whitespace-nowrap will-change-transform animate-[marquee_40s_linear_infinite]">
            {[...sponsors, ...sponsors].map((s, i) => (
              <span
                key={i}
                className="font-display text-2xl md:text-3xl text-foreground/75 hover:text-crimson transition shrink-0"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ivory to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ivory to-transparent" />
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section className="mx-auto max-w-5xl px-6 py-24 md:py-32 text-center">
        <div className="eyebrow">Newsletter</div>
        <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
          Follow the road to Carnival 2026.
        </h2>
        <p className="mt-6 max-w-xl mx-auto text-foreground/70 leading-relaxed">
          Studio updates, rehearsal previews and the definitive Seagull season calendar, sent
          once a month, never more.
        </p>
        <NewsletterForm source="home" />

      </section>

      </main>
      <Footer />
    </div>
  );
}
