CREATE TABLE public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'website',
  welcome_email_status text not null default 'pending',
  created_at timestamptz not null default now()
);
GRANT SELECT ON public.newsletter_subscribers TO authenticated;
GRANT ALL ON public.newsletter_subscribers TO service_role;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read subscribers" ON public.newsletter_subscribers FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'));
CREATE POLICY "Admins can delete subscribers" ON public.newsletter_subscribers FOR DELETE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'));

CREATE TABLE public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  enquiry_type text not null default 'general',
  name text not null,
  email text not null,
  organisation text,
  subject text,
  message text not null,
  applicant_email_status text not null default 'pending',
  notify_email_status text not null default 'pending',
  email_error text,
  created_at timestamptz not null default now()
);
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read contact messages" ON public.contact_messages FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'));
CREATE POLICY "Admins can delete contact messages" ON public.contact_messages FOR DELETE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'));

ALTER TABLE public.vote_notify_signups
  ADD COLUMN IF NOT EXISTS confirmation_email_status text not null default 'pending';
CREATE UNIQUE INDEX IF NOT EXISTS vote_notify_signups_email_key ON public.vote_notify_signups (lower(email));

ALTER TABLE public.registrations
  ADD COLUMN IF NOT EXISTS confirmation_email_status text not null default 'pending';