import hero from "./biporal-hero.jpeg.asset.json";
import backstage from "./biporal-backstage.jpeg.asset.json";
import performer from "./biporal-performer.jpeg.asset.json";
import featured from "./biporal-featured-vertical.mp4.asset.json";
import featuredPoster from "./biporal-featured-poster-vertical.jpg.asset.json";
import performance from "./biporal-performance.mp4.asset.json";
import queen from "./biporal-queen.mp4.asset.json";
import king from "./biporal-king.mp4.asset.json";
import backstageVideo from "./biporal-backstage.mp4.asset.json";
import night from "./biporal-night.mp4.asset.json";

export const biporalMedia = {
  hero: hero.url,
  backstage: backstage.url,
  performer: performer.url,
  featured: featured.url,
  featuredPoster: featuredPoster.url,
  performance: performance.url,
  queen: queen.url,
  king: king.url,
  backstageVideo: backstageVideo.url,
  night: night.url,
} as const;