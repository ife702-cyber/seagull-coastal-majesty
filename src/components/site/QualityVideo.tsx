import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";
import { Settings } from "lucide-react";
import { getRenditions, pickAutoRendition } from "@/assets/video-renditions";

type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & { src: string; wrapperClassName?: string };

/**
 * Native video player with a quality menu. The menu only appears when the
 * video genuinely exists in more than one resolution; otherwise it plays the
 * original file untouched.
 */
export function QualityVideo({ src, className = "", wrapperClassName = "relative h-full w-full", ...rest }: Props) {
  const renditions = getRenditions(src);
  const ref = useRef<HTMLVideoElement>(null);
  const [choice, setChoice] = useState<string>("auto");
  const [autoLabel, setAutoLabel] = useState(renditions[0].label);
  const [menu, setMenu] = useState(false);
  const pending = useRef<{ time: number; play: boolean } | null>(null);

  useEffect(() => {
    if (renditions.length > 1) setAutoLabel(pickAutoRendition(renditions).label);
  }, [src]);

  const activeLabel = choice === "auto" ? autoLabel : choice;
  const active = renditions.find((r) => r.label === activeLabel) ?? renditions[0];

  const select = (label: string) => {
    const v = ref.current;
    if (v) pending.current = { time: v.currentTime, play: !v.paused };
    setChoice(label);
    setMenu(false);
  };

  return (
    <div className={wrapperClassName}>
      <video
        ref={ref}
        src={active.src}
        className={className}
        onLoadedMetadata={(e) => {
          const p = pending.current;
          if (p) {
            e.currentTarget.currentTime = p.time;
            if (p.play) void e.currentTarget.play().catch(() => {});
            pending.current = null;
          }
          rest.onLoadedMetadata?.(e);
        }}
        {...Object.fromEntries(Object.entries(rest).filter(([k]) => k !== "onLoadedMetadata"))}
      />
      {renditions.length > 1 && (
        <div className="absolute bottom-14 right-3 z-10" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-label={`Video quality: ${choice === "auto" ? `Auto (${autoLabel})` : choice}`}
            aria-expanded={menu}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-charcoal/75 px-3 text-[11px] font-medium tracking-wide text-ivory backdrop-blur-sm transition hover:bg-charcoal/90"
          >
            <Settings className="h-3.5 w-3.5" />
            {choice === "auto" ? "Auto" : choice}
          </button>
          {menu && (
            <ul role="menu" className="absolute bottom-11 right-0 min-w-[8.5rem] overflow-hidden rounded-md bg-charcoal/95 py-1 text-sm text-ivory shadow-lg backdrop-blur-sm">
              {[{ label: "auto" }, ...renditions].map((r) => {
                const selected = choice === r.label;
                return (
                  <li key={r.label}>
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => select(r.label)}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-2 text-left hover:bg-ivory/10 ${selected ? "text-gold" : ""}`}
                    >
                      {r.label === "auto" ? `Auto${choice === "auto" ? ` (${autoLabel})` : ""}` : r.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
