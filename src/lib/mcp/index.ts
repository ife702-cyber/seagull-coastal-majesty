import { auth, defineMcp } from "@lovable.dev/mcp-js";
import bandProfileTool from "./tools/band-profile";
import listPressTool from "./tools/list-press";
import listRegistrationsTool from "./tools/list-registrations";
import registrationStatsTool from "./tools/registration-stats";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "seagull-legacy",
  title: "Seagull Legacy",
  version: "0.1.0",
  instructions:
    "Tools for the Seagull Band website. Use `band_profile` and `list_press_coverage` for public information about the band, and `list_registrations` / `registration_stats` to review member registrations (administrator accounts only).",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [bandProfileTool, listPressTool, listRegistrationsTool, registrationStatsTool],
});
