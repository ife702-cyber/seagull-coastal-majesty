import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { biporalMedia } from "@/assets/biporal";
import { PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";

const URL = "https://seagullband.org/gallery/biporal-banana-island";

export const Route = createFileRoute("/gallery/biporal-banana-island")({
  head: () => ({
    meta: [
      { title: "BIPORAL × Sea Gull Band Gallery: Banana Island" },
      { name: "description", content: "Photographs and films from Sea Gull Band's BIPORAL performance in Banana Island, Lagos, on 3rd of October, 2026." },
      { property: "og:title", content: "BIPORAL × Sea Gull Band Gallery" },
      { property: "og:description", content: "The arrival, performance, people and atmosphere of Sea Gull Band at BIPORAL in Banana Island." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: BiporalGallery,
});

function Film({ src, poster, label, className = "", orientation }: { src: string; poster?: string; label: string; className?: string; orientation: "portrait" | "landscape" }) {
  return (
    <div className={`relative overflow-hidden bg-charcoal ${orientation === "portrait" ? "aspect-[9/16]" : "aspect-video"} ${className}`}>
      <video src={src} poster={poster} controls playsInline preload="metadata" aria-label={label} className="h-full w-full object-contain" />
      <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 bg-charcoal/75 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm"><Play className="h-3 w-3 fill-current" /> Film</span>
    </div>
  );
}

function SectionHeading({ number, title, intro }: { number: string; title: string; intro: string }) {
  return (
    <div className="max-w-3xl">
      <div className="eyebrow">Section {number}</div>
      <h2 className="mt-4 font-display text-5xl leading-none text-crimson sm:text-6xl">{title}</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75">{intro}</p>
    </div>
  );
}

function BiporalGallery() {
  return (
    <PageShell>
      <main>
        <header className="relative min-h-[86svh] overflow-hidden bg-charcoal">
          <img src={biporalMedia.hero} alt="Sea Gull Band King and Queen at BIPORAL in Banana Island" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/15" />
          <div className="relative mx-auto flex min-h-[86svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-6 md:pb-20">
            <Link to="/gallery" className="mb-auto inline-flex w-fit items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-ivory/80 transition hover:text-gold"><ArrowLeft className="h-3 w-3" /> Gallery</Link>
            <div className="max-w-5xl reveal">
              <div className="eyebrow !text-gold">Banana Island, Lagos · 3rd of October, 2026</div>
              <h1 className="mt-5 font-display text-[3.15rem] leading-[0.92] text-ivory sm:text-7xl lg:text-8xl">BIPORAL ×<br />SEA GULL BAND</h1>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-5xl px-5 py-20 sm:px-6 md:py-28">
          <div className="eyebrow">The event</div>
          <p className="mt-5 font-display text-4xl leading-tight text-crimson sm:text-5xl">Last week, Sea Gull Band brought a little piece of Carnival Calabar to Banana Island.</p>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-foreground/75">From the preparation backstage to the full performance, the evening was filled with colour, movement, music and the unmistakable Sea Gull spirit.</p>
        </section>

        <section className="bg-[color:var(--ivory-deep)]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-28">
            <SectionHeading number="01" title="THE ARRIVAL" intro="Backstage, costumes and performers getting ready for the night ahead." />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:items-start">
              <img src={biporalMedia.backstage} alt="Sea Gull performer preparing backstage at BIPORAL" loading="lazy" decoding="async" className="min-h-[34rem] w-full object-cover sm:mt-16 lg:col-span-5" />
              <Film src={biporalMedia.latest.queenBackstage.src} poster={biporalMedia.latest.queenBackstage.poster} label="Sea Gull Queen backstage before the BIPORAL performance" orientation="portrait" className="lg:col-span-4 lg:col-start-7" />
              <Film src={biporalMedia.latest.costumeDetail.src} poster={biporalMedia.latest.costumeDetail.poster} label="Costume details prepared for BIPORAL" orientation="landscape" className="sm:col-span-2 lg:col-span-6 lg:col-start-7" />
            </div>
          </div>
        </section>

        <section className="bg-crimson text-ivory">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-32">
            <div className="max-w-4xl"><div className="eyebrow !text-gold">Section 02</div><h2 className="mt-4 font-display text-5xl leading-none text-ivory sm:text-7xl lg:text-8xl">THE PERFORMANCE</h2><p className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory/80">The full spectacle of Carnival Calabar arrived in Banana Island through movement, music and ceremony.</p></div>
            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7"><Film src={biporalMedia.featureFilms[0].src} poster={biporalMedia.featureFilms[0].poster} label="BIPORAL featured performance film" orientation="portrait" className="mx-auto w-full max-w-[34rem]" /></div>
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                <Film src={biporalMedia.latest.kingQueenCandid.src} poster={biporalMedia.latest.kingQueenCandid.poster} label="Sea Gull King and Queen at BIPORAL" orientation="portrait" />
                <Film src={biporalMedia.latest.processionClose.src} poster={biporalMedia.latest.processionClose.poster} label="Sea Gull performers moving through the BIPORAL crowd" orientation="portrait" />
              </div>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
              <img src={biporalMedia.stage[0]} alt="Sea Gull performers filling the BIPORAL stage" loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover lg:col-span-5" />
              <Film src={biporalMedia.widePerformanceOne} poster={biporalMedia.stage[1]} label="Wide view of the BIPORAL performance" orientation="landscape" className="lg:col-span-7" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-32">
          <SectionHeading number="03" title="THE PEOPLE" intro="The King, Queen and performers who carried the Sea Gull spirit into the room." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            <img src={biporalMedia.hero} alt="The Sea Gull Band King and Queen at BIPORAL" loading="lazy" decoding="async" className="aspect-[4/5] h-full w-full object-cover object-top lg:col-span-7" />
            <div className="grid gap-5 lg:col-span-5">
              <img src={biporalMedia.latest.queenGuest} alt="Sea Gull Queen sharing a candid moment with a young guest" loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" />
              <Film src={biporalMedia.latest.kingQueenCandid.src} poster={biporalMedia.latest.kingQueenCandid.poster} label="Sea Gull King and Queen candid moment at BIPORAL" orientation="portrait" />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-12">
            {biporalMedia.stage.slice(1, 5).map((image, index) => (
              <img key={image} src={image} alt={`Sea Gull ensemble performance moment ${index + 1} at BIPORAL`} loading="lazy" decoding="async" className={`aspect-square h-full w-full object-cover ${index % 2 === 0 ? "lg:col-span-4" : "lg:col-span-2"}`} />
            ))}
          </div>
        </section>

        <section className="bg-[color:var(--ivory-deep)]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-28">
            <SectionHeading number="04" title="THE NIGHT" intro="The atmosphere and candid energy surrounding Sea Gull Band's Banana Island appearance." />
            <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center">
              <img src={biporalMedia.latest.queenGuest} alt="Sea Gull Queen sharing the BIPORAL night with a young guest" loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover object-top lg:col-span-8" />
              <div className="lg:col-span-3 lg:col-start-10"><p className="font-display text-3xl leading-tight text-crimson">A night of colour, ceremony and shared energy.</p><p className="mt-5 leading-relaxed text-foreground/75">Every frame carries the warmth and movement of a significant Sea Gull performance beyond Calabar.</p></div>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-12 md:items-start">
              <Film src={biporalMedia.latest.processionClose.src} poster={biporalMedia.latest.processionClose.poster} label="Sea Gull performers moving through the BIPORAL night" orientation="portrait" className="mx-auto w-full max-w-[28rem] md:col-span-5" />
              <div className="grid grid-cols-2 gap-5 md:col-span-7 md:pt-16">
                <img src={biporalMedia.stage[5]} alt="Sea Gull performers under the BIPORAL stage lights" loading="lazy" decoding="async" className="aspect-square h-full w-full object-cover" />
                <img src={biporalMedia.stage[6]} alt="BIPORAL performance finale in Banana Island" loading="lazy" decoding="async" className="aspect-[3/4] h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-28">
          <div className="flex flex-col items-start justify-between gap-8 border-t border-border pt-10 md:flex-row md:items-end">
            <div><div className="eyebrow">Continue exploring</div><h2 className="mt-4 font-display text-4xl text-crimson sm:text-5xl">The story behind the frames.</h2></div>
            <div className="flex flex-col gap-3 sm:flex-row"><Button asChild variant="outline"><Link to="/gallery">All galleries</Link></Button><Button asChild><Link to="/stories/biporal-banana-island">Read the story <ArrowRight /></Link></Button></div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}