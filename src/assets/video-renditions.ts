// Real alternate resolutions for videos. Only videos whose original is genuinely
// full HD have lower renditions; every other video plays its original file only.
// Labels use the short side of the frame (portrait 1080×1920 = 1080p).
import film1 from "./biporal-feature-film-01.mp4.asset.json";
import film1_720 from "./biporal-feature-film-01-720.mp4.asset.json";
import film1_480 from "./biporal-feature-film-01-480.mp4.asset.json";
import film2 from "./biporal-feature-film-02.mp4.asset.json";
import film2_720 from "./biporal-feature-film-02-720.mp4.asset.json";
import film2_480 from "./biporal-feature-film-02-480.mp4.asset.json";
import film3 from "./biporal-feature-film-03.mp4.asset.json";
import film3_720 from "./biporal-feature-film-03-720.mp4.asset.json";
import film3_480 from "./biporal-feature-film-03-480.mp4.asset.json";
import featured from "./biporal-featured-final.mp4.asset.json";
import featured720 from "./biporal-featured-final-720.mp4.asset.json";
import featured480 from "./biporal-featured-final-480.mp4.asset.json";

export type Rendition = { label: string; height: number; src: string };

const ladder = (orig: string, r720: string, r480: string): Rendition[] => [
  { label: "1080p", height: 1080, src: orig },
  { label: "720p", height: 720, src: r720 },
  { label: "480p", height: 480, src: r480 },
];

const table: Record<string, Rendition[]> = {
  [film1.url]: ladder(film1.url, film1_720.url, film1_480.url),
  [film2.url]: ladder(film2.url, film2_720.url, film2_480.url),
  [film3.url]: ladder(film3.url, film3_720.url, film3_480.url),
  [featured.url]: ladder(featured.url, featured720.url, featured480.url),
};

/** Highest quality first. Unknown videos return just their original. */
export function getRenditions(src: string): Rendition[] {
  return table[src] ?? [{ label: "Original", height: 0, src }];
}

type Conn = { effectiveType?: string; saveData?: boolean; downlink?: number };

/** Auto: original quality unless the connection is clearly slow. */
export function pickAutoRendition(list: Rendition[], conn?: Conn): Rendition {
  const c = conn ?? (typeof navigator !== "undefined" ? (navigator as unknown as { connection?: Conn }).connection : undefined);
  const byHeight = (h: number) => list.find((r) => r.height === h) ?? list[list.length - 1];
  if (!c) return list[0];
  if (c.saveData || c.effectiveType === "2g" || c.effectiveType === "slow-2g") return list[list.length - 1];
  if (c.effectiveType === "3g" || (c.downlink !== undefined && c.downlink < 5)) return byHeight(480);
  if (c.downlink !== undefined && c.downlink < 12) return byHeight(720);
  return list[0];
}
