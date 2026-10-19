// First Carnival Calabar dry run, Big Qua Shopping Mall, Calabar. Original uploaded files, used as provided.
import v1 from "./seagull-dry-run-01.mp4.asset.json";
import v2 from "./seagull-dry-run-02.mp4.asset.json";
import p1 from "./seagull-dry-run-01-poster.jpg.asset.json";
import p2 from "./seagull-dry-run-02-poster.jpg.asset.json";

export const dryRunEvent = {
  title: "First Carnival Dry Run",
  location: "Big Qua Shopping Mall, Calabar",
  summary: "Seagull Band is taking part in the Carnival Calabar activities as Calabar gets ready for Carnival.",
};

export const dryRunVideos = [
  { src: v1.url, poster: p1.url, caption: "Seagull Band dancers at the first Carnival dry run, Big Qua Shopping Mall, Calabar." },
  { src: v2.url, poster: p2.url, caption: "Seagull Band on the route during the first Carnival dry run in Calabar." },
];
