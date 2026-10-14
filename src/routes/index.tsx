import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Users,
  ArrowRight,
  Calendar,
  Sparkles,
  MapPin,
  Play,
  Mail,
} from "lucide-react";

import { img, heroSlides } from "@/assets/images";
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

const quickFacts = [
  { value: "2004", label: "Founded", icon: Calendar },
  { value: `${MEMBERSHIP_COUNT}+`, label: "Members", icon: Users },
  { value: "Calabar, Cross River State, Nigeria", label: "Location", icon: MapPin, wide: true },
  { value: "21", label: "Years of Carnival Excellence", icon: Sparkles },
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

// ---- HERO film sequence: slow crossfades with a restrained drift, no controls ----
function HeroFilm({ onIndex }: { onIndex: (i: number) => void }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (heroSlides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % heroSlides.length), 7000);
    return () => window.clearInterval(t);
  }, []);
  useEffect(() => onIndex(active), [active, onIndex]);
  return (
    <div className="absolute inset-0 overflow-hidden bg-charcoal" aria-hidden="true">
      {heroSlides.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt=""
          fetchPriority={i === 0 ? "high" : "low"}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          style={{ objectPosition: s.focus }}
          className={`hero-frame absolute inset-0 h-full w-full object-cover ${i === active ? "is-active" : ""}`}
        />
      ))}
    </div>
  );
}

