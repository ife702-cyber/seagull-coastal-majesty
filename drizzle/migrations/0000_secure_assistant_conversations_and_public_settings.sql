CREATE TABLE public.assistant_conversations (
  conversation_id uuid PRIMARY KEY,
  access_token_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON TABLE public.assistant_conversations FROM anon, authenticated;
GRANT ALL ON TABLE public.assistant_conversations TO service_role;
ALTER TABLE public.assistant_conversations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read site settings" ON public.site_settings;
CREATE POLICY "Public can read site settings"
  ON public.site_settings
  FOR SELECT
  TO anon
  USING (key IN ('vote', 'countdown', 'quote_of_the_week'));
CREATE POLICY "Authenticated users can read public settings or admin settings"
  ON public.site_settings
  FOR SELECT
  TO authenticated
  USING (
    key IN ('vote', 'countdown', 'quote_of_the_week')
    OR EXISTS (
      SELECT 1
      FROM public.user_roles AS ur
      WHERE ur.user_id = (select auth.uid())
        AND ur.role = 'admin'::public.app_role
    )
  );