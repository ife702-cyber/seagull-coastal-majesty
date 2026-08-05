import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { contentTypes, type SiteContent } from "@/lib/site-content";

type Draft = Partial<SiteContent> & { type: string; title: string };

const empty: Draft = {
  type: "weekly_update",
  title: "",
  subtitle: "",
  body: "",
  image_url: "",
  link_url: "",
  link_label: "",
  published_at: "",
  sort_order: 0,
  active: true,
};

const field =
  "w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm text-foreground outline-none focus:border-carnival";

function Editor({
  value,
  onChange,
  onSave,
  onDelete,
  saving,
  isNew,
}: {
  value: Draft;
  onChange: (d: Draft) => void;
  onSave: () => void;
  onDelete?: () => void;
  saving: boolean;
  isNew?: boolean;
}) {
  const set = (patch: Partial<Draft>) => onChange({ ...value, ...patch });
  return (
    <div className="rounded-2xl border border-border p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="eyebrow mb-2 block">Section</span>
          <select value={value.type} onChange={(e) => set({ type: e.target.value })} className={field}>
            {contentTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="eyebrow mb-2 block">Title</span>
          <input value={value.title ?? ""} onChange={(e) => set({ title: e.target.value })} className={field} />
        </label>
        <label className="text-sm">
          <span className="eyebrow mb-2 block">Label or subtitle</span>
          <input value={value.subtitle ?? ""} onChange={(e) => set({ subtitle: e.target.value })} className={field} />
        </label>
        <label className="text-sm">
          <span className="eyebrow mb-2 block">Date</span>
          <input type="date" value={value.published_at ?? ""} onChange={(e) => set({ published_at: e.target.value })} className={field} />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="eyebrow mb-2 block">Text</span>
          <textarea rows={3} value={value.body ?? ""} onChange={(e) => set({ body: e.target.value })} className={field} />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="eyebrow mb-2 block">Image URL</span>
          <input value={value.image_url ?? ""} onChange={(e) => set({ image_url: e.target.value })} className={field} placeholder="https://" />
        </label>
        <label className="text-sm">
          <span className="eyebrow mb-2 block">Link URL</span>
          <input value={value.link_url ?? ""} onChange={(e) => set({ link_url: e.target.value })} className={field} placeholder="/gallery or https://" />
        </label>
        <label className="text-sm">
          <span className="eyebrow mb-2 block">Link label</span>
          <input value={value.link_label ?? ""} onChange={(e) => set({ link_label: e.target.value })} className={field} />
        </label>
        <label className="text-sm">
          <span className="eyebrow mb-2 block">Order</span>
          <input type="number" value={value.sort_order ?? 0} onChange={(e) => set({ sort_order: Number(e.target.value) })} className={field} />
        </label>
        <label className="flex items-center gap-3 text-sm sm:self-end sm:pb-2">
          <input type="checkbox" checked={value.active ?? true} onChange={(e) => set({ active: e.target.checked })} className="h-4 w-4 accent-[color:var(--crimson,#8B1E2D)]" />
          Visible on the website
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          onClick={onSave}
          disabled={saving || !value.title.trim()}
          className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-2.5 text-sm text-ivory transition hover:bg-carnival disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : isNew ? <Plus className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          {isNew ? "Add item" : "Save changes"}
        </button>
        {onDelete && (
          <button onClick={onDelete} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm text-foreground transition hover:bg-muted">
            <Trash2 className="h-4 w-4" /> Delete
          </button>
        )}
      </div>
    </div>
  );
}

function clean(d: Draft) {
  const nul = (v?: string | null) => (v && v.trim() ? v.trim() : null);
  return {
    type: d.type,
    title: d.title.trim(),
    subtitle: nul(d.subtitle),
    body: nul(d.body),
    image_url: nul(d.image_url),
    link_url: nul(d.link_url),
    link_label: nul(d.link_label),
    published_at: nul(d.published_at),
    sort_order: d.sort_order ?? 0,
    active: d.active ?? true,
  };
}

/** Admin CRUD for every dynamic homepage section. */
export function ContentManager() {
  const qc = useQueryClient();
  const [draft, setDraft] = useState<Draft>(empty);
  const [edits, setEdits] = useState<Record<string, Draft>>({});

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin_site_content"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("*")
        .order("type", { ascending: true })
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as SiteContent[];
    },
  });

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["admin_site_content"] });
    qc.invalidateQueries({ queryKey: ["site_content"] });
  };

  const create = useMutation({
    mutationFn: async (d: Draft) => {
      const { error } = await supabase.from("site_content").insert(clean(d));
      if (error) throw error;
    },
    onSuccess: () => {
      setDraft(empty);
      invalidate();
    },
  });

  const update = useMutation({
    mutationFn: async ({ id, d }: { id: string; d: Draft }) => {
      const { error } = await supabase.from("site_content").update(clean(d)).eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("site_content").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-3xl text-foreground">Add homepage content</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Weekly updates, events, spotlights, behind the scenes, banners, countdown milestones and
          Seagull Experience cards. Anything you add here appears on the website immediately.
        </p>
        <div className="mt-6">
          <Editor value={draft} onChange={setDraft} onSave={() => create.mutate(draft)} saving={create.isPending} isNew />
        </div>
        {create.error && <p className="mt-3 text-sm text-crimson">Could not save. Check you have admin access.</p>}
      </div>

      <div>
        <h2 className="font-display text-3xl text-foreground">Existing content</h2>
        {isLoading && (
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading
          </p>
        )}
        {error && <p className="mt-4 text-sm text-crimson">You need admin access to manage content.</p>}
        {!isLoading && !error && !data?.length && (
          <p className="mt-4 text-sm text-muted-foreground">Nothing yet. Add your first item above.</p>
        )}
        <div className="mt-6 space-y-5">
          {data?.map((item) => {
            const d = edits[item.id] ?? ({ ...item, published_at: item.published_at ?? "" } as Draft);
            return (
              <Editor
                key={item.id}
                value={d}
                onChange={(next) => setEdits((e) => ({ ...e, [item.id]: next }))}
                onSave={() => update.mutate({ id: item.id, d })}
                onDelete={() => remove.mutate(item.id)}
                saving={update.isPending}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
