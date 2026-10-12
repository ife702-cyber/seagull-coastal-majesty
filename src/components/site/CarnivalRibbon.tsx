/**
 * Decorative procession ribbon: layered waves in Seagull crimson, carnival red
 * and gold, echoing costume trims and the movement of the parade.
 */
export function CarnivalRibbon({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`block h-6 w-full md:h-10 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path d="M0 30 C 180 0, 360 60, 540 30 S 900 0, 1080 30 S 1350 60, 1440 30 V60 H0Z" fill="var(--carnival-bright)" />
      <path d="M0 38 C 180 10, 360 66, 540 38 S 900 10, 1080 38 S 1350 66, 1440 38 V60 H0Z" fill="var(--gold-bright)" opacity="0.9" />
      <path d="M0 46 C 180 22, 360 70, 540 46 S 900 22, 1080 46 S 1350 70, 1440 46 V60 H0Z" fill="var(--crimson)" />
    </svg>
  );
}
