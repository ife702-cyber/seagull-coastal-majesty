import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Users,
  Calendar,
  Sparkles,
  Globe2,
  MapPin,
  Play,
  Mail,
} from "lucide-react";

import { img } from "@/assets/images";
import { MEMBERSHIP_COUNT } from "@/content/membership";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CarnivalRibbon } from "@/components/site/CarnivalRibbon";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { SocialConnect } from "@/components/site/SocialConnect";
import { CountUp, useInView } from "@/components/site/CountUp";
import { CarnivalCountdown } from "@/components/site/Countdown";
import {
  ThisWeekSection,
  SpotlightsSection,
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
          "Two decades of cultural excellence. Join the band, sponsor the movement, or explore Seagull's cultural journey.",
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
          alternateName: "Seagull Band",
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

// ---- HERO still image ----
function HeroMedia() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img
        src={img.parade}
        alt=""
        aria-hidden
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[60%_center] md:object-center"
      />
    </div>
  );
}

const heroStats = [
  { value: 2004, suffix: "", label: "Founded", icon: Calendar },
  { value: 20, suffix: "+", label: "Years of Excellence", icon: Sparkles },
  { value: MEMBERSHIP_COUNT, suffix: "+", label: "Band Members", icon: Users },
  { value: 0, suffix: "", label: "Reached Through Carnival", icon: Globe2, static: "Millions" },
];

const quickFacts = [
  { value: "2004", label: "Founded", icon: Calendar },
  { value: "500+", label: "Members", icon: Users },
  { value: "Calabar, Cross River State, Nigeria", label: "Location", icon: MapPin, wide: true },
  { value: "20+", label: "Years of Carnival Excellence", icon: Sparkles },
];



