import { useQuery } from "@tanstack/react-query";
import { Download, Loader2, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Signup = { id: string; email: string; full_name: string | null; created_at: string };

/** Everyone who asked to be notified when Carnival voting opens. */
export function NotifyList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["vote_notify_signups"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("vote_notify_signups")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Signup[];
    },
  });

  const rows = data ?? [];

  function exportCsv() {
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [
      ["Name", "Email", "Joined"].map(esc).join(","),
      ...rows.map((r) => [r.full_name, r.email, r.created_at].map(esc).join(",")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `seagull-vote-notify-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-foreground">Vote notify list</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isLoading ? "Loading" : `${rows.length} supporters waiting for voting to open`}
          </p>
        </div>
        <button
          onClick={exportCsv}
          disabled={!rows.length}
          className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-2.5 text-sm text-ivory transition hover:bg-carnival disabled:opacity-50"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      {error && <p className="mt-6 text-sm text-crimson">You need admin access to view this list.</p>}
      {isLoading && (
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading
        </p>
      )}
      {!isLoading && !error && !rows.length && (
        <div className="mt-10 rounded-3xl border border-border p-16 text-center">
          <Mail className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">No sign ups yet.</p>
        </div>
      )}
      {!!rows.length && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Name", "Email", "Joined"].map((c) => (
                  <th key={c} className="whitespace-nowrap px-4 py-4 eyebrow">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-border/60">
                  <td className="px-4 py-4 text-foreground">{r.full_name ?? "-"}</td>
                  <td className="px-4 py-4 text-muted-foreground">{r.email}</td>
                  <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                    {new Date(r.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
