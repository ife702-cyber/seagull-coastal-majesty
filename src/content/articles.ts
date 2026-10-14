import { img } from "@/assets/images";

export type Category =
  | "Announcement"
  | "Studio"
  | "Community"
  | "Official Profile"
  | "Awards"
  | "Performance"
  | "Leadership"
  | "Culture";

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Article = {
  slug: string;
  title: string;
  category: Category;
  /** ISO date, used for sorting, filtering and structured data. */
  date: string;
  /** Human label shown when a precise date is not appropriate. */
  dateLabel?: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  /** Byline / source publication. */
  publication?: string;
  /** When present the item links out to the original publisher instead of an article page. */
  externalUrl?: string;
  /** Optional dedicated editorial route outside the standard news article template. */
  storyPath?: "/stories/biporal-banana-island";
  /** Omit or leave empty to render the Coming Soon page for this story. */
  body?: Block[];
};

/**
 * Single source of truth for News & Stories.
 * Add an entry here and it appears on the homepage, in the archive,
 * in the sitemap, and gets its own article page automatically.
 */
export const articles: Article[] = [
  {
    slug: "biporal-banana-island",
    title: "BIPORAL × SEAGULL BAND",
    category: "Performance",
    date: "2026-10-03",
    excerpt:
      "When the Carnival Came to Banana Island. Seagull Band brought the energy, colour and spectacle of Carnival Calabar to Lagos.",
    image: img.biporalHero,
    imageAlt: "Seagull Band King and Queen at the BIPORAL event in Banana Island, Lagos",
    publication: "Seagull Band Stories",
    storyPath: "/stories/biporal-banana-island",
    body: [{ type: "p", text: "A little piece of Calabar came to Banana Island." }],
  },
  {
    slug: "inside-the-feather-room",
    title: "Inside the feather room: crafting the frontline",
    category: "Studio",
    date: "2026-10-05",
    excerpt:
      "A look inside the Calabar studio where the frontline costumes are built, one feather, bead and wire frame at a time.",
    image: img.gxPlume,
    imageAlt: "Portrait of a Seagull performer in a feathered headdress",
    publication: "Seagull Band Newsroom",
  },
  {
    slug: "cultural-academy-largest-cohort",
    title: "Cultural Academy welcomes largest cohort yet",
    category: "Community",
    date: "2026-09-18",
    excerpt:
      "Young dancers, drummers and makers from across Cross River State join the largest academy intake in the band's history.",
    image: img.g4,
    imageAlt: "Seagull Band performers in carnival costume",
    publication: "Seagull Band Newsroom",
  },
  {
    slug: "sea-gull-band-official-profile",
    title: "Seagull Band Profile",
    category: "Official Profile",
    date: "2024-01-01",
    dateLabel: "Official source",
    excerpt:
      "The Cross River State Government's official Carnival Calabar portal maintains a dedicated profile for Seagull Band among the festival's competing bands.",
    image: img.hero,
    imageAlt: "Seagull Band performers at Carnival Calabar",
    publication: "Carnival Calabar Official Website",
    externalUrl: "https://www.carnival.crossriverstate.gov.ng/carnival/seagull/",
  },
  {
    slug: "sea-gull-celebrates-first-carnival-calabar-victory",
    title: "Seagull Celebrates First Carnival Calabar Victory",
    category: "Awards",
    date: "2016-12-30",
    dateLabel: "2016",
    excerpt:
      "Punch reports on Seagull Band, led by Senator Florence Ita-Giwa, marking its victory at Carnival Calabar and the celebration that followed.",
    image: img.awards,
    imageAlt: "Award recognition on the Carnival stage",
    publication: "Punch Newspapers",
    externalUrl: "https://punchng.com/calabar-carnival-ita-giwas-band-celebrates-victory/",
  },
  {
    slug: "traces-of-time-2025-performance",
    title: 'Carnival Calabar 2025: Seagull\u2019s "Traces of Time" Performance',
    category: "Performance",
    date: "2025-12-28",
    dateLabel: "2025",
    excerpt:
      "BusinessDay's review of the 2025 festival covers Seagull Band's street presentation and the scale of its costumed sections.",
    image: img.parade2026Nine,
    imageAlt: "Seagull Band street presentation from the carnival photo collection",
    publication: "BusinessDay Nigeria",
    externalUrl:
      "https://businessday.ng/life-arts/article/carnival-calabar-enthralling-peak-wrap-up-of-2025-nigerian-tourism-calendar/",
  },
];

export const sortedArticles = [...articles].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

/** Internal stories that own an article page (published or coming soon). */
export const storyArticles = sortedArticles.filter((a) => !a.externalUrl && !a.storyPath);

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function articleHref(a: Article) {
  return a.externalUrl ?? a.storyPath ?? `/news/${a.slug}`;
}

export function isPublished(a: Article) {
  return Boolean(a.body && a.body.length);
}

export function formatDate(a: Article) {
  if (a.dateLabel) return a.dateLabel;
  return new Date(a.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function readingTime(a: Article) {
  const words = (a.body ?? [])
    .map((b) => ("text" in b ? b.text : b.caption ?? ""))
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function neighbours(slug: string) {
  const list = storyArticles;
  const i = list.findIndex((a) => a.slug === slug);
  return {
    prev: i > 0 ? list[i - 1] : undefined,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined,
  };
}

export function related(slug: string, limit = 3) {
  const current = getArticle(slug);
  if (!current) return [];
  const sameCat = sortedArticles.filter((a) => a.slug !== slug && a.category === current.category);
  const rest = sortedArticles.filter((a) => a.slug !== slug && a.category !== current.category);
  return [...sameCat, ...rest].slice(0, limit);
}

export const categories = Array.from(new Set(articles.map((a) => a.category)));
export const years = Array.from(
  new Set(sortedArticles.map((a) => new Date(a.date).getFullYear().toString()))
);