function Chapter({ n, title, light = false }: { n: string; title: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.4em] ${light ? "text-gold-bright" : "text-carnival"}`}>
      <span className="font-display text-base tracking-normal">{n}</span>
      <span className={`h-px w-12 ${light ? "bg-gold-bright/60" : "bg-carnival/50"}`} />
      {title}
    </div>
  );
}

function Home() {
  const [slide, setSlide] = useState(0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="overflow-x-hidden bg-background">
      <Nav />
      <main>

      {/* ============ HERO CAMPAIGN ============ */}
      <section className="relative h-dvh min-h-[680px] w-full overflow-hidden">
        <HeroFilm onIndex={setSlide} />
        {/* Strategic gradients: dark only where the type sits, photography stays vivid */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/30 md:to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />

        <div className="relative z-10 flex h-full items-end pb-24 md:items-center md:pb-0 px-6 sm:px-8 md:px-16 lg:px-24">
          <div className="reveal w-full max-w-4xl">
            <div className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.35em] text-ivory/85">
              Carnival Calabar · Cross River State · Nigeria
            </div>
            <h1 className="mt-5 font-display font-medium leading-[0.88] text-ivory">
              <span className="block text-[clamp(3.6rem,13vw,11rem)] tracking-[-0.02em]">Seagull</span>
              <span className="mt-1 block text-[clamp(1.6rem,5vw,4.2rem)] italic text-gold-hero">— For Show</span>
            </h1>
            <div className="mt-8 md:mt-10 flex items-stretch gap-5 max-w-xl">
              <span className="w-px bg-gold-bright" />
              <div>
                <div className="text-[10px] uppercase tracking-[0.4em] text-gold-bright">The 2026 Theme</div>
                <p className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl leading-tight text-ivory text-balance">
                  Rethinking Our Collective Destiny
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm md:text-base text-ivory/85 leading-relaxed">
              A Carnival Calabar band of performance, costume, culture and community. Since 2004.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="#seagull" className="group inline-flex items-center justify-center gap-3 bg-ivory px-9 py-4 text-sm font-medium tracking-wide text-crimson transition hover:bg-gold-bright">
                Explore Seagull <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <Link to="/join" className="inline-flex items-center justify-center border border-ivory/60 px-8 py-4 text-sm font-medium tracking-wide text-ivory transition hover:border-gold-bright hover:text-gold-bright">
                Join the Band
              </Link>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="absolute bottom-8 right-6 md:right-16 z-10 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-ivory/75">
          <span className="font-display text-sm tracking-normal text-ivory">{pad(slide + 1)}</span>
          <span className="relative h-px w-16 bg-ivory/30 overflow-hidden"><span key={slide} className="hero-progress absolute inset-y-0 left-0 bg-gold-bright" /></span>
          <span>{pad(heroSlides.length)}</span>
        </div>
        <Link to="/vote" className="absolute bottom-8 left-6 md:left-16 lg:left-24 z-10 hidden md:inline-flex text-[10px] uppercase tracking-[0.35em] text-ivory/75 hover:text-gold-bright">
          Voting opens soon
        </Link>
      </section>

      {/* Campaign signature */}
      <div className="bg-charcoal text-ivory/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-[10px] sm:text-[11px] uppercase tracking-[0.4em]">
          <span className="text-ivory">Seagull <span className="text-gold-bright">— For Show</span></span>
          <span className="hidden sm:inline">Carnival Calabar · 2026</span>
          <span>Since 2004</span>
        </div>
      </div>

      {/* ============ 01 SEAGULL ============ */}
      <section id="seagull" className="scroll-mt-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
          <Chapter n="01" title="Seagull" />
          <div className="mt-10 grid gap-10 md:grid-cols-12 items-end">
            <h2 className="md:col-span-8 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] text-crimson text-balance">
              A community that carries Calabar's culture into the street.
            </h2>
            <div className="md:col-span-4 text-foreground/75 leading-relaxed">
              Carnival Calabar is held every December in Cross River State, with bands competing in a
              street procession. Seagull Band has taken part since 2004, presenting a new theme,
              costumes and choreography each season.
              <Link to="/about" className="mt-6 flex items-center gap-2 text-sm font-medium text-carnival hover:text-crimson">
                Discover our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="mt-20 grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">
            {quickFacts.map((fact, i) => (
              <QuickFactCard key={fact.label} fact={fact} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 02 THE PEOPLE ============ */}
      <section className="relative bg-ivory pb-20 md:pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <img src={img.gTroupe} alt="Seagull Band members together in costume" loading="lazy" className="md:col-span-7 aspect-[4/5] md:aspect-[5/6] w-full object-cover" />
            <div className="md:col-span-5 flex flex-col justify-end">
              <Chapter n="02" title="The People" />
              <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.02] text-crimson text-balance">
                Over {MEMBERSHIP_COUNT} people move as one.
              </h2>
              <p className="mt-6 text-foreground/75 leading-relaxed">
                Dancers, designers, artisans and volunteers make the procession, and keep creating
                long after December.
              </p>
              <img src={img.gxJoy} alt="Seagull Band performers smiling on the parade route" loading="lazy" className="mt-10 aspect-[4/3] w-full object-cover md:w-4/5 md:self-end" />
            </div>
          </div>
        </div>
      </section>

      {/* ============ 03 THE CRAFT ============ */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4 md:order-2">
              <Chapter n="03" title="The Craft" light />
              <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.02] text-ivory text-balance">
                Every feather is placed by hand.
              </h2>
              <p className="mt-6 text-ivory/80 leading-relaxed">
                Before the procession comes the studio: costumes, headpieces and finishing,
                prepared by Seagull's designers and artisans for each season's theme.
              </p>
            </div>
            <div className="md:col-span-8 md:order-1 relative grid grid-cols-6 gap-4">
              <img src={img.gxPlume} alt="Detail of a plumed Seagull costume" loading="lazy" className="col-span-4 aspect-[3/4] w-full object-cover" />
              <div className="col-span-2 flex flex-col gap-4 pt-16 md:pt-28">
                <img src={img.gxMasks} alt="Seagull masked costume detail" loading="lazy" className="aspect-[3/4] w-full object-cover" />
                <img src={img.gxGold} alt="Gold Seagull costume detail" loading="lazy" className="aspect-square w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 04 THE PROCESSION ============ */}
      <section className="relative h-[85vh] min-h-[560px] overflow-hidden">
        <img src={img.parade2026Three} alt="Seagull Band procession in crimson and gold carnival costumes" loading="lazy" className="absolute inset-0 h-full w-full object-cover ken-burns" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="relative z-10 flex h-full items-end px-6 pb-16 md:px-16 md:pb-24">
          <div className="mx-auto w-full max-w-7xl">
            <Chapter n="04" title="The Procession" light />
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.95] text-ivory text-balance">
              Africa's Biggest Street Party, and we bring the tide.
            </h2>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-10">
              <a href="https://youtu.be/WzOsWq3Tk1Q?si=XifLGKVZjbfyFFVw" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-ivory hover:text-gold-bright transition text-sm font-medium">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/50"><Play className="h-4 w-4" /></span>
                Watch the 2025 procession on YouTube<span className="sr-only"> (third-party footage, opens in a new tab)</span>
              </a>
              <a href="https://youtu.be/mZFZ95mVim4?si=a6HBlpuaicTsj8mF" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-ivory hover:text-gold-bright transition text-sm font-medium">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/50"><Play className="h-4 w-4" /></span>
                Watch the 2024 procession on YouTube<span className="sr-only"> (third-party footage, opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-16 md:py-24">
          <div className="grid grid-cols-12 gap-3 md:gap-6 items-start">
            <img src={img.parade2026One} alt="Seagull Band dancers in the Carnival Calabar procession" loading="lazy" className="col-span-7 aspect-[4/5] w-full object-cover" />
            <div className="col-span-5 flex flex-col gap-3 md:gap-6 pt-10 md:pt-24">
              <img src={img.parade2026Five} alt="Seagull Band costumes on the parade route" loading="lazy" className="aspect-square w-full object-cover" />
              <img src={img.parade2026Seven} alt="Seagull Band performers in the procession" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-10">
            <Link to="/gallery" className="inline-flex items-center gap-3 bg-crimson px-9 py-4 text-sm font-medium text-ivory hover:bg-[color:var(--carnival-bright)] transition">
              Explore the Gallery <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/carnival-experience" className="text-sm font-medium text-carnival hover:text-crimson">
              Explore the Carnival →
            </Link>
          </div>
        </div>
      </section>

      {/* Recent activity */}
      <ThisWeekSection />

      {/* ============ 05 THE CULTURE ============ */}
      <section className="bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-32 grid gap-12 md:grid-cols-12 items-center">
          <figure className="md:col-span-5">
            <img src={img.sen2Two} alt="Senator Florence Ita-Giwa" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          </figure>
          <div className="md:col-span-6 md:col-start-7">
            <Chapter n="05" title="The Culture" />
            <p className="mt-8 font-display text-2xl md:text-3xl leading-snug text-foreground/80 text-balance">
              Born in Calabar, Seagull carries Cross River State's colour, rhythm and heritage wherever it performs.
            </p>
            <h2 className="mt-10 font-display text-4xl md:text-5xl text-crimson leading-[1.05]">
              Senator Florence Ita-Giwa.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-foreground/80">
              The visionary at the heart of Seagull Band. Her leadership has played a defining role
              in shaping the band's identity, cultural depth, and enduring success at Carnival Calabar.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md border-t border-border pt-6">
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

      {/* ============ 06 2026 THEME MOMENT ============ */}
      <section aria-labelledby="theme-2026" className="relative overflow-hidden bg-[color:var(--burgundy)] text-ivory">
        <img src={img.gxStage} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--burgundy)]/40 via-[color:var(--burgundy)]/70 to-[color:var(--burgundy)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-44 text-center">
          <div className="flex justify-center"><Chapter n="06" title="Carnival Calabar 2026" light /></div>
          <h2 id="theme-2026" className="mt-12 font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] text-balance">
            Rethinking Our <em className="text-gold-hero not-italic">Collective</em> Destiny
          </h2>
          <div className="mx-auto mt-12 h-px w-24 bg-gold-bright/70" />
          <p className="mx-auto mt-10 max-w-xl text-ivory/85 leading-relaxed">
            The official theme of this year's Carnival Calabar, and the idea Seagull will carry into
            the December procession.
          </p>
          <div className="mt-12 text-[10px] uppercase tracking-[0.5em] text-ivory/70">Seagull — For Show</div>
        </div>
      </section>

      {/* ============ VOTING CAMPAIGN ============ */}
      <section aria-labelledby="vote-explainer" className="relative overflow-hidden bg-crimson">
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-12 md:items-center md:gap-14 md:py-28">
          <div className="md:col-span-5">
            <img src={img.gxLine} alt="Seagull Band front line moving as one in matching crimson plumes" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="md:col-span-7">
            <span className="eyebrow !text-gold-bright">Voting opens soon</span>
            <h2 id="vote-explainer" className="mt-6 font-display text-4xl leading-[1.05] text-ivory text-balance md:text-6xl">
              Your vote can carry Seagull further.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/90 md:text-lg">
              Seagull Band will take part in the Carnival Calabar Digital Voting initiative, where the public can show support for their band. Voting happens on the official Carnival Calabar platform, not on this website.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Get notified when voting opens", "Vote for Seagull Band on the official platform", "Share with friends and family"].map((s, i) => (
                <li key={s} className="border-t border-ivory/30 pt-5">
                  <div className="font-display text-3xl text-gold-bright">0{i + 1}</div>
                  <p className="mt-2 text-sm leading-snug text-ivory">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Link to="/vote" style={{ color: "#8B1E2D", backgroundColor: "#FAF8F5" }} className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-crimson">
                Get notified when voting opens <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 text-sm font-medium text-ivory underline-offset-4 hover:text-gold-bright hover:underline">
                Discover our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 07 BE PART OF IT ============ */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
          <Chapter n="07" title="Be Part of It" />
          <h2 className="mt-8 max-w-3xl font-display text-[clamp(2.4rem,6vw,5rem)] leading-[1] text-crimson text-balance">
            Take your place in the procession.
          </h2>
          <div className="mt-14 divide-y divide-border border-y border-border">
            {[
              { k: "Members", title: "Join the band", body: "Dance, design or volunteer for the Carnival Calabar season, at home or from the diaspora.", to: "/join" as const },
              { k: "Organisations", title: "Partner with us", body: "Explore sponsorship and cultural collaboration, and request our partnership proposal.", to: "/sponsorship" as const },
              { k: "Everyone", title: "Vote and follow", body: "Voting has not opened yet. Ask to be notified when it does.", to: "/vote" as const },
            ].map((c) => (
              <Link key={c.title} to={c.to} className="group grid grid-cols-12 items-center gap-4 py-8 md:py-10">
                <span className="col-span-12 md:col-span-2 eyebrow">{c.k}</span>
                <span className="col-span-10 md:col-span-4 font-display text-3xl md:text-5xl text-crimson transition group-hover:translate-x-2">{c.title}</span>
                <span className="hidden md:block md:col-span-5 text-foreground/70 leading-relaxed">{c.body}</span>
                <ArrowRight className="col-span-2 md:col-span-1 justify-self-end h-6 w-6 text-carnival transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-12 items-end">
            <div className="md:col-span-6">
              <div className="eyebrow">Upcoming</div>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">The road to the parade.</h2>
            </div>
            <p className="md:col-span-5 md:col-start-8 text-foreground/70 leading-relaxed">
              Rehearsals, open studios and the December procession, mark your calendar for the 2026 Seagull season.
            </p>
          </div>
          <div className="mt-14"><CarnivalCountdown /></div>
          <div className="mt-14 divide-y divide-border/70 border-y border-border/70">
            {events.map((e) => (
              <div key={e.title} className="grid grid-cols-12 gap-6 items-center py-6 md:py-8 px-2">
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

      {/* ============ SIGN-OFF ============ */}
      <section className="relative overflow-hidden bg-crimson text-ivory">
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28 grid gap-12 md:grid-cols-12 items-start">
          <div className="md:col-span-6">
            <div className="text-[11px] uppercase tracking-[0.4em] text-gold-bright">Seagull — For Show</div>
            <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-ivory leading-[1.08] text-balance">
              Rethinking Our Collective Destiny.
            </h2>
            <p className="mt-5 max-w-xl text-ivory/85 leading-relaxed">
              For sponsorship, media or bookings, write to{" "}
              <a href="mailto:info@seagullband.org" className="underline hover:text-gold">info@seagullband.org</a>{" "}
              or visit us at Big Qua Shopping Mall, Calabar.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5">
              <Link to="/join" className="inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">
                Join Seagull Band <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/sponsorship" className="text-sm font-medium text-ivory hover:text-gold">Discuss a Partnership →</Link>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-gold-bright"><Mail className="h-4 w-4" /> Monthly updates</div>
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
