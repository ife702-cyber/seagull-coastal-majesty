import { img } from "@/assets/images";

/**
 * Verified press coverage of Seagull Band and Carnival Calabar.
 *
 * STRICT RULES
 * 1. Only add an entry when the story is published by a credible outlet, is
 *    about Seagull Band or Carnival Calabar, and the link resolves to the
 *    original article. No placeholder, filler or AI written entries.
 * 2. The homepage only ever shows stories published within RECENCY_YEARS.
 *    Anything older is archive material and appears on the News page only.
 */
export type PressItem = {
  headline: string;
  summary: string;
  /** ISO publication date of the original article. */
  date: string;
  /** Publishing outlet. */
  source: string;
  /** Link to the original article. */
  url: string;
  /** Featured image shown on the news card. */
  image: string;
};

/** Stories older than this (in years) never appear on the homepage. */
export const RECENCY_YEARS = 2;

export const pressNews: PressItem[] = [
  {
    headline: "Calabar Carnival sets stage for another cultural extravaganza",
    summary:
      "THISDAY reports from Lagos on the unveiling of the 2026 Carnival Calabar theme, an evening of decorated band presentations attended by Governor Bassey Otu and Cross River's cultural leadership.",
    date: "2026-06-06",
    source: "THISDAY",
    url: "https://www.thisdaylive.com/2026/06/06/calabar-carnival-sets-stage-for-another-cultural-extravaganza/",
    image: img.news1,
  },
  {
    headline:
      "Gov Otu unveils 'Rethinking Our Collective Destiny' as 2026 Carnival Calabar theme",
    summary:
      "Seagull Band leader Princess Florence Ita-Giwa joined the Governor, Deputy Governor and international envoys as Cross River State announced the theme for the 21st edition of Carnival Calabar.",
    date: "2026-06-01",
    source: "The Leader Nigeria",
    url: "https://theleaderng.com/gov-otu-unveils-rethinking-our-collective-destiny-as-2026-carnival-calabar-theme/",
    image: img.news2,
  },
  {
    headline: "Florence Ita-Giwa at 80: Celebrating an Amazon",
    summary:
      "A profile of Senator Princess Florence Ita-Giwa, leader of Seagull Band, marking her 80th birthday and her decades of cultural, humanitarian and public service work in Cross River State.",
    date: "2026-02-19",
    source: "Eteteonline",
    url: "https://eteteonline.com/lifestyle/phenomenal-woman-florence-ita-giwa-at-80-celebrating-an-amazon/",
    image: img.leader,
  },
  {
    headline:
      "21st Carnival Calabar gets theme as Governor Otu hosts EU and Portugal envoys",
    summary:
      "ATQ News covers the Lagos theme unveiling, where tourism stakeholders and diplomatic missions were briefed on the road to the 2026 edition of Africa's Biggest Street Party.",
    date: "2026-06-01",
    source: "ATQ News",
    url: "https://atqnews.com/africa-21st-carnival-calabar-2026-gets-theme-as-governor-otu-hosts-eu-portugal-envoys-tourism-stakeholders-in-lagos/",
    image: img.news3,
  },
];

/**
 * Older verified coverage. Kept for the News archive, never shown on the
 * homepage.
 */
export const pressArchive: PressItem[] = [
  {
    headline:
      "2018 Carnival Calabar will be the biggest, most relevant so far, says Ita-Giwa",
    summary:
      "Senator Florence Ita-Giwa, leader of Seagull Band, speaks to The Nation about the band's preparation and the social relevance of that year's carnival.",
    date: "2018-12-22",
    source: "The Nation",
    url: "https://thenationonlineng.net/2018-carnival-calabar-will-be-the-biggest-most-relevant-so-far-says-ita-giwa/",
    image: img.leader,
  },
  {
    headline: "Ita-Giwa takes Carnival Calabar Seagull Band on road show",
    summary:
      "THISDAY reports on Seagull Band following the practice of carnival bands worldwide, taking its costumes and presentation on the road ahead of the parade.",
    date: "2017-09-17",
    source: "THISDAY",
    url: "https://www.thisdaylive.com/2017/09/17/following-the-trend-of-carnival-bands-around-the-world-ita-giwa-takes-carnival-calabar-seagull-band-on-road-show/",
    image: img.g4,
  },
  {
    headline: "Ita Giwa's Calabar Carnival Seagull Band to storm Lagos",
    summary:
      "Vanguard reports that Seagull Band, having won every category at Carnival Calabar for the first time in the event's history, planned a March show in Lagos to re-enact its Climate Change presentation and promote the green revolution.",
    date: "2017-01-14",
    source: "Vanguard",
    url: "https://www.vanguardngr.com/2017/01/ita-giwas-calabar-carnival-seagull-band-storm-lagos/",
    image: img.parade,
  },
];

const byNewest = (a: PressItem, b: PressItem) => (a.date < b.date ? 1 : -1);

export const sortedPressNews = [...pressNews].sort(byNewest);

export const sortedPressArchive = [...pressArchive].sort(byNewest);

/** Stories published within the last RECENCY_YEARS, newest first. */
export function recentPressNews(now: Date = new Date()): PressItem[] {
  const cutoff = new Date(now);
  cutoff.setFullYear(cutoff.getFullYear() - RECENCY_YEARS);
  return sortedPressNews.filter((n) => new Date(n.date + "T00:00:00Z") >= cutoff);
}

/**
 * Official Seagull Band channels. Used as the homepage fallback whenever no
 * verified article from the last RECENCY_YEARS is available.
 */
export const officialChannels = [
  { name: "Facebook", url: "https://www.facebook.com/search/top?q=seagull%20band%20calabar" },
  { name: "Instagram", url: "https://www.instagram.com/explore/tags/seagullband/" },
];

export function formatPressDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
