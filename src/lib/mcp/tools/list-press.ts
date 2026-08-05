import { defineTool } from "@lovable.dev/mcp-js";
import { pressNews } from "@/content/pressNews";

export default defineTool({
  name: "list_press_coverage",
  title: "List verified press coverage",
  description:
    "List the verified press articles about Seagull Band published on the site, with headline, summary, date, outlet and original link.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(pressNews, null, 2) }],
    structuredContent: { count: pressNews.length, articles: pressNews },
  }),
});
