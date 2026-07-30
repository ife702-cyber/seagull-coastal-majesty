type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

/**
 * Seagull mark, minimalist gull in flight over a subtle wave.
 * Uses currentColor for the bird and a muted accent for the wave, so it
 * inherits the surrounding text color and adapts to light/dark backgrounds.
 */
export function SeagullMark({ className, tone = "dark" }: LogoProps) {
  const wave = tone === "light" ? "rgba(255,255,255,0.6)" : "#B08542";

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Gull silhouette, two smooth arcs meeting at the body */}
      <path d="M6 26 C 16 12, 26 12, 32 24 C 38 12, 48 12, 58 26" />
      {/* Subtle wave line beneath */}
      <path
        d="M8 46 C 18 40, 26 52, 32 46 C 38 40, 46 52, 56 46"
        stroke={wave}
        strokeWidth={2.4}
      />
    </svg>
  );
}

export function SeagullLogo({
  className,
  tone = "dark",
  showTagline = true,
}: LogoProps & { showTagline?: boolean }) {
  const title = tone === "light" ? "text-ivory" : "text-crimson";
  const tag = tone === "light" ? "text-ivory/70" : "text-muted-foreground";
  const mark = tone === "light" ? "text-ivory" : "text-crimson";

  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`}>
      <span className={`grid h-10 w-10 shrink-0 place-items-center ${mark}`}>
        <SeagullMark className="h-9 w-9" tone={tone} />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`font-display text-lg tracking-wide ${title}`}>
          Seagull Band
        </span>
        {showTagline && (
          <span className={`hidden sm:block text-[10px] uppercase tracking-[0.28em] ${tag}`}>
            Coastal Majesty · Est. 2004
          </span>
        )}
      </span>
    </span>
  );
}
