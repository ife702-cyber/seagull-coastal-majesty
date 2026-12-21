// December 2026 Carnival Calabar dry runs. Original uploaded files, used as provided;
// posters are frames taken from each video. Captions will be added when supplied.
import v01 from "./december-2026-dry-runs/video-01.mp4";
import v02 from "./december-2026-dry-runs/video-02.mp4";
import v04 from "./december-2026-dry-runs/video-04.mp4";
import v08 from "./december-2026-dry-runs/video-08.mp4";
import v09 from "./december-2026-dry-runs/video-09.mp4";
import v10 from "./december-2026-dry-runs/video-10.mp4";
import v12 from "./december-2026-dry-runs/video-12.mp4";
import p01 from "./december-2026-dry-runs/video-01-poster.jpg";
import p02 from "./december-2026-dry-runs/video-02-poster.jpg";
import p04 from "./december-2026-dry-runs/video-04-poster.jpg";
import p08 from "./december-2026-dry-runs/video-08-poster.jpg";
import p09 from "./december-2026-dry-runs/video-09-poster.jpg";
import p10 from "./december-2026-dry-runs/video-10-poster.jpg";
import p12 from "./december-2026-dry-runs/video-12-poster.jpg";
import lastDryRunPoster from "./december-2026-dry-runs/last-dry-run-poster.jpg";
import juniorDryRunPoster from "./december-2026-dry-runs/junior-dry-run-poster.jpg";
import seniorResults from "./december-2026-dry-runs/senior-dry-run-results.jpg";
import juniorResults from "./december-2026-dry-runs/junior-dry-run-results.jpg";
import paradePoster from "./december-2026-dry-runs/parade-of-bands-poster.jpg";

export const december2026DryRuns = {
  title: "December 2026 – Seagull Performance at Calabar Carnival (Dry Runs)",
};

/** Portrait videos (9:16), in upload order. */
export const december2026DryRunVideos = [
  { src: v01, poster: p01 },
  { src: v02, poster: p02 },
  { src: v04, poster: p04 },
  { src: v08, poster: p08 },
  { src: v09, poster: p09 },
  { src: v10, poster: p10 },
  { src: v12, poster: p12 },
];

/** Event posters and official result sheets, in date order. */
export const december2026DryRunImages = [
  { src: lastDryRunPoster, width: 1020, height: 1280 },
  { src: seniorResults, width: 1280, height: 985 },
  { src: juniorDryRunPoster, width: 1023, height: 1280 },
  { src: juniorResults, width: 1280, height: 977 },
  { src: paradePoster, width: 1255, height: 1280 },
];
