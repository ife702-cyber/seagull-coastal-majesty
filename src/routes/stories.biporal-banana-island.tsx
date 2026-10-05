import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Instagram, Play } from "lucide-react";
import { biporalMedia } from "@/assets/biporal";
import { PageShell } from "@/components/site/PageShell";
import { socialLinks } from "@/lib/social";

const URL = "https://seagullband.org/stories/biporal-banana-island";

export const Route = createFileRoute("/stories/biporal-banana-island")({
  head: () => ({
    meta: [
      { title: "BIPORAL × Sea Gull Band: When Carnival Came to Banana Island" },
      { name: "description", content: "Sea Gull Band brought the colour, movement and spirit of Carnival Calabar to BIPORAL in Banana Island, Lagos." },
      { property: "og:title", content: "BIPORAL × Sea Gull Band" },
      { property: "og:description", content: "When the Carnival Came to Banana Island. A cinematic story from Sea Gull Band's BIPORAL performance in Lagos on 3rd of October, 2026." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "BIPORAL × SEA GULL BAND",
          alternativeHeadline: "When the Carnival Came to Banana Island",
          datePublished: "2026-10-03",
          mainEntityOfPage: URL,
          author: { "@type": "Organization", name: "Sea Gull Band" },
          publisher: { "@type": "Organization", name: "Sea Gull Band" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://seagullband.org/" },
            { "@type": "ListItem", position: 2, name: "Stories", item: "https://seagullband.org/news" },
            { "@type": "ListItem", position: 3, name: "BIPORAL × Sea Gull Band", item: URL },
          ],
        }),
      },
    ],
  }),
  component: BiporalStory,
});

function MediaVideo({ src, poster, label, className = "", orientation }: { src: string; poster?: string; label: string; className?: string; orientation: "portrait" | "landscape" }) {
  return (
    <div className={`relative overflow-hidden bg-charcoal ${orientation === "portrait" ? "aspect-[9/16]" : "aspect-video"} ${className}`}>
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        aria-label={label}
        className="h-full w-full object-contain"
      />
      <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 bg-charcoal/75 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm">
        <Play className="h-3 w-3 fill-current" /> Film
      </span>
    </div>
  );
}

