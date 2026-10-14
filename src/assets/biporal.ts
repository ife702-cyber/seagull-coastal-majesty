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
import featureFilmOnePoster from "./biporal-feature-film-01-poster-sharp.jpg.asset.json";
import featureFilmTwo from "./biporal-feature-film-02.mp4.asset.json";
import featureFilmTwoPoster from "./biporal-feature-film-02-poster-sharp.jpg.asset.json";
import featureFilmThree from "./biporal-feature-film-03.mp4.asset.json";
import featureFilmThreePoster from "./biporal-feature-film-03-poster-sharp.jpg.asset.json";
import costumeDetail from "./biporal-costume-detail.mp4.asset.json";
import costumeDetailPoster from "./biporal-costume-detail-poster.jpg.asset.json";
import kingQueenCandid from "./biporal-king-queen-candid.mp4.asset.json";
import kingQueenCandidPoster from "./biporal-king-queen-candid-poster.jpg.asset.json";
import queenBackstage from "./biporal-queen-backstage.mp4.asset.json";
import queenBackstagePoster from "./biporal-queen-backstage-poster.jpg.asset.json";
import processionClosePoster from "./biporal-procession-close-poster.jpg.asset.json";
import processionCloseMuted from "./media/biporal-procession-close-muted.mp4";
import queenGuest from "./biporal-queen-guest.jpeg.asset.json";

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
  latest: {
    costumeDetail: { src: costumeDetail.url, poster: costumeDetailPoster.url, orientation: "landscape" },
    kingQueenCandid: { src: kingQueenCandid.url, poster: kingQueenCandidPoster.url, orientation: "portrait" },
    queenBackstage: { src: queenBackstage.url, poster: queenBackstagePoster.url, orientation: "portrait" },
    processionClose: { src: processionCloseMuted, poster: processionClosePoster.url, orientation: "portrait" },
    queenGuest: queenGuest.url,
  },
} as const;