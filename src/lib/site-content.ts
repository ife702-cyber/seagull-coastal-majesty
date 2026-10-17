import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/**
 * Admin-managed content blocks. Every dynamic homepage section reads from this
 * table, so editors can update the site without a code change.
 */
export type SiteContent = {
  id: string;
  type: string;
  title: string;
  subtitle: string | null;
  body: string | null;
  image_url: string | null;
  link_url: string | null;
  link_label: string | null;
  published_at: string | null;
  sort_order: number;
  active: boolean;
  created_at: string;
  updated_at: string;
};

/** Content types available in the admin dashboard. */
export const contentTypes = [
  { value: "weekly_update", label: "Last Week at Seagull" },
  { value: "event", label: "Upcoming Event" },
  { value: "behind_the_scenes", label: "Behind the Scenes" },
  { value: "member_spotlight", label: "Member Spotlight" },
  { value: "volunteer_spotlight", label: "Volunteer Spotlight" },
  { value: "sponsor_spotlight", label: "Sponsor Spotlight" },
  { value: "featured", label: "Featured (rotating)" },
  { value: "experience", label: "The Seagull Experience card" },
  { value: "banner", label: "Homepage banner" },
  { value: "milestone", label: "Countdown milestone" },
] as const;

export function contentTypeLabel(value: string) {
  return contentTypes.find((t) => t.value === value)?.label ?? value;
}

async function fetchContent(types: string[]) {
  const { data, error } = await supabase
    .from("site_content")
    .select("*")
    .in("type", types)
    .eq("active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as SiteContent[];
}

/** Active content of one or more types, ordered for display. */
export function useSiteContent(types: string | string[]) {
  const list = Array.isArray(types) ? types : [types];
  return useQuery({
    queryKey: ["site_content", ...list],
    queryFn: () => fetchContent(list),
    staleTime: 60_000,
  });
}

export type VoteSettings = {
  fee_naira: number;
  status: "coming_soon" | "open" | "closed";
  platform_name: string;
  widget_embed_url: string;
  opens_note: string;
};

export type CountdownSettings = {
  label: string;
  target_date: string;
  sublabel: string;
};

export type QuoteSettings = { quote: string; attribution: string };

export const settingDefaults: Record<string, unknown> = {
  vote: {
    fee_naira: 100,
    status: "coming_soon",
    platform_name: "the official Carnival Calabar platform",
    widget_embed_url: "",
    opens_note:
      "Voting hasn't started yet. When voting opens, the official voting link will be available on the Seagull voting page.",
  } satisfies VoteSettings,
  countdown: {
    label: "Carnival Calabar 2026",
    target_date: "2026-12-27T09:00:00+01:00",
    sublabel: "Grand parade, Calabar",
  } satisfies CountdownSettings,
  quote_of_the_week: {
    quote: "We do not just parade. We tell the story of our people.",
    attribution: "Senator Princess Florence Ita-Giwa, Band Leader",
  } satisfies QuoteSettings,
};

/** A single admin-editable settings record, with a safe built-in default. */
export function useSiteSetting<T>(key: string) {
  return useQuery({
    queryKey: ["site_settings", key],
    queryFn: async (): Promise<T> => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", key)
        .maybeSingle();
      if (error) throw error;
      const fallback = settingDefaults[key] as T;
      if (!data) return fallback;
      return { ...(fallback as object), ...(data.value as object) } as T;
    },
    staleTime: 60_000,
  });
}
