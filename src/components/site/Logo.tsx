import logoAsset from "@/assets/seagull-official-logo.png.asset.json";

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

/**
 * Official Seagull Band mark: gull in flight over a crimson and gold wave.
 */
export function SeagullMark({ className, tone = "dark" }: LogoProps) {
  return (
    <img
      src={logoAsset.url}
      alt="Seagull Band"
      className={`object-contain ${tone === "light" ? "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" : ""} ${className ?? ""}`}
      loading="eager"
      decoding="async"
    />
  );
}

export function SeagullLogo({
  className,
  tone = "dark",
  showTagline = true,
}: LogoProps & { showTagline?: boolean }) {
  void showTagline;
  return (
    <span className={`inline-flex items-center ${className ?? ""}`}>
      <SeagullMark tone={tone} className="h-12 w-auto sm:h-14" />
    </span>
  );
}
