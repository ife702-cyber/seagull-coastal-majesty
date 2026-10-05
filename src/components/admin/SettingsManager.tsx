import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Save } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { settingDefaults } from "@/lib/site-content";

const field =
  "w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm text-foreground outline-none focus:border-carnival";

type Row = { key: string; value: Record<string, unknown> };

const groups: { key: string; label: string; help: string; fields: { name: string; label: string; type?: string; options?: string[] }[] }[] = [
  {
    key: "vote",
    label: "Vote Seagull page",
    help: "Controls the fee, status and the reserved area for the official voting widget.",
    fields: [
      { name: "fee_naira", label: "Fee per vote (Naira)", type: "number" },
      { name: "status", label: "Voting status", options: ["coming_soon", "open", "closed"] },
      { name: "platform_name", label: "Official platform name" },
      { name: "widget_embed_url", label: "Official voting widget URL (embed)" },
      { name: "opens_note", label: "Note shown while voting is closed", type: "textarea" },
    ],
  },
  {
    key: "countdown",
    label: "Carnival countdown",
    help: "The live countdown shown on the homepage.",
    fields: [
      { name: "label", label: "Countdown label" },
      { name: "target_date", label: "Target date and time (ISO)" },
      { name: "sublabel", label: "Sub label" },
    ],
  },
  {
    key: "quote_of_the_week",
    label: "Quote of the week",
    help: "Shown beside Last Week at Seagull.",
    fields: [
      { name: "quote", label: "Quote", type: "textarea" },
      { name: "attribution", label: "Attribution" },
    ],
  },
];

/** Admin editor for site-wide settings such as the vote fee and countdown. */
export function SettingsManager() {
  const qc = useQueryClient();
  const [local, setLocal] = useState<Record<string, Record<string, unknown>>>({});

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin_site_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("key, value");
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  useEffect(() => {
    if (!data) return;
    const next: Record<string, Record<string, unknown>> = {};
    for (const g of groups) {
      const stored = data.find((r) => r.key === g.key)?.value ?? {};
      next[g.key] = { ...(settingDefaults[g.key] as object), ...stored };
    }
    setLocal(next);
  }, [data]);

  const save = useMutation({
    mutationFn: async (key: string) => {
      const { error } = await supabase
        .from("site_settings")
        .upsert({ key, value: local[key] as never }, { onConflict: "key" });
      if (error) throw error;
    },
    onSuccess: (_r, key) => {
      qc.invalidateQueries({ queryKey: ["admin_site_settings"] });
      qc.invalidateQueries({ queryKey: ["site_settings", key] });
    },
  });

  if (isLoading) {
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading settings
      </p>
    );
  }
  if (error) return <p className="text-sm text-crimson">You need admin access to change settings.</p>;

  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <div key={g.key} className="rounded-2xl border border-border p-6">
          <h2 className="font-display text-2xl text-foreground">{g.label}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{g.help}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {g.fields.map((f) => {
              const v = local[g.key]?.[f.name] ?? "";
              const set = (val: unknown) =>
                setLocal((s) => ({ ...s, [g.key]: { ...s[g.key], [f.name]: val } }));
              return (
                <label key={f.name} className={`text-sm ${f.type === "textarea" ? "sm:col-span-2" : ""}`}>
                  <span className="eyebrow mb-2 block">{f.label}</span>
                  {f.options ? (
                    <select value={String(v)} onChange={(e) => set(e.target.value)} className={field}>
                      {f.options.map((o) => (
                        <option key={o} value={o}>
                          {o.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>
                  ) : f.type === "textarea" ? (
                    <textarea rows={3} value={String(v)} onChange={(e) => set(e.target.value)} className={field} />
                  ) : (
                    <input
                      type={f.type === "number" ? "number" : "text"}
                      value={String(v)}
                      onChange={(e) => set(f.type === "number" ? Number(e.target.value) : e.target.value)}
                      className={field}
                    />
                  )}
                </label>
              );
            })}
          </div>
          <button
            onClick={() => save.mutate(g.key)}
            disabled={save.isPending}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-2.5 text-sm text-ivory transition hover:bg-carnival disabled:opacity-50"
          >
            {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save {g.label.toLowerCase()}
          </button>
        </div>
      ))}
    </div>
  );
}