function BiporalStory() {
  return (
    <PageShell>
      <article>
        <header className="relative min-h-[88svh] overflow-hidden bg-charcoal">
          <img
            src={biporalMedia.hero}
            alt="Sea Gull Band King and Queen in red and gold at BIPORAL in Banana Island"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/25" />
          <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-6 md:pb-20">
            <nav aria-label="Breadcrumb" className="mb-auto flex items-center gap-2 pt-2 text-[10px] uppercase tracking-[0.2em] text-ivory/75">
              <Link to="/news" className="transition hover:text-gold">Stories</Link>
              <span aria-hidden>/</span>
              <span>BIPORAL</span>
            </nav>
            <div className="max-w-5xl reveal">
              <div className="eyebrow !text-gold">Banana Island, Lagos · 3rd of October, 2026</div>
              <h1 className="mt-5 font-display text-[3.25rem] leading-[0.92] text-ivory sm:text-7xl lg:text-8xl">
                BIPORAL ×<br />SEA GULL BAND
              </h1>
              <p className="mt-6 max-w-2xl font-display text-2xl leading-tight text-ivory sm:text-4xl">
                When the Carnival Came to Banana Island
              </p>
            </div>
          </div>
        </header>

        <section className="bg-[color:var(--ivory-deep)]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-32">
            <div className="mx-auto max-w-3xl text-center">
              <div className="eyebrow">The featured film</div>
              <h2 className="mt-5 font-display text-4xl leading-[1.08] text-crimson sm:text-6xl">
                A little piece of Calabar came to Banana Island.
              </h2>
              <div className="gold-line mx-auto mt-8 w-12" />
              <p className="mx-auto mt-8 max-w-xl text-base font-light leading-relaxed text-foreground/65 sm:text-lg">
                What started as another performance quickly became one of the night&apos;s standout moments.
              </p>
            </div>
            <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:items-start md:mt-24">
              {biporalMedia.featureFilms.map((film, index) => (
                <figure
                  key={film.src}
                  className={`group ${index === 0 ? "sm:mt-16" : index === 1 ? "sm:-mt-8" : "sm:mt-32"}`}
                >
                  <MediaVideo
                    src={film.src}
                    poster={film.poster}
                    label={`BIPORAL featured performance film ${index + 1}`}
                    orientation="portrait"
                    className={`w-full ring-1 ring-border/40 transition duration-500 group-hover:-translate-y-1 ${index === 1 ? "shadow-[var(--shadow-elegant)]" : "shadow-lg"}`}
                  />
                  <figcaption className="mt-6 flex items-center justify-between border-b border-crimson/10 pb-4 text-[10px] uppercase tracking-[0.18em]">
                    <span className="font-semibold text-crimson">Film {String(index + 1).padStart(2, "0")}</span>
                    <span className="font-light text-foreground/45">Banana Island</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="eyebrow">The story</div>
              <h2 className="mt-4 font-display text-5xl leading-none text-crimson sm:text-6xl">THE ARRIVAL</h2>
              <p className="mt-7 text-lg leading-relaxed text-foreground/75">
                Before the performance, there was the transformation: costumes, movement, music and the unmistakable anticipation that comes before Sea Gull takes the stage.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              <img src={biporalMedia.backstage} alt="Sea Gull performer backstage at BIPORAL" loading="lazy" decoding="async" className="min-h-[30rem] w-full object-cover sm:mt-20" />
              <MediaVideo src={biporalMedia.latest.queenBackstage.src} poster={biporalMedia.latest.queenBackstage.poster} label="Sea Gull Queen backstage before the BIPORAL performance" orientation="portrait" />
              <img src={biporalMedia.latest.queenGuest} alt="Sea Gull Queen sharing a candid moment with a young guest at BIPORAL" loading="lazy" decoding="async" className="min-h-[26rem] w-full object-cover sm:col-span-2 sm:w-2/3 sm:justify-self-end" />
            </div>
          </div>
        </section>

        <section className="bg-crimson text-ivory">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-32">
            <div className="max-w-4xl">
              <div className="eyebrow !text-gold">The room changed</div>
              <h2 className="mt-4 font-display text-5xl leading-none text-ivory sm:text-7xl lg:text-8xl">THE PERFORMANCE</h2>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory/80">
                And then, the room changed. Sea Gull brought the spectacle of Carnival Calabar into an entirely different setting, turning the evening into a celebration of movement, culture and performance.
              </p>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-12">
              <div className="space-y-5 md:col-span-7">
                <MediaVideo src={biporalMedia.latest.costumeDetail.src} poster={biporalMedia.latest.costumeDetail.poster} label="BIPORAL costume details before the performance" orientation="landscape" />
                <div className="grid grid-cols-2 gap-5">
                  <img src={biporalMedia.stage[0]} alt="The Sea Gull ensemble at BIPORAL" loading="lazy" decoding="async" className="aspect-square h-full w-full object-cover" />
                  <img src={biporalMedia.stage[3]} alt="Sea Gull performers beneath vivid stage lights" loading="lazy" decoding="async" className="aspect-square h-full w-full object-cover" />
                </div>
              </div>
              <div className="grid gap-5 md:col-span-5">
                <MediaVideo src={biporalMedia.latest.queenBackstage.src} poster={biporalMedia.latest.queenBackstage.poster} label="Sea Gull Queen before the BIPORAL performance" orientation="portrait" />
                <MediaVideo src={biporalMedia.latest.kingQueenCandid.src} poster={biporalMedia.latest.kingQueenCandid.poster} label="Sea Gull King and Queen together at BIPORAL" orientation="portrait" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-32">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="eyebrow">Faces of the evening</div>
              <h2 className="mt-4 font-display text-5xl leading-none text-crimson sm:text-6xl">THE PEOPLE</h2>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-foreground/75">
                Beyond the costumes and choreography, the performance was about people: the performers who carried the energy, the audience who received it, and the shared moment that made the evening memorable.
              </p>
              <img src={biporalMedia.hero} alt="The Sea Gull Band King and Queen at BIPORAL" loading="lazy" decoding="async" className="mt-12 aspect-[3/4] w-full object-cover object-top" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:pt-24">
              <img src={biporalMedia.backstage} alt="Performer candid at the BIPORAL event" loading="lazy" decoding="async" className="aspect-[3/4] h-full w-full object-cover" />
              <img src={biporalMedia.latest.queenGuest} alt="Sea Gull Queen with a young guest at Banana Island" loading="lazy" decoding="async" className="aspect-[3/4] h-full w-full object-cover sm:mt-20" />
              <MediaVideo src={biporalMedia.latest.processionClose.src} poster={biporalMedia.latest.processionClose.poster} label="Sea Gull performers arriving through the BIPORAL crowd" orientation="portrait" className="sm:col-span-2 sm:mx-auto sm:w-2/3" />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {biporalMedia.stage.slice(1, 5).map((image, index) => (
              <img key={image} src={image} alt={`Sea Gull ensemble and audience moment ${index + 1} at BIPORAL`} loading="lazy" decoding="async" className={`h-full w-full object-cover ${index % 2 === 0 ? "aspect-[3/4] sm:mt-10" : "aspect-square"}`} />
            ))}
          </div>
        </section>

        <section className="border-y border-border/60 bg-[color:var(--ivory-deep)]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-32">
            <div className="mx-auto max-w-3xl text-center">
              <div className="eyebrow">Beyond the parade route</div>
              <h2 className="mt-4 font-display text-4xl leading-[1.02] text-crimson sm:text-6xl">A LITTLE BIT OF CALABAR, IN LAGOS</h2>
              <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-foreground/75">
                Sea Gull Band was born from the spirit of Carnival Calabar, but its story has never belonged to one street or one day on the calendar. Wherever the band performs, it carries a piece of Cross River with it: its colour, creativity, rhythm and sense of spectacle.
              </p>
            </div>
            <img src={biporalMedia.performer} alt="Sea Gull performer carrying the colour and spectacle of Calabar to Lagos" loading="lazy" decoding="async" className="mx-auto mt-14 max-h-[52rem] w-full max-w-4xl object-cover object-top" />
            <MediaVideo src={biporalMedia.latest.processionClose.src} poster={biporalMedia.latest.processionClose.poster} label="Sea Gull performers moving through the BIPORAL night" orientation="portrait" className="mx-auto mt-10 w-full max-w-[28rem]" />
          </div>
        </section>

        <section className="bg-charcoal text-ivory">
          <div className="mx-auto max-w-5xl px-5 py-24 text-center sm:px-6 md:py-36">
            <div className="eyebrow !text-gold">BIPORAL · 3rd of October, 2026</div>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] text-ivory sm:text-7xl">THE CARNIVAL NEVER REALLY STOPS.</h2>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ivory/75">
              BIPORAL was another chapter in the journey. And if this performance was anything to go by, there is plenty more to come.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/gallery" hash="biporal" className="inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition hover:bg-ivory">
                Explore the Gallery <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 border border-ivory/40 px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition hover:border-gold hover:text-gold">
                <Instagram className="h-4 w-4" /> Follow Sea Gull
              </a>
            </div>
            <Link to="/news" className="mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ivory/60 transition hover:text-gold">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to stories
            </Link>
          </div>
        </section>
      </article>
    </PageShell>
  );
}