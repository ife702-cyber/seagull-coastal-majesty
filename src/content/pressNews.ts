/**
 * Verified press coverage of Seagull Band.
 *
 * STRICT RULE: only add an entry here when the story is published by a credible
 * outlet, is about Seagull Band specifically, and the link resolves to the
 * original article. No placeholder, filler or AI written entries.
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
};

export const pressNews: PressItem[] = [
  {
    headline: "Calas Vegas band wins 2025 Carnival Calabar",
    summary:
      "Reporting the official Carnival Calabar 2025 results, The Trumpet confirms Seagull Band finished second overall, behind Calas Vegas and ahead of Passion 4.",
    date: "2025-12-30",
    source: "The Trumpet",
    url: "https://thetrumpet.ng/calas-vegas-band-wins-2025-carnival-calabar/",
  },
  {
    headline:
      "2018 Carnival Calabar will be the biggest, most relevant so far, says Ita-Giwa",
    summary:
      "Senator Florence Ita-Giwa, leader of Seagull Band, speaks to The Nation about the band's preparation and the social relevance of that year's carnival.",
    date: "2018-12-22",
    source: "The Nation",
    url: "https://thenationonlineng.net/2018-carnival-calabar-will-be-the-biggest-most-relevant-so-far-says-ita-giwa/",
  },
  {
    headline:
      "Ita-Giwa takes Carnival Calabar Seagull Band on road show",
    summary:
      "THISDAY reports on Seagull Band following the practice of carnival bands worldwide, taking its costumes and presentation on the road ahead of the parade.",
    date: "2017-09-17",
    source: "THISDAY",
    url: "https://www.thisdaylive.com/2017/09/17/following-the-trend-of-carnival-bands-around-the-world-ita-giwa-takes-carnival-calabar-seagull-band-on-road-show/",
  },
];

export const sortedPressNews = [...pressNews].sort((a, b) =>
  a.date < b.date ? 1 : -1,
);

export function formatPressDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
