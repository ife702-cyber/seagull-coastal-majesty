import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { X } from "lucide-react";
import { img } from "@/assets/images";
const { hero, about, parade, g1, g2, g3, g4, history, awards: awardsImg, gPeacock, gTroupe } = img;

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

const images = [
  { src: hero, alt: "Performers at sunset, 2025 · Coastal Majesty", span: "row-span-2" },
  { src: g1, alt: "Dancer mid-performance, 2025 · Coastal Majesty", span: "row-span-2" },
  { src: g2, alt: "Costume detail, 2025 · Coastal Majesty", span: "" },
  { src: about, alt: "Portrait in headdress, 2025 · Coastal Majesty", span: "row-span-2" },
  { src: parade, alt: "Parade at dusk, 2025 · Coastal Majesty", span: "" },
  { src: g3, alt: "Group of performers, 2025 · Coastal Majesty", span: "" },
  { src: g4, alt: "Solo performer, 2025 · Coastal Majesty", span: "row-span-2" },
  { src: history, alt: "Archival photograph", span: "" },
  { src: awardsImg, alt: "Award trophy", span: "" },
  { src: gPeacock, alt: "Young performer in peacock costume, 2025 · Coastal Majesty", span: "row-span-2" },
  { src: gTroupe, alt: "Troupe portrait in feathers and sequins, 2025 · Coastal Majesty", span: "" },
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
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden rounded-sm ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-crimson/0 group-hover:bg-crimson/30 transition duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition">
                <div className="text-ivory text-xs tracking-wide">{img.alt}</div>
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
          <img
            src={images[open].src}
            alt={images[open].alt}
            className="max-h-[90vh] max-w-full object-contain rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </PageShell>
  );
}
