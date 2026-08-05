import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageShell } from "@/components/site/PageShell";
import { SeagullLogo } from "@/components/site/Logo";

type OAuthApi = {
  getAuthorizationDetails: (
    id: string,
  ) => Promise<{ data: AuthorizationDetails | null; error: { message: string } | null }>;
  approveAuthorization: (
    id: string,
  ) => Promise<{ data: AuthorizationDetails | null; error: { message: string } | null }>;
  denyAuthorization: (
    id: string,
  ) => Promise<{ data: AuthorizationDetails | null; error: { message: string } | null }>;
};

type AuthorizationDetails = {
  client?: { name?: string | null } | null;
  redirect_url?: string | null;
  redirect_to?: string | null;
};

const oauth = () => (supabase.auth as unknown as { oauth: OAuthApi }).oauth;

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({
    authorization_id: typeof s.authorization_id === "string" ? s.authorization_id : "",
  }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("Missing authorization_id");
    const { data } = await supabase.auth.getSession();
    const next = location.pathname + location.searchStr;
    if (!data.session) throw redirect({ to: "/auth", search: { next } });
  },
  loader: async ({ location }) => {
    const authorizationId = new URLSearchParams(location.search).get("authorization_id")!;
    const { data, error } = await oauth().getAuthorizationDetails(authorizationId);
    if (error) throw error;
    const immediate = data?.redirect_url ?? data?.redirect_to;
    if (immediate && !data?.client) throw redirect({ href: immediate });
    return data;
  },
  component: Consent,
  errorComponent: ({ error }) => (
    <PageShell>
      <main className="mx-auto max-w-md px-6 py-40">
        <h1 className="font-display text-3xl text-foreground">Authorization unavailable</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Could not load this authorization request: {String((error as Error)?.message ?? error)}
        </p>
      </main>
    </PageShell>
  ),
});

function Consent() {
  const details = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clientName = details?.client?.name ?? "this application";

  async function decide(approve: boolean) {
    setBusy(true);
    setError(null);
    const { data, error } = approve
      ? await oauth().approveAuthorization(authorization_id)
      : await oauth().denyAuthorization(authorization_id);
    if (error) {
      setBusy(false);
      return setError(error.message);
    }
    const target = data?.redirect_url ?? data?.redirect_to;
    if (!target) {
      setBusy(false);
      return setError("No redirect returned by the authorization server.");
    }
    window.location.href = target;
  }

  return (
    <PageShell>
      <main className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-6 py-40">
        <div className="mb-10">
          <SeagullLogo tone="dark" />
        </div>
        <h1 className="font-display text-4xl text-foreground">Connect {clientName}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {clientName} is requesting access to the Seagull Band tools on your behalf. It will act as
          you, with the same permissions your account already has.
        </p>
        {error && (
          <p role="alert" className="mt-6 text-sm text-crimson">
            {error}
          </p>
        )}
        <div className="mt-10 flex flex-wrap gap-4">
          <button
            disabled={busy}
            onClick={() => decide(true)}
            className="inline-flex items-center gap-3 rounded-full bg-crimson px-8 py-3.5 text-sm text-ivory transition hover:bg-carnival disabled:opacity-60"
          >
            Approve
          </button>
          <button
            disabled={busy}
            onClick={() => decide(false)}
            className="inline-flex items-center gap-3 rounded-full border border-border px-8 py-3.5 text-sm text-foreground transition hover:bg-muted disabled:opacity-60"
          >
            Deny
          </button>
        </div>
      </main>
    </PageShell>
  );
}
