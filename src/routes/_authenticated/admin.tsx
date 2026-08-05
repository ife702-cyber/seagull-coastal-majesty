import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageShell } from "@/components/site/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { Download, Loader2, LogOut, Search, Users } from "lucide-react";
import { ContentManager } from "@/components/admin/ContentManager";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { NotifyList } from "@/components/admin/NotifyList";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Registrations Dashboard: Seagull Band Admin" },
      {
        name: "description",
        content: "Administrator dashboard to view, search and export Seagull Band member registrations.",
      },
      { property: "og:title", content: "Registrations Dashboard: Seagull Band Admin" },
      { property: "og:description", content: "View, search and export Seagull Band registrations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type Registration = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  gender: string;
  date_of_birth: string;
  address: string | null;
  city: string | null;
  country: string | null;
  participation_role: string;
  tier: string | null;
  costume_size: string | null;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_relationship: string | null;
  notes: string | null;
  status: string;
  created_at: string;
};

const columns: { key: keyof Registration; label: string }[] = [
  { key: "full_name", label: "Full name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "gender", label: "Gender" },
  { key: "date_of_birth", label: "Date of birth" },
  { key: "participation_role", label: "Role" },
  { key: "tier", label: "Tier" },
  { key: "costume_size", label: "Size" },
  { key: "city", label: "City" },
  { key: "country", label: "Country" },
  { key: "address", label: "Address" },
  { key: "emergency_contact_name", label: "Emergency contact" },
  { key: "emergency_contact_phone", label: "Emergency phone" },
  { key: "emergency_contact_relationship", label: "Relationship" },
  { key: "notes", label: "Notes" },
  { key: "status", label: "Status" },
  { key: "created_at", label: "Registered on" },
];

function toCsv(rows: Registration[]) {
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = columns.map((c) => esc(c.label)).join(",");
  const body = rows.map((r) => columns.map((c) => esc(r[c.key])).join(",")).join("\n");
  return `${head}\n${body}`;
}

const tabs = [
  { id: "registrations", label: "Registrations" },
  { id: "content", label: "Website content" },
  { id: "settings", label: "Settings" },
  { id: "notify", label: "Vote notify list" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function AdminPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>("registrations");

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-6 pt-36 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Administration</span>
            <h1 className="mt-3 font-display text-5xl text-foreground">Seagull control room</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Manage registrations and everything that changes on the website through the season.
            </p>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-foreground transition hover:bg-muted"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-b border-border pb-px">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-t-xl px-5 py-3 text-sm transition ${
                tab === t.id
                  ? "border-b-2 border-crimson text-crimson"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-12">
          {tab === "registrations" && <RegistrationsTab />}
          {tab === "content" && <ContentManager />}
          {tab === "settings" && <SettingsManager />}
          {tab === "notify" && <NotifyList />}
        </div>
      </section>
    </PageShell>
  );
}

function RegistrationsTab() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");

  const { data, isLoading, error } = useQuery({
    queryKey: ["registrations"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("registrations")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Registration[];
    },
  });

  const rows = data ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (role !== "all" && r.participation_role !== role) return false;
      if (!q) return true;
      return [r.full_name, r.email, r.phone, r.city, r.country, r.emergency_contact_name]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [rows, query, role]);

  const roles = useMemo(
    () => Array.from(new Set(rows.map((r) => r.participation_role))).sort(),
    [rows],
  );

  function exportCsv() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `seagull-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl text-foreground">Registrations</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isLoading ? "Loading records" : `${filtered.length} of ${rows.length} records`}
          </p>
        </div>
        <button
          onClick={exportCsv}
          disabled={!filtered.length}
          className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 text-sm text-ivory transition hover:bg-carnival disabled:opacity-50"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>


        <div className="mt-10 flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search registrations"
              placeholder="Search by name, email, phone or city"
              className="w-full rounded-full border border-border bg-transparent py-3 pl-11 pr-5 text-sm text-foreground outline-none focus:border-carnival"
            />
          </div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            aria-label="Filter by role"
            className="rounded-full border border-border bg-transparent px-5 py-3 text-sm text-foreground outline-none focus:border-carnival"
          >
            <option value="all">All roles</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="mt-10 rounded-2xl border border-border p-6 text-sm text-crimson">
            You don't have permission to view registrations, or the records could not be loaded. Ask
            an existing administrator to grant your account admin access.
          </p>
        )}

        {isLoading ? (
          <div className="mt-16 flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading registrations
          </div>
        ) : !error && filtered.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-border p-16 text-center">
            <Users className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">No registrations match your search yet.</p>
          </div>
        ) : (
          !error && (
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    {["Full name","Email","Phone","Gender","Date of birth","Role","Tier","Emergency contact","Registered on"].map((c) => (
                      <th key={c} className="whitespace-nowrap px-4 py-4 eyebrow">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.id} className="border-t border-border/60 align-top">
                      <td className="px-4 py-4 font-medium text-foreground">{r.full_name}</td>
                      <td className="px-4 py-4 text-muted-foreground">{r.email}</td>
                      <td className="px-4 py-4 text-muted-foreground">{r.phone}</td>
                      <td className="px-4 py-4 text-muted-foreground">{r.gender}</td>
                      <td className="px-4 py-4 text-muted-foreground">{r.date_of_birth}</td>
                      <td className="px-4 py-4 text-muted-foreground">{r.participation_role}</td>
                      <td className="px-4 py-4 text-muted-foreground">{r.tier ?? "-"}</td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {r.emergency_contact_name}
                        <div className="text-xs">{r.emergency_contact_phone}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
    </>

  );
}
