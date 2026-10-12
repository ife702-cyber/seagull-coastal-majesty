import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Play, X } from "lucide-react";
import { biporalMedia } from "@/assets/biporal";
import { img } from "@/assets/images";
import { PageHeader, PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";

const {
  about, parade, g1, g2, g3, g4, history, awards: awardsImg, gPeacock,
  gTroupe, gFloat, gLineup, gAward, vParade, vStage, gxRoyal, gxPlume,
  gxGala, gxJoy, gxLine, gxStage, gxMasks, gxGold, carnival2023One,
  carnival2023Two, carnival2023Three, carnival2023Four, carnival2023Five,
  carnival2023Six, carnival2023Seven,
} = img;

export const Route = createFileRoute("/gallery/")({
  head: () => ({
    meta: [
      { title: "Gallery: Seagull Band" },
      { name: "description", content: "Explore Seagull Band's featured events, Carnival Calabar archive, performances, portraits and cultural moments." },
      { property: "og:title", content: "Gallery: Seagull Band" },
      { property: "og:description", content: "A visual archive of Seagull Band's performances, people and cultural journey." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://seagullband.org/gallery" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/gallery" }],
  }),
  component: Gallery,
});

type Item = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  credit: string;
  span: string;
};

type Section = {
  group: "Carnival Calabar" | "Seagull Moments";
  eyebrow: string;
  title: string;
  items: Item[];
};

const sections: Section[] = [
  {
    group: "Carnival Calabar",
    eyebrow: "After Dark",
    title: "Night & Stage",
    items: [
      { type: "video", src: vParade, poster: gFloat, alt: "Seagull Band parade float in motion", caption: "The illuminated Seagull float rolls down the parade route on carnival night.", credit: "Video: Seagull Band Media Team, 2025", span: "col-span-2 row-span-2" },
      { type: "image", src: gxStage, alt: "Dancers performing on stage in white and red plumes", caption: "An indoor stage set in white and red plumes.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: gFloat, alt: "Illuminated Seagull float on parade night", caption: "The signature Seagull float, Indelible Imprints, lit against the Calabar night.", credit: "Photo: Seagull Band Media Team, 2025", span: "" },
      { type: "video", src: vStage, poster: gAward, alt: "Awards ceremony highlights", caption: "Highlights from the awards night honouring Seagull Band's 2025 season.", credit: "Video: Seagull Band Media Team, 2025", span: "col-span-2" },
    ],
  },
  {
    group: "Carnival Calabar",
    eyebrow: "2023 Archive",
    title: "Parade of the Bands",
    items: [
      { type: "image", src: carnival2023One, alt: "Young performer smiling in a towering crimson plume headdress", caption: "A young performer in a towering crimson plume headdress, beaded and bright.", credit: "Photo: Seagull Band Archives, 2023", span: "col-span-2 row-span-2" },
      { type: "image", src: carnival2023Two, alt: "Performer with golden flame wings on the night stage", caption: "Wings of gold and flame light up the Parade of the Bands stage at night.", credit: "Photo: Seagull Band Archives, 2023", span: "row-span-2" },
      { type: "image", src: carnival2023Three, alt: "Three dancers in blue dresses and red feather headdresses at night", caption: "Three dancers in blue and crimson feathers under the stadium lights.", credit: "Photo: Seagull Band Archives, 2023", span: "row-span-2" },
      { type: "image", src: carnival2023Four, alt: "Dancers in sequinned crimson dresses on the parade route", caption: "Young dancers in sequinned crimson move together along the route.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
      { type: "image", src: carnival2023Five, alt: "Dancers in traditional green and crimson dresses", caption: "Traditional green and crimson dress in the Parade of the Bands.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
      { type: "image", src: carnival2023Six, alt: "Children dancing in matching printed costumes", caption: "The youngest revellers dance through the streets in matching prints.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
      { type: "image", src: carnival2023Seven, alt: "Young performers in violet and gold marching the route", caption: "Young performers in violet and gold march the route.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
    ],
  },
  {
    group: "Seagull Moments",
    eyebrow: "Up Close",
    title: "Regalia & Portraits",
    items: [
      { type: "image", src: about, alt: "Portrait in headdress", caption: "Portrait of a Seagull performer in full ceremonial headdress.", credit: "Photo: Seagull Band Archives, 2025", span: "col-span-2 row-span-2" },
      { type: "image", src: g4, alt: "Solo performer", caption: "A solo performer strikes a pose in full carnival regalia.", credit: "Photo: Seagull Band Archives, 2025", span: "row-span-2" },
      { type: "image", src: gPeacock, alt: "Young performer in peacock costume", caption: "A young performer in a peacock-inspired costume with drum motifs.", credit: "Photo: Seagull Band Archives, 2025", span: "row-span-2" },
      { type: "image", src: g2, alt: "Costume detail", caption: "Beadwork and feather detail from the Coastal Majesty costume line.", credit: "Photo: Seagull Band Design Studio, 2025", span: "" },
      { type: "image", src: gxGold, alt: "Members in gold and crimson costumes posing together", caption: "Gold and crimson, a portrait taken before the route.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: gxJoy, alt: "Smiling performer in winged red feather costume", caption: "Joy on the route, winged feathers catching the afternoon light.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: gxGala, alt: "Senator Florence Ita-Giwa in headdress seated with band members", caption: "Senator Florence Ita-Giwa in ceremonial headdress at a band gathering.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: gxPlume, alt: "Dancer in full red plume headdress and boots", caption: "Full plume regalia, crimson from crown to boot.", credit: "Photo: Seagull Band Archives", span: "col-span-2 row-span-2" },
      { type: "image", src: g1, alt: "Dancer mid-performance", caption: "A lead dancer captured mid-step during the Coastal Majesty presentation.", credit: "Photo: Seagull Band Archives, 2025", span: "row-span-2" },
      { type: "image", src: gxMasks, alt: "Oversized carnival head sculptures beside performers", caption: "Oversized head sculptures wait to join the procession.", credit: "Photo: Seagull Band Media Team", span: "row-span-2" },
    ],
  },
  {
    group: "Seagull Moments",
    eyebrow: "The Archive",
    title: "Seasons Past",
    items: [
      { type: "image", src: gxRoyal, alt: "Band leaders in red rose gown and gold cape on the parade route", caption: "The band's leading couple opens the route in a rose gown and gold cape.", credit: "Photo: Seagull Band Archives", span: "col-span-2 row-span-2" },
      { type: "image", src: gxLine, alt: "Line of dancers in matching red feather costumes", caption: "The front line moves as one in matching crimson plumes.", credit: "Photo: Seagull Band Archives", span: "row-span-2" },
      { type: "image", src: g3, alt: "Group of performers", caption: "Members of Seagull Band gathered before taking the parade route.", credit: "Photo: Seagull Band Archives, 2025", span: "" },
      { type: "image", src: parade, alt: "Parade at dusk", caption: "The Seagull contingent moves along the parade route as the sun sets.", credit: "Photo: Seagull Band Archives, 2025", span: "" },
      { type: "image", src: gTroupe, alt: "Troupe portrait in feathers and sequins", caption: "Members of Seagull Band pose in feathered and sequined costumes.", credit: "Photo: Seagull Band Archives, 2025", span: "" },
      { type: "image", src: gAward, alt: "Senator Florence Ita-Giwa receiving recognition on stage", caption: "Senator Florence Ita-Giwa receives a plaque of recognition on the Carnival stage.", credit: "Photo: Cross River State Carnival Commission, 2025", span: "" },
      { type: "image", src: gLineup, alt: "Seagull Band leadership and guests on stage", caption: "Senator Florence Ita-Giwa with dignitaries at the Carnival Calabar gala.", credit: "Photo: Cross River State Carnival Commission, 2025", span: "col-span-2" },
      { type: "image", src: history, alt: "Archival photograph", caption: "From the archives: an early Seagull Band presentation.", credit: "Photo: Seagull Band Historical Archive", span: "" },
      { type: "image", src: awardsImg, alt: "Award trophy", caption: "One of many Band of the Year honours won by Seagull Band.", credit: "Photo: Seagull Band Archives", span: "" },
    ],
  },
];

const allItems = sections.flatMap((section) => section.items);

// Third-party procession films hosted on YouTube. Not produced by Seagull Band.
const externalFilms = [
  { id: "WzOsWq3Tk1Q", url: "https://youtu.be/WzOsWq3Tk1Q", title: "Carnival Calabar 2025 procession" },
  { id: "mZFZ95mVim4", url: "https://youtu.be/mZFZ95mVim4", title: "Carnival Calabar 2024 procession" },
];

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const total = allItems.length;
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + total) % total));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open === null]);

  const openAt = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = () => {
    setOpen(null);
    lastFocus.current?.focus();
  };

  return (
    <PageShell>
      <PageHeader tone="violet" eyebrow="Gallery" title="Frames of Coastal Majesty." intro="A visual record of the performances, people and cultural moments that shape Seagull Band." image={gFloat} />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
        <div className="mb-7 flex items-center gap-4">
          <span className="eyebrow">Featured Story</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <div className="group relative min-h-[38rem] overflow-hidden bg-charcoal md:min-h-[44rem]">
          <img src={biporalMedia.hero} alt="Seagull Band King and Queen at BIPORAL in Banana Island" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.02]" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-charcoal/10" />
          <div className="relative flex min-h-[38rem] flex-col justify-end p-6 sm:p-10 md:min-h-[44rem] md:p-14">
            <div className="eyebrow !text-gold">Featured</div>
            <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] text-ivory sm:text-6xl lg:text-8xl">BIPORAL × SEAGULL BAND</h1>
            <p className="mt-5 font-display text-2xl text-ivory sm:text-3xl">When the Carnival Came to Banana Island</p>
            <p className="mt-3 text-sm text-ivory/80">Banana Island, Lagos · 3rd of October, 2026</p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80">Seagull Band brought the energy, colour and spectacle of Carnival Calabar to Banana Island for the BIPORAL event.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg"><Link to="/gallery/biporal-banana-island">View event <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="border-ivory/50 bg-charcoal/20 text-ivory hover:bg-ivory hover:text-crimson"><Link to="/stories/biporal-banana-island">Read the story <ArrowRight /></Link></Button>
            </div>
          </div>
        </div>
      </section>

      {sections.map((section, index) => {
        const showGroup = index === 0 || sections[index - 1]?.group !== section.group;
        return (
          <section key={section.title} className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 md:pb-28">
            {showGroup && <div className="mb-12 border-b border-border pb-5"><div className="eyebrow">{section.group}</div></div>}
            <div className="mb-8 md:mb-10">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{section.eyebrow}</div>
              <h2 className="mt-2 font-display text-4xl leading-tight text-crimson md:text-5xl">{section.title}</h2>
            </div>
            <div className="grid grid-flow-row-dense auto-rows-[160px] sm:auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
              {section.items.map((item) => {
                const itemIndex = allItems.indexOf(item);
                return (
                  <Button key={itemIndex} variant="ghost" onClick={() => openAt(itemIndex)} aria-label={`Open ${item.type === "video" ? "video" : "photo"}: ${item.caption}`} className={`group relative h-auto overflow-hidden rounded-sm p-0 focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 ${item.span}`}>
                    <img src={item.type === "video" ? item.poster : item.src} alt={item.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-80 md:opacity-0 md:transition md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />
                    {item.type === "video" && <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-crimson"><Play className="h-4 w-4 fill-current" /></span>}
                    <span className="absolute inset-x-0 bottom-0 p-3 text-left text-xs leading-snug text-ivory md:translate-y-2 md:opacity-0 md:transition md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">{item.caption}</span>
                  </Button>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 md:pb-28" aria-labelledby="procession-films">
        <div className="mb-12 border-b border-border pb-5"><div className="eyebrow">Procession Films</div></div>
        <h2 id="procession-films" className="font-display text-4xl leading-tight text-crimson md:text-5xl">Watch the procession</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Full Carnival Calabar procession coverage, published by third parties on YouTube. Footage belongs to its original publishers and opens on their channel.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {externalFilms.map((film) => (
            <a key={film.id} href={film.url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-sm bg-card ring-1 ring-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
              <div className="relative aspect-video overflow-hidden bg-charcoal">
                <img src={`https://i.ytimg.com/vi/${film.id}/hqdefault.jpg`} alt={`Thumbnail for ${film.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-ivory/95 text-crimson shadow-lg"><Play className="h-6 w-6 fill-current" /></span></span>
              </div>
              <div className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center sm:gap-4">
                <div>
                  <div className="font-display text-2xl text-foreground">{film.title}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">Third-party footage · YouTube</div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-crimson">Watch on YouTube <ExternalLink className="h-4 w-4" /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {open !== null && allItems[open] && (
        <div role="dialog" aria-modal="true" aria-label={`${allItems[open].type === "video" ? "Video" : "Photo"} ${open + 1} of ${total}`} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-crimson/95 p-5 backdrop-blur-sm" onClick={close}>
          <Button ref={closeRef} variant="ghost" size="icon" onClick={close} aria-label="Close gallery" className="absolute right-5 top-5 h-11 w-11 border border-ivory/40 text-ivory hover:bg-ivory hover:text-crimson"><X /></Button>
          <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous" className="absolute left-2 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full border border-ivory/40 bg-crimson/60 text-ivory hover:bg-ivory hover:text-crimson md:left-6"><ChevronLeft /></Button>
          <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next" className="absolute right-2 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full border border-ivory/40 bg-crimson/60 text-ivory hover:bg-ivory hover:text-crimson md:right-6"><ChevronRight /></Button>
          {allItems[open].type === "video" ? <video key={open} src={allItems[open].src} poster={allItems[open].poster} controls playsInline preload="metadata" className="max-h-[74vh] max-w-full object-contain" onClick={(event) => event.stopPropagation()} /> : <img key={open} src={allItems[open].src} alt={allItems[open].alt} decoding="async" className="max-h-[74vh] max-w-full object-contain" onClick={(event) => event.stopPropagation()} />}
          <div className="mt-5 max-w-2xl px-10 text-center text-ivory" onClick={(event) => event.stopPropagation()}><p>{allItems[open].caption}</p><p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-ivory/75">{allItems[open].credit} · {open + 1} / {total}</p></div>
        </div>
      )}
    </PageShell>
  );
}