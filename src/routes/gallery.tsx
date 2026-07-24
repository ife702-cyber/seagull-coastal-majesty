import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { X } from "lucide-react";
import { img } from "@/assets/images";
const { hero, about, parade, g1, g2, g3, g4, history, awards: awardsImg, gPeacock, gTroupe, gFloat, gLineup, gAward, vParade, vStage } = img;

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery: Seagull Band" },
      { name: "description", content: "Portraits, details and moments from Seagull Band's performances at Carnival Calabar." },
      { property: "og:title", content: "Gallery: Seagull Band" },
      { property: "og:description", content: "A visual archive of Coastal Majesty." },
    ],
  }),
  component: Gallery,
});

type Item = { type: "image" | "video"; src: string; poster?: string; alt: string; span: string };

const items: Item[] = [
  { type: "image", src: hero, alt: "Performers at sunset, 2025 · Coastal Majesty", span: "row-span-2" },
  { type: "video", src: vParade, poster: gFloat, alt: "Seagull Band parade float in motion, 2025", span: "row-span-2 col-span-2" },
  { type: "image", src: gFloat, alt: "Illuminated Seagull float on parade night, 2025", span: "" },
  { type: "image", src: g1, alt: "Dancer mid-performance, 2025 · Coastal Majesty", span: "row-span-2" },
  { type: "image", src: g2, alt: "Costume detail, 2025 · Coastal Majesty", span: "" },
  { type: "image", src: gLineup, alt: "Seagull Band leadership and guests on stage, 2025", span: "col-span-2" },
  { type: "image", src: about, alt: "Portrait in headdress, 2025 · Coastal Majesty", span: "row-span-2" },
  { type: "image", src: parade, alt: "Parade at dusk, 2025 · Coastal Majesty", span: "" },
  { type: "video", src: vStage, poster: gAward, alt: "Awards ceremony highlights, 2025", span: "row-span-2" },
  { type: "image", src: gAward, alt: "Senator Florence Ita-Giwa receiving recognition on stage, 2025", span: "" },
  { type: "image", src: g3, alt: "Group of performers, 2025 · Coastal Majesty", span: "" },
  { type: "image", src: g4, alt: "Solo performer, 2025 · Coastal Majesty", span: "row-span-2" },
  { type: "image", src: history, alt: "Archival photograph", span: "" },
  { type: "image", src: awardsImg, alt: "Award trophy", span: "" },
  { type: "image", src: gPeacock, alt: "Young performer in peacock costume, 2025 · Coastal Majesty", span: "row-span-2" },
  { type: "image", src: gTroupe, alt: "Troupe portrait in feathers and sequins, 2025 · Coastal Majesty", span: "" },
];

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Gallery"
        title="Frames of Coastal Majesty."
        intro="A curated visual archive, portraits, textures, and streets alive with light and movement."
        image={g4}
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden rounded-sm ${it.span}`}
            >
              {it.type === "video" ? (
                <video
                  src={it.src}
                  poster={it.poster}
                  muted
                  loop
                  playsInline
                  autoPlay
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
              <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition">
                <div className="text-ivory text-xs tracking-wide">{it.alt}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {open !== null && (
        <div
          className="fixed inset-0 z-[100] bg-crimson/95 backdrop-blur-sm flex items-center justify-center p-6 reveal"
          onClick={() => setOpen(null)}
        >
          <button
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full border border-ivory/40 text-ivory hover:bg-ivory hover:text-crimson transition"
          >
            <X className="h-5 w-5" />
          </button>
          {items[open].type === "video" ? (
            <video
              src={items[open].src}
              poster={items[open].poster}
              controls
              autoPlay
              className="max-h-[90vh] max-w-full rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              src={items[open].src}
              alt={items[open].alt}
              className="max-h-[90vh] max-w-full object-contain rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </PageShell>
  );
}
