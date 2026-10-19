import { createFileRoute, Link } from "@tanstack/react-router";
import ourStorySecond from "@/assets/carnival-collection/children-purple-costumes.jpg.asset.json";
import {
  Users,
  ArrowRight,
  Calendar,
  Sparkles,
  MapPin,
  Play,
  Mail,
} from "lucide-react";

import { img } from "@/assets/images";
import { HeroFilm } from "@/components/site/HeroFilm";
import { carnivalOriginals } from "@/assets/carnival-originals";
import { MEMBERSHIP_COUNT, MEMBERSHIP_LABEL } from "@/content/membership";
import { Button } from "@/components/ui/button";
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
          "For over 20 years, Seagull Band has led the Calabar Carnival. 5,000+ members, award-winning performances, and a cultural legacy reaching millions.",
      },
      { property: "og:title", content: "Seagull Band: Africa's Biggest Street Party" },
      {
        property: "og:description",
        content:
          "Two decades of cultural excellence. Join the band, sponsor the movement, or explore Seagull's cultural journey.",
      },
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
          <CountUp end={endValue} suffix={suffix} duration={2000} grouped={endValue >= 1000 && fact.label === "Members"} />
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

function Chapter({ title, light = false }: { n?: string; title: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.4em] ${light ? "text-gold-bright" : "text-carnival"}`}>
      <span className={`h-px w-12 ${light ? "bg-gold-bright/60" : "bg-carnival/50"}`} />
      {title}
    </div>
  );
}

function Home() {
  return (
    <div className="overflow-x-hidden bg-background">
      <Nav />
      <main>

      {/* ============ HERO CAMPAIGN ============ */}
      <section className="relative flex w-full flex-col overflow-hidden bg-charcoal md:block md:h-dvh md:min-h-[680px]">
        {/* Phone: the photograph gets its own uncovered frame; text sits beneath it */}
        <div className="relative h-[68svh] min-h-[420px] max-h-[760px] w-full md:absolute md:inset-0 md:h-auto md:max-h-none md:min-h-0">
          <HeroFilm />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-charcoal to-transparent md:hidden" />
        </div>
        {/* Strategic gradients: dark only where the type sits, photography stays vivid */}
        <div className="pointer-events-none absolute inset-0 hidden md:block md:bg-gradient-to-r md:from-black/75 md:via-black/30 md:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 md:h-40 bg-gradient-to-b from-black/45 to-transparent" />

        <div className="relative z-10 flex items-end px-5 pb-9 pt-1 sm:px-8 md:h-full md:items-center md:pb-0 md:pt-0 md:px-16 lg:px-24">
          <div className="reveal w-full max-w-4xl">
            <h1 className="font-display font-medium leading-[0.9] text-ivory">
              <span className="block text-ivory-hero text-[1.85rem] sm:text-[clamp(1.95rem,6.6vw,5.4rem)] tracking-[-0.02em]">Seagull</span>
              <span className="mt-0.5 block text-[0.95rem] sm:text-[clamp(1rem,2.9vw,2.3rem)] italic text-gold-hero">— For Show</span>
            </h1>
            <div className="mt-4 md:mt-10 flex items-stretch gap-3 md:gap-5 max-w-xl">
              <span className="w-px bg-gold-bright" />
              <div>
                <div className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gold-bright">The 2026 Theme</div>
                <p className="mt-1 md:mt-2 font-display text-lg sm:text-3xl md:text-4xl leading-snug md:leading-tight text-ivory text-balance">
                  Rethinking Our Collective Destiny
                </p>
              </div>
            </div>
            <p className="mt-3 md:mt-6 max-w-[19rem] md:max-w-md text-[13px] md:text-base text-ivory/75 md:text-ivory/85 leading-normal md:leading-relaxed">
              A Carnival Calabar band of performance, costume, culture and community. Since 2004.
            </p>
            <div className="mt-5 md:mt-8 flex flex-row gap-2.5 sm:gap-4">
              <Link to="/vote" className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-ivory px-4 py-3 text-[13px] md:flex-none md:gap-3 md:px-9 md:py-4 md:text-sm font-medium tracking-wide text-crimson transition hover:bg-gold-bright">
                Vote for Seagull <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link to="/join" className="inline-flex min-h-11 flex-1 items-center justify-center border border-ivory/60 px-4 py-3 text-[13px] md:flex-none md:px-8 md:py-4 md:text-sm font-medium tracking-wide text-ivory transition hover:border-gold-bright hover:text-gold-bright">
                Join the Band
              </Link>
            </div>
          </div>
        </div>
        </div>

        <Link to="/vote" className="absolute bottom-8 left-6 md:left-16 lg:left-24 z-10 hidden md:inline-flex text-[10px] uppercase tracking-[0.35em] text-ivory/75 hover:text-gold-bright">
          Vote for Seagull Band
        </Link>
      </section>

      {/* Campaign signature */}
      <div className="border-b border-border/60 bg-[color:var(--ivory-deep)] text-foreground/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-[10px] sm:text-[11px] uppercase tracking-[0.4em]">
          <span className="text-crimson">Seagull <span className="text-carnival">— For Show</span></span>
          <span className="hidden sm:inline">Carnival Calabar · 2026</span>
          <span>Since 2004</span>
        </div>
      </div>

      {/* ============ OUR STORY: one editorial story ============ */}
      <section id="seagull" className="scroll-mt-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
          <Chapter title="Our Story" />
          <h2 className="mt-10 max-w-5xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] text-crimson text-balance">
            A community that carries Calabar's culture into the street.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-14 md:items-start">
            <div className="md:col-span-8 flex flex-col gap-6 md:gap-8">
              <figure>
                <img src={carnivalOriginals.armsOut.src} alt={carnivalOriginals.armsOut.alt} width={1600} height={1068} loading="lazy" decoding="async" className="h-auto w-full object-contain" />
              </figure>
              <figure>
                <img src={ourStorySecond.url} alt="Carnival dancer in a red and blue feathered costume smiling on the route" width={1920} height={1281} loading="lazy" decoding="async" className="h-auto w-full object-contain" />
              </figure>
            </div>
            <div className="md:col-span-4 md:pt-6 space-y-6 text-lg leading-relaxed text-foreground/80">
              <p>
                Carnival Calabar is held every December in Cross River State, with bands competing in a
                street procession. Seagull Band has taken part since 2004, presenting a new theme,
                costumes and choreography each season.
              </p>
              <p>
                Dancers, designers, artisans and volunteers make the procession, and keep creating long
                after December. Before the procession comes the studio: costumes, headpieces and
                finishing, prepared by Seagull's designers and artisans for each season's theme.
              </p>
              <div className="h-px w-16 bg-gold" />
              <div className="flex flex-col gap-4 text-sm font-medium">
                <a href="https://youtu.be/WzOsWq3Tk1Q?si=XifLGKVZjbfyFFVw" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-carnival hover:text-crimson">
                  <Play className="h-4 w-4" /> Watch the 2025 procession on YouTube<span className="sr-only"> (third-party footage, opens in a new tab)</span>
                </a>
                <a href="https://youtu.be/mZFZ95mVim4?si=a6HBlpuaicTsj8mF" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-carnival hover:text-crimson">
                  <Play className="h-4 w-4" /> Watch the 2024 procession on YouTube<span className="sr-only"> (third-party footage, opens in a new tab)</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
                <Link to="/about" className="inline-flex items-center gap-3 bg-crimson px-8 py-4 text-sm font-medium text-ivory hover:bg-[color:var(--carnival-bright)] transition">
                  Discover our story <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/gallery" className="text-sm font-medium text-carnival hover:text-crimson">Explore the Gallery →</Link>
              </div>
            </div>
          </div>
          <div className="mt-20 grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">
            {quickFacts.map((fact, i) => (
              <QuickFactCard key={fact.label} fact={fact} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent activity */}
      <ThisWeekSection />

      {/* ============ 05 THE CULTURE ============ */}
      <section className="bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-32 grid gap-12 md:grid-cols-12 items-center">
          <figure className="md:col-span-5">
            <img src={carnivalOriginals.dance.src} alt={carnivalOriginals.dance.alt} width={1600} height={1068} loading="lazy" decoding="async" className="w-full aspect-[4/5] object-cover object-[55%_center]" />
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
              <div><div className="font-display text-4xl text-crimson">{MEMBERSHIP_LABEL}</div><div className="eyebrow mt-1">Members</div></div>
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
        <img src={img.hero} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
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
            <img src={img.parade2026Two} alt="Seagull Band performer in crimson plumes on the parade route" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="md:col-span-7">
            <span className="eyebrow !text-gold-bright">Vote for Seagull Band</span>
            <h2 id="vote-explainer" className="mt-6 font-display text-4xl leading-[1.05] text-ivory text-balance md:text-6xl">
              Your vote can carry Seagull further.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/90 md:text-lg">
              Seagull Band will be participating in the official Carnival Calabar digital voting. Voting hasn't started yet — when it opens, the official voting link will be ready on our voting page.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Visit the Seagull voting page", "When voting opens, follow the official voting link", "Share with friends and family"].map((s, i) => (
                <li key={s} className="border-t border-ivory/30 pt-5">
                  <div className="font-display text-3xl text-gold-bright">0{i + 1}</div>
                  <p className="mt-2 text-sm leading-snug text-ivory">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Button asChild className="h-auto whitespace-normal rounded-none bg-ivory px-8 py-4 text-crimson shadow-none hover:bg-ivory/90 focus-visible:ring-gold-bright">
                <Link to="/vote">VOTE FOR SEAGULL <ArrowRight className="h-4 w-4" /></Link>
              </Button>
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
              { k: "Everyone", title: "Vote and follow", body: "Voting hasn't started yet — the official voting link will live on our voting page. Follow our journey.", to: "/vote" as const },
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
