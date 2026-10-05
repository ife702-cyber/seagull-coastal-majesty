import hero from "./biporal-hero.jpeg.asset.json";
import backstage from "./biporal-backstage.jpeg.asset.json";
import performer from "./biporal-performer.jpeg.asset.json";
import featured from "./biporal-featured-final.mp4.asset.json";
import featuredPoster from "./biporal-featured-poster-final.jpg.asset.json";
import performance from "./biporal-performance.mp4.asset.json";
import queen from "./biporal-queen.mp4.asset.json";
import king from "./biporal-king.mp4.asset.json";
import backstageVideo from "./biporal-backstage.mp4.asset.json";
import night from "./biporal-night.mp4.asset.json";
import stageOne from "./biporal-stage-01.jpg.asset.json";
import stageTwo from "./biporal-stage-02.jpg.asset.json";
import stageThree from "./biporal-stage-03.jpg.asset.json";
import stageFour from "./biporal-stage-04.jpg.asset.json";
import stageFive from "./biporal-stage-05.jpg.asset.json";
import stageSix from "./biporal-stage-06.jpg.asset.json";
import stageSeven from "./biporal-stage-07.jpg.asset.json";
import widePerformanceOne from "./biporal-wide-performance-01.mp4.asset.json";
import widePerformanceTwo from "./biporal-wide-performance-02.mp4.asset.json";
import fullPerformanceVertical from "./biporal-full-performance-vertical.mp4.asset.json";
import featureFilmOne from "./biporal-feature-film-01.mp4.asset.json";
import featureFilmOnePoster from "./biporal-feature-film-01-poster.jpg.asset.json";
import featureFilmTwo from "./biporal-feature-film-02.mp4.asset.json";
import featureFilmTwoPoster from "./biporal-feature-film-02-poster.jpg.asset.json";
import featureFilmThree from "./biporal-feature-film-03.mp4.asset.json";
import featureFilmThreePoster from "./biporal-feature-film-03-poster.jpg.asset.json";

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
  stage: [stageOne.url, stageTwo.url, stageThree.url, stageFour.url, stageFive.url, stageSix.url, stageSeven.url],
  widePerformanceOne: widePerformanceOne.url,
  widePerformanceTwo: widePerformanceTwo.url,
  fullPerformanceVertical: fullPerformanceVertical.url,
  featureFilms: [
    { src: featureFilmOne.url, poster: featureFilmOnePoster.url },
    { src: featureFilmTwo.url, poster: featureFilmTwoPoster.url },
    { src: featureFilmThree.url, poster: featureFilmThreePoster.url },
  ],
} as const;