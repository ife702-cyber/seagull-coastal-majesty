/**
 * Section transition: a fine gold hairline over a narrow Seagull-red band.
 * Restrained on purpose so photography and typography carry the energy.
 */
export function CarnivalRibbon({ className = "" }: { className?: string; flip?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <div className="h-px w-full bg-gold-bright/70" />
      <div className="h-1.5 w-full bg-crimson" />
    </div>
  );
}
