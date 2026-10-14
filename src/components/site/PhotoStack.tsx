import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { originalGalleryPhotos } from "@/assets/carnival-originals";
import { nextPhotoIndex } from "@/assets/photo-collection";

const PhotoButton = motion.create(Button);
const tilts = [0, -3, 2, -1.5];

/** Only neighbouring prints are mounted; the underlying collection is never capped. */
export function PhotoStack() {
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "back">("idle");
  const [direction, setDirection] = useState(1);
  const dragged = useRef(false);
  const reduceMotion = useReducedMotion();
  const total = originalGalleryPhotos.length;
  const stage = useRef<HTMLDivElement>(null);
  const cycle = (side = 1) => {
    if (phase !== "idle" || total < 2) return;
    if (reduceMotion) {
      setActive((current) => nextPhotoIndex(current, 1, total));
      return;
    }
    setDirection(side);
    setPhase("out");
  };
  if (!total) return null;

  // Reserve enough space for the tallest original, without cropping or layout shifts.
  const tallestRatio = Math.max(...originalGalleryPhotos.map((photo) => photo.height / photo.width));
  const visible = Array.from({ length: Math.min(4, total) }, (_, depth) => ({
    photo: originalGalleryPhotos[nextPhotoIndex(active, depth, total)], depth,
  }));

  return (
    <div className="photo-stack-wrap">
      <div ref={stage} className="photo-stack" style={{ aspectRatio: 1 / (tallestRatio + 0.16) }}>
        {visible.reverse().map(({ photo, depth }) => {
          const front = depth === 0;
          const outgoing = front && phase !== "idle";
          const distance = (stage.current?.clientWidth ?? 600) * 0.72;
          return (
            <PhotoButton
              key={photo.src}
              variant="ghost"
              type="button"
              className="photo-print"
              aria-label={`View next photograph. Photo ${active + 1} of ${total}: ${photo.alt}`}
              aria-hidden={!front}
              tabIndex={front ? 0 : -1}
              style={{ zIndex: front && phase === "back" ? 0 : 5 - depth }}
              initial={false}
              animate={{
                x: outgoing ? phase === "out" ? direction * distance : 18 : depth * 5,
                y: outgoing ? phase === "out" ? -35 : 24 : depth * 10,
                rotate: outgoing ? phase === "out" ? direction * 13 : -3 : tilts[depth],
                scale: outgoing && phase === "back" ? 0.96 : 1 - depth * 0.012,
              }}
              transition={{ duration: reduceMotion ? 0 : phase === "out" ? 0.3 : 0.4, ease: [0.22, 0.7, 0.25, 1] }}
              onAnimationComplete={() => {
                if (!front) return;
                if (phase === "out") setPhase("back");
                if (phase === "back") {
                  setActive((current) => nextPhotoIndex(current, 1, total));
                  setPhase("idle");
                }
              }}
              drag={front && phase === "idle" ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              dragMomentum={false}
              onDragStart={() => { dragged.current = true; }}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 35 || Math.abs(info.velocity.x) > 250) cycle(info.offset.x < 0 ? -1 : 1);
                window.setTimeout(() => { dragged.current = false; }, 0);
              }}
              onClick={() => { if (front && !dragged.current) cycle(); }}
            >
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
                draggable={false} decoding="async" loading="lazy" className="photo-print-image" />
            </PhotoButton>
          );
        })}
      </div>
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
        <span>Seagull Band · Carnival Calabar</span>
        <span aria-live="polite" aria-atomic="true" className="tabular-nums">{String(active + 1).padStart(2, "0")} / {total}</span>
      </div>
    </div>
  );
}