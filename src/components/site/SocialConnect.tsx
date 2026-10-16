import { Instagram, Facebook, ArrowUpRight, Youtube } from "lucide-react";
import { socialLinks } from "@/lib/social";
import { TikTokIcon } from "./TikTokIcon";
import { XIcon } from "./XIcon";

/**
 * Premium "Connect With Us" section featuring the band's official
 * Instagram, Facebook and TikTok accounts. No embedded feed: Meta and
 * TikTok require business credentials for live posts.
 */
export function SocialConnect({ className = "" }: { className?: string }) {
  const cards = [
    {
      ...socialLinks.instagram,
      icon: Instagram,
      cta: "Follow Us on Instagram",
      blurb: "Costume reveals, rehearsal reels and parade-day moments.",
    },
    {
      ...socialLinks.facebook,
      icon: Facebook,
      cta: "Follow Us on Facebook",
      blurb: "Announcements, full albums and community updates.",
    },
    {
      ...socialLinks.tiktok,
      icon: TikTokIcon,
      cta: "Follow Us on TikTok",
      blurb: "Short-form video from the road, the studio and backstage.",
    },
    {
      ...socialLinks.youtube,
      icon: Youtube,
      cta: "Watch Us on YouTube",
      blurb: "Full performances, procession films and event highlights.",
    },
    {
      ...socialLinks.x,
      icon: XIcon,
      cta: "Follow Us on X",
      blurb: "News, announcements and carnival-season updates.",
    },
  ];


  return (
    <section className={`border-y border-border/60 bg-[color:var(--ivory-deep)] ${className}`}>
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <div className="eyebrow">Connect With Us</div>
          <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-crimson leading-[1.08] text-balance">
            Follow Seagull Band.
          </h2>
          <div className="mt-5 gold-line w-16" />
          <p className="mt-6 text-foreground/75 leading-relaxed">
            The carnival never really stops. Follow our official accounts for the closest view of
            the studio, the road and everything in between.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.cta} (opens in a new tab)`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-border/70 bg-card p-8 md:p-10 shadow-[var(--shadow-elegant)] transition hover:border-crimson/50"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-crimson/5 transition group-hover:bg-crimson/10"
              />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-crimson text-ivory">
                  <s.icon className="h-5 w-5" />
                </span>
                <div className="mt-6 text-[11px] tracking-[0.28em] uppercase text-foreground/60">
                  {s.label}
                </div>
                <div className="mt-2 font-display text-2xl md:text-3xl text-crimson break-words">
                  {s.handle}
                </div>
                <p className="mt-4 text-sm text-foreground/75 leading-relaxed">{s.blurb}</p>
              </div>
              <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-medium text-crimson">
                {s.cta}
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
