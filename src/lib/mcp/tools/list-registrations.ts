import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_registrations",
  title: "List band registrations",
  description:
    "List Seagull Band member registrations. Requires an administrator account; optionally filter by search text, participation role or status.",
  inputSchema: {
    search: z.string().optional().describe("Match against name, email or phone."),
    participation_role: z
      .string()
      .optional()
      .describe("Dancer, Designer, Volunteer, Diaspora Member or Supporter."),
    status: z.string().optional().describe("Registration status, for example 'pending'."),
    limit: z.number().int().optional().describe("Maximum rows to return (default 25, max 200)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ search, participation_role, status, limit }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const max = Math.min(Math.max(limit ?? 25, 1), 200);
    let query = supabase
      .from("registrations")
      .select(
        "id, full_name, email, phone, gender, participation_role, tier, costume_size, city, country, status, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(max);

    if (participation_role) query = query.eq("participation_role", participation_role);
    if (status) query = query.eq("status", status);
    if (search) {
      const term = `%${search.replace(/[%,]/g, "")}%`;
      query = query.or(`full_name.ilike.${term},email.ilike.${term},phone.ilike.${term}`);
    }

    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    const rows = data ?? [];
    if (rows.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: "No registrations matched. If you expected results, confirm this account has administrator access.",
          },
        ],
        structuredContent: { count: 0, registrations: [] },
      };
    }
    return {
      content: [{ type: "text", text: JSON.stringify(rows, null, 2) }],
      structuredContent: { count: rows.length, registrations: rows },
    };
  },
});
