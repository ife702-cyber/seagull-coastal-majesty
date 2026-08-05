CREATE TABLE public.sponsorship_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text not null,
  email text not null,
  tier text not null,
  message text,
  applicant_email_status text not null default 'pending',
  notify_email_status text not null default 'pending',
  email_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

GRANT ALL ON public.sponsorship_inquiries TO service_role;
GRANT SELECT, UPDATE, DELETE ON public.sponsorship_inquiries TO authenticated;

ALTER TABLE public.sponsorship_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read sponsorship inquiries" ON public.sponsorship_inquiries FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::app_role));

CREATE POLICY "Admins can update sponsorship inquiries" ON public.sponsorship_inquiries FOR UPDATE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::app_role))
WITH CHECK (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::app_role));

CREATE POLICY "Admins can delete sponsorship inquiries" ON public.sponsorship_inquiries FOR DELETE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::app_role));

CREATE TRIGGER update_sponsorship_inquiries_updated_at BEFORE UPDATE ON public.sponsorship_inquiries
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();