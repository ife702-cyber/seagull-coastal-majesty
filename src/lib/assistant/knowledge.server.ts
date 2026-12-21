// Builds the assistant's knowledge base from the website's own page and content sources,
// so answers always reflect what is published on the site.
import about from "@/routes/about.tsx?raw";
import history from "@/routes/history.tsx?raw";
import awards from "@/routes/awards.tsx?raw";
import performances from "@/routes/performances.tsx?raw";
import leadership from "@/routes/leadership.tsx?raw";
import carnival from "@/routes/carnival-experience.tsx?raw";
import beyond from "@/routes/beyond-december.tsx?raw";
import join from "@/routes/join.tsx?raw";
import sponsorship from "@/routes/sponsorship.tsx?raw";
import contact from "@/routes/contact.tsx?raw";
import biporal from "@/routes/stories.biporal-banana-island.tsx?raw";
import vote from "@/routes/vote.tsx?raw";
import officialVoting from "@/content/voting.ts?raw";
import membership from "@/content/membership.ts?raw";
import home from "@/routes/index.tsx?raw";
import articles from "@/content/articles.ts?raw";
import press from "@/content/pressNews.ts?raw";

const sources: [string, string][] = [
  ["Home", home],
  ["About", about],
  ["History", history],
  ["Awards", awards],
  ["Performances", performances],
  ["Leadership", leadership],
  ["Carnival Experience", carnival],
  ["Beyond December", beyond],
  ["BIPORAL story", biporal],
  ["Join the Band", join],
  ["Sponsorship", sponsorship],
  ["Contact", contact],
  ["Vote Seagull", vote],
  ["Official Seagull voting destination", officialVoting],
  ["Verified membership figure (MEMBERSHIP_LABEL)", membership],
  ["News articles", articles],
  ["Press coverage", press],
];

function clean(src: string) {
  return src
    .replace(/^\s*import[^;]*;\s*$/gm, "")
    .replace(/className=(\{`[^`]*`\}|"[^"]*"|\{[^}]*\})/g, "")
    .replace(/(src|href|alt|poster|style|key|to)=\{[^}]*\}/g, "")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/[{}()[\];,]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

let cached: string | undefined;
export function getSiteKnowledge() {
  cached ??= sources.map(([name, src]) => `### ${name}\n${clean(src)}`).join("\n\n");
  return cached;
}
