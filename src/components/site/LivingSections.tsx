import { QualityVideo } from "@/components/site/QualityVideo";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Play, Quote, Sparkles } from "lucide-react";
import { useSiteContent, useSiteSetting, type QuoteSettings, type SiteContent } from "@/lib/site-content";
import { img } from "@/assets/images";
import { dryRunEvent, dryRunVideos } from "@/assets/dry-run";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

function ExternalOrInternal({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {label} <ArrowRight className="h-4 w-4" />
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label} <ArrowRight className="h-4 w-4" />
    </a>
  );
}

/** This Week at Seagull: the latest featured update, told as an editorial story. */
export function ThisWeekSection() {
  const { data: updates } = useSiteContent("weekly_update");
  const { data: quote } = useSiteSetting<QuoteSettings>("quote_of_the_week");
  const [film, setFilm] = useState<number | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="eyebrow">This Week at Seagull</div>
      <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-crimson leading-[1.08] text-balance max-w-3xl">
        What the band was up to.
      </h2>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <button
            type="button"
            onClick={() => setFilm(0)}
            aria-label="Play the Carnival dry run film"
            className="group relative block w-full cursor-pointer overflow-hidden rounded-3xl ring-1 ring-border/40 text-left"
          >
            <div className="aspect-[4/3] sm:aspect-[5/4]">
              <img
                src={dryRunVideos[0].poster}
                alt="Seagull Band dancer in red costume and feathered headdress at the Carnival dry run in Calabar"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_30%] transition duration-700 group-hover:scale-[1.025]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,16,24,0.35),transparent_45%)]" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-ivory">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-crimson/90 ring-1 ring-ivory/30 transition group-hover:scale-110">
                <Play className="h-4 w-4 fill-current" />
              </span>
              Watch the dry run
            </span>
          </button>
          <Dialog open={film !== null} onOpenChange={(o) => !o && setFilm(null)}>
            <DialogContent className="max-w-sm border-none bg-transparent p-0 shadow-none sm:max-w-md">
              <DialogTitle className="sr-only">First Carnival Dry Run</DialogTitle>
              {film !== null && (
                <QualityVideo
                  key={film}
                  src={dryRunVideos[film].src}
                  poster={dryRunVideos[film].poster}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-[9/16] w-full rounded-2xl object-cover ring-1 ring-border/40"
                />
              )}
            </DialogContent>
          </Dialog>
          <button
            type="button"
            onClick={() => setFilm(1)}
            aria-label="Play the second Carnival dry run film"
            className="group relative mt-3 block w-full overflow-hidden rounded-2xl ring-1 ring-border/30"
          >
            <img
              src={dryRunVideos[1].poster}
              alt="Seagull Band dancers on the route at the Carnival dry run"
              loading="lazy"
              decoding="async"
              className="aspect-[16/7] h-full w-full object-cover object-[50%_35%]"
            />
            <span className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-full bg-crimson/90 text-ivory ring-1 ring-ivory/30">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
          </button>
        </div>

        <div className="lg:pl-4">
          <div className="eyebrow !text-carnival">Current Activity · Carnival Calabar</div>
          <h3 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl text-crimson leading-[1.08] text-balance uppercase">
            {dryRunEvent.title}
          </h3>
          <p className="mt-3 font-display text-xl sm:text-2xl leading-snug text-foreground">
            {dryRunEvent.location}
          </p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>{dryRunEvent.summary}</p>
          </div>
          <Link
            to="/gallery"
            className="mt-9 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-crimson underline-offset-4 hover:underline"
          >
            SEE THE GALLERY <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">
            Previously:{" "}
            <Link to="/stories/biporal-banana-island" className="text-crimson underline-offset-4 hover:underline">
              BIPORAL × Seagull Band, Banana Island
            </Link>
          </p>
        </div>
      </div>

      {updates?.length ? (
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {updates.map((u) => (
            <article
              key={u.id}
              className="rounded-2xl border border-border p-6 transition hover:border-carnival/50 sm:p-7"
            >
              <div className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1">
                {u.subtitle && <span className="!text-carnival">{u.subtitle}</span>}
                {u.published_at && (
                  <>
                    <span aria-hidden>·</span>
                    <span>
                      {new Date(u.published_at + "T00:00:00Z").toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        timeZone: "UTC",
                      })}
                    </span>
                  </>
                )}
              </div>
              <h3 className="mt-3 font-display text-2xl text-foreground leading-snug text-balance">
                {u.title}
              </h3>
              {u.body && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{u.body}</p>
              )}
              {u.link_url && (
                <ExternalOrInternal
                  href={u.link_url}
                  label={u.link_label || "Read more"}
                  className="mt-5 inline-flex items-center gap-2 text-sm text-crimson underline-offset-4 hover:underline"
                />
              )}
            </article>
          ))}
        </div>
      ) : null}

      {quote?.quote && (
        <figure className="mt-14 flex flex-col justify-center rounded-3xl bg-crimson p-8 text-ivory sm:p-12">
          <Quote className="h-6 w-6 text-gold" />
          <blockquote className="mt-5 font-display text-2xl leading-snug text-balance sm:text-3xl">
            {quote.quote}
          </blockquote>
          <figcaption className="eyebrow mt-6 !text-gold">{quote.attribution}</figcaption>
        </figure>
      )}
    </section>
  );
}