const events = [
  { date: "Dec 27, 2026", title: "Carnival Calabar Grand Parade", place: "Mary Slessor Ave, Calabar" },
  { date: "Dec 20, 2026", title: "Seagull Preview Night", place: "Cultural Centre, Calabar" },
  { date: "Nov 15, 2026", title: "Studio Open Studio", place: "Seagull Studio, Calabar" },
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

        {/* 50% dark overlay for readability, stronger on small screens */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40 md:from-black/75 md:via-black/45 md:to-black/20" />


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
            <div className="eyebrow !text-gold-bright">Carnival Calabar · Cross River State · Since 2004</div>
            {/* Headline */}
            <h1 className="mt-6 font-display font-medium text-[clamp(2.5rem,7vw,7rem)] leading-[1.02] md:leading-[0.95] text-ivory text-balance max-w-[16ch]">
              Calabar's carnival, carried in <em className="not-italic inline-block text-gold-hero">crimson.</em>

            </h1>

            {/* Supporting sentence */}
            <p className="mt-8 sm:mt-12 md:mt-16 max-w-xl text-[0.95rem] sm:text-base md:text-lg text-ivory/85 leading-[1.75] md:leading-relaxed">
              Seagull Band is a carnival band from Calabar. Every December our dancers, designers
              and artisans bring Cross River State's colour, rhythm and heritage to the streets of
              Carnival Calabar. Discover the costumes, the people and the story behind them.
            </p>

            {/* CTAs */}
            <div className="mt-10 sm:mt-12 md:mt-14 flex w-full flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                to="/join"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-ivory px-9 py-4 text-sm font-medium tracking-wide text-crimson shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] transition hover:bg-gold-bright"
              >
                Join Seagull Band
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/carnival-experience"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-ivory/50 px-7 py-4 text-sm font-medium tracking-wide text-ivory backdrop-blur-sm transition hover:border-gold-bright hover:text-gold-bright"
              >
                Explore the Carnival
              </Link>
            </div>
            <Link to="/vote" className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-gold-bright underline-offset-8 hover:underline">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-bright animate-pulse" aria-hidden="true" /> Voting opens soon · How it works
            </Link>
          </div>

          {/* Layered portrait: a second authentic frame for depth on large screens */}
          <figure className="pointer-events-none absolute right-10 top-1/2 hidden w-[22vw] max-w-[340px] -translate-y-1/2 rotate-[3deg] lg:block xl:right-24" aria-hidden="true">
            <div className="overflow-hidden rounded-[1.75rem] ring-4 ring-gold-bright/80 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)]">
              <img src={img.carnival2023One} alt="" className="aspect-[3/4] w-full object-cover" />
            </div>
            <figcaption className="mt-4 -rotate-[3deg] text-right text-[10px] uppercase tracking-[0.35em] text-ivory/80">Carnival Calabar 2023</figcaption>
          </figure>
        </div>

        <div aria-hidden="true" className="absolute left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 origin-left text-[10px] uppercase tracking-[0.6em] text-ivory/60 md:block">Africa's Biggest Street Party</div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-ivory/80 text-[10px] tracking-[0.5em] uppercase">
          Scroll
          <span className="mt-3 block h-8 w-px bg-ivory/30 animate-pulse" />
        </div>
        <CarnivalRibbon className="absolute inset-x-0 -bottom-px z-10" />
      </section>

      {/* Procession strip */}
      <div aria-hidden="true" className="overflow-hidden bg-crimson py-4 text-ivory">
        <div className="marquee-track flex w-max whitespace-nowrap font-display text-2xl italic md:text-3xl">
          <span className="mx-8 inline-flex items-center gap-8">Costume<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Rhythm<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Procession<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Heritage<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Cross River<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Calabar<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Since 2004<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Seagull<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Costume<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Rhythm<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Procession<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Heritage<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Cross River<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Calabar<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Since 2004<span className="text-gold-bright" aria-hidden="true">✦</span></span><span className="mx-8 inline-flex items-center gap-8">Seagull<span className="text-gold-bright" aria-hidden="true">✦</span></span>
        </div>
      </div>

      {/* ============ 2. INTRODUCTION ============ */}
      <section className="border-b border-border/50 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-12 items-end">
            <div className="md:col-span-6">
              <div className="eyebrow">Who we are</div>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
                A community that carries Calabar's culture.
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <p className="text-foreground/75 leading-relaxed">
                New to Seagull? Here is the short version, and the full story lives on our About page.
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { t: "The festival", b: "Carnival Calabar is held every December in Calabar, Cross River State, with bands competing in a street procession." },
              { t: "The band", b: "Seagull Band has taken part since 2004, presenting a new theme, costumes and choreography each season." },
              { t: "The people", b: `Over ${MEMBERSHIP_COUNT} members: dancers, designers, artisans and volunteers who make the procession and keep creating beyond December.` },
            ].map((c) => (
              <div key={c.t} className="border-t-2 border-carnival pt-6">
                <h3 className="font-display text-2xl text-crimson">{c.t}</h3>
                <p className="mt-3 text-foreground/75 leading-relaxed">{c.b}</p>
              </div>
            ))}
          </div>
          <Link to="/about" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-carnival hover:text-crimson">
            Discover Our Story <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-16 grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">
            {quickFacts.map((fact, i) => (
              <QuickFactCard key={fact.label} fact={fact} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. EXPERIENCE ============ */}
      <section className="relative h-[75vh] min-h-[520px] md:h-[60vh] md:min-h-[440px] overflow-hidden">
        <img
          src={img.parade2026Three}
          alt="Seagull Band procession in crimson and gold carnival costumes"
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
              <div className="eyebrow !text-gold">Feel the carnival</div>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory leading-tight text-balance">
                Africa's Biggest Street Party, and we bring the tide.
              </h2>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                <a href="https://youtu.be/WzOsWq3Tk1Q?si=XifLGKVZjbfyFFVw" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-ivory hover:text-gold transition text-sm font-medium">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40"><Play className="h-4 w-4" /></span>
                  Watch the 2025 procession on YouTube<span className="sr-only"> (third-party footage, opens in a new tab)</span>
                </a>
                <a href="https://youtu.be/mZFZ95mVim4?si=a6HBlpuaicTsj8mF" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-ivory hover:text-gold transition text-sm font-medium">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40"><Play className="h-4 w-4" /></span>
                  Watch the 2024 procession on YouTube<span className="sr-only"> (third-party footage, opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory border-b border-border/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-16 md:py-24">
          <div className="grid grid-cols-3 gap-3 md:gap-6">
            {[
              { src: img.parade2026One, alt: "Seagull Band dancers in the Carnival Calabar procession" },
              { src: img.parade2026Five, alt: "Seagull Band costumes on the parade route" },
              { src: img.parade2026Seven, alt: "Seagull Band performers in the procession" },
            ].map((p) => (
              <img key={p.alt} src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover rounded-2xl" />
            ))}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link to="/gallery" className="inline-flex items-center gap-3 rounded-full bg-crimson px-9 py-4 text-sm font-medium text-ivory hover:bg-[color:var(--carnival-bright)] transition">
              Explore the Gallery <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/carnival-experience" className="text-sm font-medium text-carnival hover:text-crimson">
              Explore the Carnival →
            </Link>
          </div>
        </div>
      </section>

      {/* ============ 6. RECENT ACTIVITY ============ */}
      <ThisWeekSection />

      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid gap-10 md:grid-cols-12 items-end">
            <div className="md:col-span-6">
              <div className="eyebrow">Upcoming</div>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
                The road to the parade.
              </h2>
            </div>
            <p className="md:col-span-5 md:col-start-8 text-foreground/70 leading-relaxed">
              Rehearsals, open studios and the December procession, mark your calendar for the
              2026 Seagull season.
            </p>
          </div>
          <div className="mt-14">
            <CarnivalCountdown />
          </div>
          <div className="mt-14 divide-y divide-border/70 border-y border-border/70">
            {events.map((e) => (
              <div key={e.title} className="grid grid-cols-12 gap-6 items-center py-6 md:py-8 hover:bg-ivory transition px-2">
                <div className="col-span-12 md:col-span-3 font-display text-2xl md:text-3xl text-crimson">{e.date}</div>
                <div className="col-span-12 md:col-span-6 font-display text-xl md:text-2xl text-foreground">{e.title}</div>
                <div className="col-span-12 md:col-span-3 text-sm text-foreground/70 md:text-right">{e.place}</div>
              </div>
            ))}
          </div>
          <Link to="/news" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-carnival hover:text-crimson">
            Read all news <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SpotlightsSection />
      <SocialConnect />

      {/* ============ 4. TRUST: LEADERSHIP ============ */}
      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-12 md:grid-cols-12 items-center">
          <figure className="md:col-span-5 flex justify-center">
            <img src={img.sen2Two} alt="Senator Florence Ita-Giwa" loading="lazy" className="w-full max-w-md aspect-[4/5] object-cover rounded-[2rem] ring-1 ring-border/40 shadow-lg" />
          </figure>
          <div className="md:col-span-6 md:col-start-7">
            <div className="eyebrow">Leadership and legacy</div>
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
              <div><div className="font-display text-4xl text-crimson">20+</div><div className="eyebrow mt-1">Years leading</div></div>
              <div><div className="font-display text-4xl text-crimson">{MEMBERSHIP_COUNT}+</div><div className="eyebrow mt-1">Members</div></div>
              <div><div className="font-display text-4xl text-crimson">5</div><div className="eyebrow mt-1">Major awards</div></div>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
              <Link to="/leadership" className="inline-flex items-center gap-2 text-carnival hover:text-crimson">Meet our leadership <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/history" className="text-foreground/70 hover:text-crimson">Our history</Link>
              <Link to="/awards" className="text-foreground/70 hover:text-crimson">Awards and recognition</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VOTING EXPLAINER ============ */}
      <section aria-labelledby="vote-explainer" className="relative overflow-hidden bg-crimson">
        <div aria-hidden="true" className="carnival-dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-12 md:items-center md:gap-14 md:py-28">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-2xl">
              <img src={img.gxLine} alt="Seagull Band front line moving as one in matching crimson plumes" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-bright/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-bright">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" aria-hidden="true" /> Voting opens soon
            </span>
            <h2 id="vote-explainer" className="mt-6 font-display text-4xl leading-[1.05] text-ivory text-balance md:text-6xl">
              Your vote can carry Seagull further.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/90 md:text-lg">
              Seagull Band will take part in the Carnival Calabar Digital Voting initiative, where the public can show support for their band. Voting happens on the official Carnival Calabar platform, not on this website.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Get notified when voting opens", "Vote for Seagull Band on the official platform", "Share with friends and family"].map((s, i) => (
                <li key={s} className="rounded-xl border border-ivory/20 bg-ivory/5 p-5">
                  <div className="font-display text-3xl text-gold-bright">0{i + 1}</div>
                  <p className="mt-2 text-sm leading-snug text-ivory">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Link to="/vote" style={{ color: "#8B1E2D", backgroundColor: "#FAF8F5" }} className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-medium transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-crimson">
                Get notified when voting opens <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 text-sm font-medium text-ivory underline-offset-4 hover:text-gold-bright hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright">
                Discover our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 5. GET INVOLVED ============ */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="max-w-2xl">
            <div className="eyebrow">Get involved</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
              Three ways to be part of Seagull.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { eyebrow: "Members", title: "Join the band", body: "Dance, design or volunteer with the band for the Carnival Calabar season, at home or from the diaspora.", cta: "Join Seagull Band", to: "/join" as const },
              { eyebrow: "Organisations", title: "Partner with us", body: "Explore sponsorship and cultural collaboration opportunities, and request our partnership proposal.", cta: "Discuss a Partnership", to: "/sponsorship" as const },
              { eyebrow: "Everyone", title: "Vote and follow", body: "Voting has not opened yet. Ask to be notified when it does, and follow the band's journey to December.", cta: "Get voting updates", to: "/vote" as const },
            ].map((c) => (
              <div key={c.title} className="flex flex-col rounded-2xl border border-border/70 bg-background p-8">
                <div className="eyebrow">{c.eyebrow}</div>
                <h3 className="mt-4 font-display text-3xl text-crimson">{c.title}</h3>
                <p className="mt-4 flex-1 text-foreground/75 leading-relaxed">{c.body}</p>
                <Link to={c.to} className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-carnival hover:text-crimson">
                  {c.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 7. FINAL CTA ============ */}
      <section className="relative overflow-hidden bg-crimson text-ivory">
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28 grid gap-12 md:grid-cols-12 items-start">
          <div className="md:col-span-6">
            <div className="eyebrow !text-gold">Your next step</div>
            <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-ivory leading-[1.08] text-balance">
              Take your place in the procession.
            </h2>
            <p className="mt-5 max-w-xl text-ivory/85 leading-relaxed">
              Register as a member for the coming season. For sponsorship, media or bookings, write to{" "}
              <a href="mailto:info@seagullband.org" className="underline hover:text-gold">info@seagullband.org</a>{" "}
              or visit us at Big Qua Shopping Mall, Calabar.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5">
              <Link to="/join" className="inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">
                Join Seagull Band <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/sponsorship" className="text-sm font-medium text-ivory hover:text-gold">
                Discuss a Partnership →
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-gold"><Mail className="h-4 w-4" /> Monthly updates</div>
            <p className="mt-3 text-ivory/85 leading-relaxed">Studio updates, rehearsal previews and the season calendar, once a month.</p>
            <div className="text-foreground"><NewsletterForm source="home" /></div>
          </div>
        </div>
      </section>

      </main>
      <CarnivalRibbon className="-mb-px" />
      <Footer />
    </div>
  );
}
