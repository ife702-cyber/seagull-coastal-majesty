import hero from "./hero-hd.png.asset.json";
import about from "./IMG_4030.jpg.asset.json";
import parade from "./parade-hd.png.asset.json";
import leader from "./leader-v2.jpg.asset.json";
import history from "./IMG_4011-2.jpg.asset.json";
import awards from "./throne.jpg.asset.json";
import stage from "./stage.jpg.asset.json";
import g1 from "./g1-hd.png.asset.json";
import g2 from "./IMG_4021.jpg.asset.json";
import g3 from "./g3-hd.png.asset.json";
import g4 from "./g4-hd.png.asset.json";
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
import gxPlume from "./gx-kmj.jpg.asset.json";
import gxGala from "./gx-njk.jpg.asset.json";
import gxJoy from "./gx-hhvhg.jpg.asset.json";
import gxHarvest from "./gx-seaaaa.jpg.asset.json";
import gxLine from "./gx-seaaa.jpg.asset.json";
import gxStage from "./gx-seagull_7.jpg.asset.json";
import gxMasks from "./gx-seagull_3.jpg.asset.json";
import gxGold from "./gx-seagull2.jpg.asset.json";
import parade2026One from "./carnival-2026-parade-01.jpg";
import parade2026Two from "./carnival-2026-parade-02.jpg";
import parade2026Three from "./carnival-2026-parade-03.jpg";
import parade2026Four from "./carnival-2026-parade-04.jpg";
import parade2026Five from "./carnival-2026-parade-05.jpg";
import parade2026Six from "./carnival-2026-parade-06.jpg";
import parade2026Seven from "./carnival-2026-parade-07.jpg";
import parade2026Eight from "./carnival-2026-parade-08.jpg";
import parade2026Nine from "./carnival-2026-parade-09.jpg";
import carnival2023One from "./carnival-2023-01.jpg";
import carnival2023Two from "./carnival-2023-02.jpg";
import carnival2023Three from "./carnival-2023-03.jpg";
import carnival2023Four from "./carnival-2023-04.jpg";
import carnival2023Five from "./carnival-2023-05.jpg";
import carnival2023Six from "./carnival-2023-06.jpg";
import carnival2023Seven from "./carnival-2023-07.jpg";
import { biporalMedia } from "./biporal";

export const img = {
  hero: hero.url,

  about: about.url,
  parade: parade.url,
  leader: leader.url,
  sen1: sen1.url,
  sen2: sen2.url,
  sen2Two: sen2Two.url,
  sen3: sen3.url,
  sen4: sen4.url,
  history: history.url,
  awards: awards.url,
  stage: stage.url,
  g1: g1.url,
  g2: g2.url,
  g3: g3.url,
  g4: g4.url,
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
  gxPlume: gxPlume.url,
  gxGala: gxGala.url,
  gxJoy: gxJoy.url,
  gxHarvest: gxHarvest.url,
  gxLine: gxLine.url,
  gxStage: gxStage.url,
  gxMasks: gxMasks.url,
  gxGold: gxGold.url,
  parade2026One,
  parade2026Two,
  parade2026Three,
  parade2026Four,
  parade2026Five,
  parade2026Six,
  parade2026Seven,
  parade2026Eight,
  parade2026Nine,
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
  { src: img.parade, focus: "60% center", alt: "Seagull Band dancers in the Carnival Calabar procession" },
  { src: img.parade2026Three, focus: "50% 35%", alt: "Seagull Band procession in crimson and gold costumes" },
  { src: img.parade2026One, focus: "50% 30%", alt: "Seagull Band dancers on the parade route" },
  { src: img.hero, focus: "50% 30%", alt: "Seagull Band performer in a crimson feathered headdress" },
  { src: img.parade2026Six, focus: "50% 35%", alt: "Seagull Band performers on the parade route" },
];

