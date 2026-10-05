import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { storyArticles, isPublished } from "@/content/articles";

const BASE_URL = "https://seagullband.org";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0" },
          { path: "/about", priority: "0.9" },
          { path: "/carnival-experience", priority: "0.9" },
          { path: "/beyond-december", priority: "0.9" },
          { path: "/gallery", priority: "0.8" },
          { path: "/gallery/biporal-banana-island", priority: "0.9" },
          { path: "/join", priority: "0.8" },
          { path: "/sponsorship", priority: "0.8" },
          { path: "/shop", priority: "0.7" },
          { path: "/news", priority: "0.8" },
          { path: "/stories/biporal-banana-island", priority: "0.9" },
          { path: "/contact", priority: "0.7" },
          { path: "/history", priority: "0.6" },
          { path: "/leadership", priority: "0.6" },
          { path: "/awards", priority: "0.6" },
          { path: "/performances", priority: "0.7" },
          { path: "/beyond/gull-nest", priority: "0.8" },
          { path: "/beyond/touring-exhibition", priority: "0.8" },
        ];
        for (const a of storyArticles) {
          if (isPublished(a) && !a.storyPath) entries.push({ path: `/news/${a.slug}`, priority: "0.7" });
        }
        const urls = entries.map(
          (e) =>
            `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>weekly</changefreq><priority>${e.priority}</priority></url>`
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
