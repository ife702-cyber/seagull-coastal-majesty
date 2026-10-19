import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/assets/images";
import { nextPhotoIndex } from "@/assets/photo-collection";
import { Button } from "@/components/ui/button";

export function HeroFilm() {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(() => new Set([0]));
  const frame = useRef<HTMLDivElement>(null);
  const total = heroSlides.length;
  const move = (direction: number) => setActive((i) => nextPhotoIndex(i, direction, total));

  useEffect(() => {
    setLoaded((earlier) => new Set([...earlier, active, nextPhotoIndex(active, 1, total), nextPhotoIndex(active, -1, total)]));
    if (total < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((i) => nextPhotoIndex(i, 1, total)), 7000);
    return () => window.clearInterval(timer);
  }, [active, total]);

  useEffect(() => {
    const section = frame.current?.parentElement;
    if (!section) return;
    let start: { x: number; y: number } | undefined;
    const begin = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) start = { x: touch.clientX, y: touch.clientY };
    };
    const end = (event: TouchEvent) => {
      const touch = event.changedTouches[0];
      if (!start || !touch) return;
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) setActive((i) => nextPhotoIndex(i, dx < 0 ? 1 : -1, total));
      start = undefined;
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      setActive((i) => nextPhotoIndex(i, event.key === "ArrowRight" ? 1 : -1, total));
    };
    section.addEventListener("touchstart", begin, { passive: true });
    section.addEventListener("touchend", end, { passive: true });
    section.addEventListener("keydown", key);
    return () => {
      section.removeEventListener("touchstart", begin);
      section.removeEventListener("touchend", end);
      section.removeEventListener("keydown", key);
    };
  }, [total]);

  return <>
    <div ref={frame} className="absolute inset-0 overflow-hidden bg-charcoal" aria-hidden="true">
      {heroSlides.map((photo, index) => <div
        key={photo.src}
        className={`hero-slide absolute inset-0 ${index === active ? "is-active" : ""}`}
      >
        <img
          src={loaded.has(index) || index === active ? photo.src : undefined}
          alt=""
          aria-hidden="true"
          decoding="async"
          style={{ objectPosition: photo.focus }}
          className="hero-backdrop absolute inset-0 h-full w-full object-cover"
        />
        {/* The entire photograph, at its own proportions, never scaled up. */}
        <div className="absolute inset-0 flex items-start justify-center pt-4 md:items-center md:pt-0">
          <img
            data-photo-src={photo.src}
            src={loaded.has(index) || index === active ? photo.src : undefined}
            alt=""
            fetchPriority={index === active ? "high" : "low"}
            decoding="async"
            className="hero-photo block max-h-full max-w-full"
          />
        </div>
      </div>)}
    </div>
    <div className="absolute bottom-6 right-20 md:right-56 z-20 flex items-center gap-3 text-ivory">
      <Button variant="ghost" size="icon" className="rounded-none text-ivory hover:bg-ivory/10 hover:text-gold-bright" aria-label="Previous carnival photo" title="Previous photo" onClick={() => move(-1)}><ChevronLeft /></Button>
      <div role="status" aria-label="Carnival photo position" className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-ivory/75">
        <span className="font-display text-sm tracking-normal text-ivory">{String(active + 1).padStart(2, "0")}</span>
        <span className="relative h-px w-12 bg-ivory/30 overflow-hidden"><span key={active} className="hero-progress absolute inset-y-0 left-0 bg-gold-bright" /></span>
        <span>{String(total).padStart(2, "0")}</span>
      </div>
      <Button variant="ghost" size="icon" className="rounded-none text-ivory hover:bg-ivory/10 hover:text-gold-bright" aria-label="Next carnival photo" title="Next photo" onClick={() => move(1)}><ChevronRight /></Button>
    </div>
  </>;
}