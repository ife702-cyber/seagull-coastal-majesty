CREATE TABLE public.payments (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid references public.registrations(id) on delete set null,
  provider text not null check (provider in ('paystack','flutterwave')),
  reference text not null unique,
  provider_reference text,
  email text not null,
  tier text,
  amount_ngn numeric(14,2) not null,
  amount_usd numeric(10,2) not null,
  status text not null default 'pending' check (status in ('pending','paid','failed','abandoned')),
  raw jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

GRANT ALL ON public.payments TO service_role;
GRANT SELECT ON public.payments TO authenticated;

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read payments" ON public.payments FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::app_role));

CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON public.payments
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

ALTER TABLE public.registrations ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'unpaid';
CREATE INDEX IF NOT EXISTS payments_registration_id_idx ON public.payments(registration_id);