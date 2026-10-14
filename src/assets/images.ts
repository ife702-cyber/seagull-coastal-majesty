import history from "./IMG_4011-2.jpg.asset.json";
import awards from "./throne.jpg.asset.json";
import stage from "./stage.jpg.asset.json";
import g2 from "./IMG_4021.jpg.asset.json";
import gPeacock from "./gallery-peacock.jpg.asset.json";
import gTroupe from "./gallery-troupe.jpg.asset.json";
import gFloat from "./gallery-float.jpg.asset.json";
import gLineup from "./gallery-lineup.jpg.asset.json";
import gAward from "./gallery-award.jpg.asset.json";
import vParade from "./gallery-parade.mp4.asset.json";
import vStage from "./gallery-stage.mp4.asset.json";
import sen1 from "./sen1.jpg.asset.json";
import sen2 from "./sen2.jpg.asset.json";
import sen2Two from "./sen2-2.jpg.asset.json";
import sen3 from "./sen3.jpg.asset.json";
import sen4 from "./sen4.jpg.asset.json";
import news1 from "./news1.jpg.asset.json";
import news2 from "./news2.jpg.asset.json";
import news3 from "./news3.jpg.asset.json";
import sen5 from "./sen_5.jpg.asset.json";
import sen8 from "./sen_8.jpg.asset.json";
import sen9 from "./sen9.jpg.asset.json";
import gxRoyal from "./gx-mb.jpg.asset.json";
import gxHarvest from "./gx-seaaaa.jpg.asset.json";
import gxLine from "./gx-seaaa.jpg.asset.json";
import gxStage from "./gx-seagull_7.jpg.asset.json";
import gxMasks from "./gx-seagull_3.jpg.asset.json";
import gxGold from "./gx-seagull2.jpg.asset.json";
import carnival2023One from "./carnival-2023-01.jpg";
import carnival2023Two from "./carnival-2023-02.jpg";
import carnival2023Three from "./carnival-2023-03.jpg";
import carnival2023Four from "./carnival-2023-04.jpg";
import carnival2023Five from "./carnival-2023-05.jpg";
import carnival2023Six from "./carnival-2023-06.jpg";
import carnival2023Seven from "./carnival-2023-07.jpg";
import { biporalMedia } from "./biporal";
import { carnivalOriginals as originals } from "./carnival-originals";

export const img = {
  hero: originals.procession.src,

  about: originals.formation.src,
  parade: originals.procession.src,
  leader: originals.leadershipGroup.src,
  sen1: sen1.url,
  sen2: sen2.url,
  sen2Two: sen2Two.url,
  sen3: sen3.url,
  sen4: sen4.url,
  history: history.url,
  awards: awards.url,
  stage: stage.url,
  g1: originals.formation.src,
  g2: g2.url,
  g3: originals.carnivalGroup.src,
  g4: originals.blueDancers.src,
  gPeacock: gPeacock.url,
  gTroupe: gTroupe.url,
  gFloat: gFloat.url,
  gLineup: gLineup.url,
  gAward: gAward.url,
  vParade: vParade.url,
  vStage: vStage.url,
  news1: news1.url,
  news2: news2.url,
  news3: news3.url,
  sen5: sen5.url,
  sen8: sen8.url,
  sen9: sen9.url,
  gxRoyal: gxRoyal.url,
  gxPlume: originals.formation.src,
  gxGala: originals.leadershipGroup.src,
  gxJoy: originals.formation.src,
  gxHarvest: gxHarvest.url,
  gxLine: gxLine.url,
  gxStage: gxStage.url,
  gxMasks: gxMasks.url,
  gxGold: gxGold.url,
  // Compatibility keys retain existing page layouts; none reference generated media.
  parade2026One: originals.blueDancers.src,
  parade2026Two: originals.formation.src,
  parade2026Three: originals.cultural.src,
  parade2026Four: originals.procession.src,
  parade2026Five: originals.butterflies.src,
  parade2026Six: originals.carnivalGroup.src,
  parade2026Seven: originals.leadershipGroup.src,
  parade2026Eight: originals.formation.src,
  parade2026Nine: originals.procession.src,
  carnival2023One,
  carnival2023Two,
  carnival2023Three,
  carnival2023Four,
  carnival2023Five,
  carnival2023Six,
  carnival2023Seven,
  biporalHero: biporalMedia.hero,
};

/* Homepage hero film sequence. Add new Seagull photographs here (with a focal
   point for mobile crops) and the hero picks them up automatically. */
export const heroSlides: { src: string; focus: string; alt: string }[] = [
  { src: originals.procession.src, focus: "50% 45%", alt: originals.procession.alt },
  { src: originals.cultural.src, focus: "50% 45%", alt: originals.cultural.alt },
  { src: originals.blueDancers.src, focus: "65% 40%", alt: originals.blueDancers.alt },
  { src: originals.butterflies.src, focus: "50% 45%", alt: originals.butterflies.alt },
  { src: originals.formation.src, focus: "50% 45%", alt: originals.formation.alt },
];