function SpotlightCard({ item, kind }: { item: SiteContent; kind: string }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border">
      {item.image_url && (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={item.image_url}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className="p-6">
        <div className="eyebrow !text-carnival">{kind}</div>
        <h3 className="mt-3 font-display text-2xl text-foreground text-balance">{item.title}</h3>
        {item.subtitle && <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>}
        {item.body && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
        )}
        {item.link_url && (
          <ExternalOrInternal
            href={item.link_url}
            label={item.link_label || "Read the story"}
            className="mt-5 inline-flex items-center gap-2 text-sm text-crimson underline-offset-4 hover:underline"
          />
        )}
      </div>
    </article>
  );
}

const spotlightKinds: Record<string, string> = {
  member_spotlight: "Member Spotlight",
  volunteer_spotlight: "Volunteer Spotlight",
  sponsor_spotlight: "Sponsor Spotlight",
};

/** Member and volunteer spotlights. Sponsor records stay available to editors but are not displayed. */
export function SpotlightsSection() {
  const { data } = useSiteContent(["member_spotlight", "volunteer_spotlight"]);
  if (!data?.length) return null;

  return (
    <section className="border-y border-border/60 bg-[color:var(--ivory-deep)]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="eyebrow">Spotlights</div>
        <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-crimson leading-[1.08] text-balance max-w-3xl">
          The people behind the parade.
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((item) => (
            <SpotlightCard key={item.id} item={item} kind={spotlightKinds[item.type] ?? "Spotlight"} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Featured content that rotates automatically, so returning visitors see
 * something new: sneak peeks, rehearsal photos, behind the scenes films.
 */
export function FeaturedRotator() {
  const { data } = useSiteContent(["featured", "behind_the_scenes"]);
  const [i, setI] = useState(0);
  const count = data?.length ?? 0;

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % count), 7000);
    return () => clearInterval(id);
  }, [count]);

  if (!count || !data) return null;
  const item = data[Math.min(i, count - 1)];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted">
          {data.map((d, idx) => (
            <img
              key={d.id}
              src={d.image_url || img.parade}
              alt={d.title}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                idx === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        <div>
          <div className="eyebrow flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> Featured now
          </div>
          <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl text-crimson leading-[1.08] text-balance">
            {item.title}
          </h2>
          {item.subtitle && <p className="mt-3 eyebrow !text-carnival">{item.subtitle}</p>}
          {item.body && (
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{item.body}</p>
          )}
          {item.link_url && (
            <ExternalOrInternal
              href={item.link_url}
              label={item.link_label || "Take a look"}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm text-ivory transition hover:bg-carnival"
            />
          )}
          {count > 1 && (
            <div className="mt-8 flex gap-2">
              {data.map((d, idx) => (
                <button
                  key={d.id}
                  onClick={() => setI(idx)}
                  aria-label={`Show ${d.title}`}
                  aria-current={idx === i}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === i ? "w-8 bg-crimson" : "w-3 bg-border"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const defaultExperience = [
  {
    title: "Meet the Band",
    body: "Five thousand dancers, drummers, designers and stewards who turn a street into a stage.",
    link_url: "/about",
    link_label: "Meet us",
  },
  {
    title: "Inside Rehearsals",
    body: "Months of choreography, formation drills and late nights before a single costume appears.",
    link_url: "/carnival-experience",
    link_label: "Step inside",
  },
  {
    title: "Meet Our Artisans",
    body: "Beaders, welders, feather workers and seamstresses building every headpiece by hand.",
    link_url: "/beyond-december",
    link_label: "See the craft",
  },
  {
    title: "Stories from Members",
    body: "Why people return to Seagull year after year, from Calabar and from the diaspora.",
    link_url: "/join",
    link_label: "Hear them",
  },
  {
    title: "The History of Seagull",
    body: "From 2004 to today: two decades of themes, awards and cultural leadership.",
    link_url: "/history",
    link_label: "Read the history",
  },
  {
    title: "Experience Carnival Through Our Eyes",
    body: "Photography and film from the parade route, the stage and the crowd.",
    link_url: "/gallery",
    link_label: "Watch and see",
  },
];

/** The Seagull Experience: emotive entry points into the band's story. */
export function SeagullExperience() {
  const { data } = useSiteContent("experience");
  const cards = data?.length
    ? data.map((d) => ({
        title: d.title,
        body: d.body ?? "",
        link_url: d.link_url ?? "/about",
        link_label: d.link_label ?? "Explore",
      }))
    : defaultExperience;

  return (
    <section className="relative overflow-hidden bg-crimson text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow !text-gold">The Seagull Experience</div>
          <h2 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-6xl text-ivory leading-[1.08] md:leading-[1.05] text-balance">
            Come closer than the parade route.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ivory/75">
            Seagull is a year-round community of performers, artisans, volunteers and supporters.
            These are the doors into it.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.title}
              className="group flex flex-col rounded-2xl border border-ivory/15 bg-ivory/5 p-7 backdrop-blur-sm transition hover:border-gold/60 hover:bg-ivory/10"
            >
              <h3 className="font-display text-2xl text-ivory text-balance">{c.title}</h3>
              {c.body && <p className="mt-3 text-sm leading-relaxed text-ivory/70">{c.body}</p>}
              <ExternalOrInternal
                href={c.link_url}
                label={c.link_label}
                className="mt-6 inline-flex items-center gap-2 self-start text-sm text-gold underline-offset-4 group-hover:underline"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
