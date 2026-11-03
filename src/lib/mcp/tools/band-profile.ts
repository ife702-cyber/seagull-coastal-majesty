import { defineTool } from "@lovable.dev/mcp-js";
import { MEMBERSHIP_LABEL } from "@/content/membership";

const profile = {
  name: "Seagull Band",
  home: "Calabar, Cross River State, Nigeria",
  founded: 2004,
  members: `${MEMBERSHIP_LABEL} active members`,
  leader: "Senator Florence Ita-Giwa",
  event: "Carnival Calabar",
  website: "https://seagullband.org",
  themes: [
    { year: 2026, theme: "Rethinking Our Collective Destiny" },
    { year: 2025, theme: "Traces of Time" },
    { year: 2024, theme: "Our Shared Prosperity" },
    { year: 2023, theme: "Season of Sweetness" },
    { year: 2022, theme: "Agro-Industrialisation" },
  ],
};

export default defineTool({
  name: "band_profile",
  title: "Seagull Band profile",
  description:
    "Return public facts about Seagull Band: founding year, leadership, membership size, home city and the official carnival themes by year.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(profile, null, 2) }],
    structuredContent: profile,
  }),
});
