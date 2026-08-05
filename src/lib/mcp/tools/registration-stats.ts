import { defineTool } from "@lovable.dev/mcp-js";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "registration_stats",
  title: "Registration statistics",
  description:
    "Summarise Seagull Band registrations: total count plus breakdowns by participation role, membership tier and status. Requires an administrator account.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_input, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase
      .from("registrations")
      .select("participation_role, tier, status")
      .limit(5000);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };

    const rows = data ?? [];
    const tally = (key: "participation_role" | "tier" | "status") =>
      rows.reduce<Record<string, number>>((acc, row) => {
        const value = (row[key] as string | null) ?? "unspecified";
        acc[value] = (acc[value] ?? 0) + 1;
        return acc;
      }, {});

    const summary = {
      total: rows.length,
      by_role: tally("participation_role"),
      by_tier: tally("tier"),
      by_status: tally("status"),
    };
    return {
      content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
      structuredContent: summary,
    };
  },
});
