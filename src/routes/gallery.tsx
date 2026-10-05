// ============= Full file contents =============

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { X, Play } from "lucide-react";
import { img } from "@/assets/images";
import { biporalMedia } from "@/assets/biporal";
const { hero, about, parade, g1, g2, g3, g4, history, awards: awardsImg, gPeacock, gTroupe, gFloat, gLineup, gAward, vParade, vStage, gxRoyal, gxPlume, gxGala, gxJoy, gxHarvest, gxLine, gxStage, gxMasks, gxGold, parade2026One, parade2026Two, parade2026Three, parade2026Four, parade2026Five, parade2026Six, parade2026Seven, parade2026Eight, parade2026Nine, carnival2023One, carnival2023Two, carnival2023Three, carnival2023Four, carnival2023Five, carnival2023Six, carnival2023Seven } = img;

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/gallery" },
      { title: "Gallery: Seagull Band" },
      { name: "description", content: "Portraits, details and moments from Seagull Band's performances at Carnival Calabar." },
      { property: "og:title", content: "Gallery: Seagull Band" },
      { property: "og:description", content: "A visual archive of Coastal Majesty." },
      { property: "og:type", content: "website" },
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
  eyebrow: string;
  title: string;
  items: Item[];
};

const sections: Section[] = [
  {
    eyebrow: "October 2026 · Banana Island, Lagos",
    title: "BIPORAL — BANANA ISLAND",
    items: [
      { type: "video", src: biporalMedia.performance, poster: biporalMedia.featuredPoster, alt: "Sea Gull Band performing at BIPORAL", caption: "Performance: Sea Gull brings Carnival Calabar to Banana Island.", credit: "Video: Sea Gull Band Media Team, October 2026", span: "col-span-2 row-span-2" },
      { type: "video", src: biporalMedia.featured, poster: biporalMedia.featuredPoster, alt: "BIPORAL featured performance film", caption: "Performance: the full featured edit from Sea Gull Band's night at BIPORAL.", credit: "Video: Sea Gull Band Media Team, October 2026", span: "row-span-2" },
      { type: "image", src: biporalMedia.hero, alt: "Sea Gull Band King and Queen at BIPORAL", caption: "People: the King and Queen in ceremonial crimson and gold.", credit: "Photo: Sea Gull Band Media Team, October 2026", span: "row-span-2" },
      { type: "video", src: biporalMedia.backstageVideo, poster: biporalMedia.backstage, alt: "Performers preparing backstage at BIPORAL", caption: "Behind the Scenes: the transformation before Sea Gull takes the stage.", credit: "Video: Sea Gull Band Media Team, October 2026", span: "row-span-2" },
      { type: "image", src: biporalMedia.performer, alt: "Sea Gull performer in gold and crimson at BIPORAL", caption: "People: a performer carries the colour of Calabar into the night.", credit: "Photo: Sea Gull Band Media Team, October 2026", span: "" },
      { type: "image", src: biporalMedia.backstage, alt: "Sea Gull performer backstage in Banana Island", caption: "Behind the Scenes: quiet focus before the performance.", credit: "Photo: Sea Gull Band Media Team, October 2026", span: "" },
      { type: "video", src: biporalMedia.queen, poster: biporalMedia.performer, alt: "Sea Gull Queen performance at BIPORAL", caption: "Performance: movement, colour and ceremony in Banana Island.", credit: "Video: Sea Gull Band Media Team, October 2026", span: "" },
      { type: "video", src: biporalMedia.king, poster: biporalMedia.hero, alt: "Sea Gull King at BIPORAL", caption: "People: the King prepares for the next movement.", credit: "Video: Sea Gull Band Media Team, October 2026", span: "" },
      { type: "video", src: biporalMedia.night, poster: biporalMedia.hero, alt: "BIPORAL night performance highlight", caption: "The Night: a final burst of Carnival energy in Lagos.", credit: "Video: Sea Gull Band Media Team, October 2026", span: "col-span-2" },
    ],
  },
  {
    eyebrow: "2026",
    title: "The 2026 Procession.",
    items: [
      { type: "image", src: parade2026Three, alt: "Seagull Band procession in crimson and gold carnival costumes", caption: "Crimson, gold and ceremony on the Carnival Calabar parade route.", credit: "Photo: Seagull Band Archives", span: "col-span-2 row-span-2" },
      { type: "image", src: parade2026Two, alt: "Three Seagull Band participants walking in red carnival costumes", caption: "A procession portrait in Seagull Band's signature crimson and gold.", credit: "Photo: Seagull Band Archives", span: "row-span-2" },
      { type: "image", src: parade2026Eight, alt: "Women performing in orange blue and red carnival costumes", caption: "Colour, rhythm and movement come together on the parade route.", credit: "Photo: Seagull Band Archives", span: "row-span-2" },
      { type: "image", src: parade2026One, alt: "Seagull Band performers dancing in crimson costumes", caption: "A lively exchange between performers during the procession.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: parade2026Four, alt: "Seagull Band performers greeting each other during the parade", caption: "A warm greeting at the heart of the procession.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: parade2026Six, alt: "Female Seagull Band performer dancing with arms extended", caption: "A joyful dance framed by crimson feathers and gold.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: parade2026Seven, alt: "Seagull Band performer dancing in a layered crimson costume", caption: "Movement and pageantry in a richly layered carnival costume.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: parade2026Nine, alt: "Wide view of Seagull Band performers leading a carnival float", caption: "The band advances before its ceremonial float and the gathered crowd.", credit: "Photo: Seagull Band Archives", span: "col-span-2" },
      { type: "image", src: parade2026Five, alt: "Five Seagull Band performers gathered in red and gold costumes", caption: "Band members gather in full regalia beside the float.", credit: "Photo: Seagull Band Archives", span: "col-span-2" },
    ],
  },
  {
    eyebrow: "After Dark",
    title: "Night & Stage.",
    items: [
      { type: "video", src: vParade, poster: gFloat, alt: "Seagull Band parade float in motion", caption: "The illuminated Seagull float rolls down the parade route on carnival night.", credit: "Video: Seagull Band Media Team, 2025", span: "col-span-2 row-span-2" },
      { type: "image", src: gxStage, alt: "Dancers performing on stage in white and red plumes", caption: "An indoor stage set in white and red plumes.", credit: "Photo: Seagull Band Archives", span: "" },
      { type: "image", src: gFloat, alt: "Illuminated Seagull float on parade night", caption: "The signature Seagull float, 'Indelible Imprints', lit against the Calabar night.", credit: "Photo: Seagull Band Media Team, 2025", span: "" },
      { type: "video", src: vStage, poster: gAward, alt: "Awards ceremony highlights", caption: "Highlights from the awards night honouring Seagull Band's 2025 season.", credit: "Video: Seagull Band Media Team, 2025", span: "col-span-2" },
    ],
  },
  {
    eyebrow: "2023",
    title: "Parade of the Bands 2023.",
    items: [
      { type: "image", src: carnival2023One, alt: "Young performer smiling in a towering crimson plume headdress", caption: "A young performer in a towering crimson plume headdress, beaded and bright.", credit: "Photo: Seagull Band Archives, 2023", span: "col-span-2 row-span-2" },
      { type: "image", src: carnival2023Two, alt: "Performer with golden flame wings on the night stage", caption: "Wings of gold and flame light up the Parade of the Bands stage at night.", credit: "Photo: Seagull Band Archives, 2023", span: "row-span-2" },
      { type: "image", src: carnival2023Three, alt: "Three dancers in blue dresses and red feather headdresses at night", caption: "Three dancers in blue and crimson feathers under the stadium lights.", credit: "Photo: Seagull Band Archives, 2023", span: "row-span-2" },
      { type: "image", src: carnival2023Four, alt: "Dancers in sequinned crimson dresses on the parade route", caption: "Young dancers in sequinned crimson move together along the route.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
      { type: "image", src: carnival2023Five, alt: "Dancers in traditional green and crimson dresses", caption: "Traditional green and crimson dress in the 2023 Parade of the Bands.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
      { type: "image", src: carnival2023Six, alt: "Children dancing in matching printed costumes", caption: "The youngest revellers dance through the streets in matching prints.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
      { type: "image", src: carnival2023Seven, alt: "Young performers in violet and gold marching the route", caption: "Young performers in violet and gold march the 2023 route.", credit: "Photo: Seagull Band Archives, 2023", span: "" },
    ],
  },
  {
    eyebrow: "Up Close",
    title: "Regalia & Portraits.",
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
    eyebrow: "The Archive",
    title: "Seasons Past.",
    items: [
      { type: "image", src: gxRoyal, alt: "Band leaders in red rose gown and gold cape on the parade route", caption: "The band's leading couple opens the route in a rose gown and gold cape.", credit: "Photo: Seagull Band Archives", span: "col-span-2 row-span-2" },
      { type: "image", src: gxLine, alt: "Line of dancers in matching red feather costumes", caption: "The front line moves as one in matching crimson plumes.", credit: "Photo: Seagull Band Archives", span: "row-span-2" },
      { type: "image", src: hero, alt: "Performers at sunset", caption: "Coastal Majesty opening procession at golden hour.", credit: "Photo: Seagull Band Archives, 2025", span: "row-span-2" },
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

const allItems: Item[] = sections.flatMap((s) => s.items);

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Gallery"
        title="Frames of Coastal Majesty."
        intro="A curated visual archive, portraits, textures, and streets alive with light and movement."
        image={parade2026Five}
      />

      {/* Featured video */}
      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <div className="text-center mb-10 reveal">
          <div className="eyebrow">In Motion</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Watch Seagull Band in Action.</h2>
        </div>
        <div className="flex flex-col gap-8">
          <a
            href="https://youtu.be/WzOsWq3Tk1Q?si=XifLGKVZjbfyFFVw"
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-lg shadow-elegant bg-charcoal reveal group"
          >
            <div className="relative aspect-video w-full">
              <img
                src={gFloat}
                alt="Seagull Band 2025 procession preview"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-ivory/90 text-crimson shadow-lg transition group-hover:scale-110">
                  <Play className="h-6 w-6 fill-current" />
                </span>
                <span className="text-ivory text-sm font-medium tracking-wide">Experience the 2025 procession</span>
              </div>
            </div>
          </a>
          <a
            href="https://youtu.be/mZFZ95mVim4?si=a6HBlpuaicTsj8mF"
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-lg shadow-elegant bg-charcoal reveal group"
          >
            <div className="relative aspect-video w-full">
              <img
                src={gLineup}
                alt="Seagull Band 2024 procession preview"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-ivory/90 text-crimson shadow-lg transition group-hover:scale-110">
                  <Play className="h-6 w-6 fill-current" />
                </span>
                <span className="text-ivory text-sm font-medium tracking-wide">Experience the 2024 procession</span>
              </div>
            </div>
          </a>
        </div>
        <p className="mt-8 text-center text-sm text-foreground/75">
          Video courtesy of Ebele Enemchukwu via YouTube.
        </p>
      </section>

      {sections.map((section, sectionIndex) => (
        <section id={sectionIndex === 0 ? "biporal" : undefined} key={section.title} className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-20 md:pb-28">
          <div className="mb-8 md:mb-10">
            <div className="eyebrow">{section.eyebrow}</div>
            <h2 className="mt-2 font-display text-3xl md:text-4xl text-crimson leading-tight">{section.title}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
            {section.items.map((it) => {
              const i = allItems.indexOf(it);
              return (
                <button
                  key={i}
                  onClick={() => setOpen(i)}
                  aria-label={`Open ${it.type === "video" ? "video" : "photo"}: ${it.caption}`}
                  className={`group relative overflow-hidden rounded-sm ${it.span}`}
                >
                  {it.type === "video" ? (
                    <img
                      src={it.poster}
                      alt={it.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <img
                      src={it.src}
                      alt={it.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-crimson/0 group-hover:bg-crimson/30 transition duration-500" />
                  {it.type === "video" && (
                    <div className="absolute top-3 left-3 rounded-full bg-ivory/90 px-2 py-0.5 text-[10px] font-medium tracking-wide text-crimson">
                      VIDEO
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent p-3 opacity-0 group-hover:opacity-100 transition">
                    <div className="text-ivory text-xs leading-snug">{it.caption}</div>
                    <div className="mt-1 text-ivory/70 text-[10px] uppercase tracking-[0.15em]">{it.credit}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      {open !== null && (
        <div
          className="fixed inset-0 z-[100] bg-crimson/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 reveal"
          onClick={() => setOpen(null)}
        >
          <button
            onClick={() => setOpen(null)}
            aria-label="Close gallery"
            className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full border border-ivory/40 text-ivory hover:bg-ivory hover:text-crimson transition"
          >
            <X className="h-5 w-5" />
          </button>
          {allItems[open].type === "video" ? (
            <video
              src={allItems[open].src}
              poster={allItems[open].poster}
              controls
              autoPlay
              className="max-h-[80vh] max-w-full rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              src={allItems[open].src}
              alt={allItems[open].alt}
              className="max-h-[80vh] max-w-full object-contain rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          )}
          <figcaption
            className="mt-5 max-w-2xl text-center text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm md:text-base leading-relaxed">{allItems[open].caption}</p>
            <p className="mt-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-ivory/70">
              {allItems[open].credit}
            </p>
          </figcaption>
        </div>
      )}
    </PageShell>
  );
}
