-- 1) Replace SECURITY DEFINER has_role usage with inline, RLS-safe checks

DROP POLICY IF EXISTS "Admins can view registrations" ON public.registrations;
DROP POLICY IF EXISTS "Admins can update registrations" ON public.registrations;
DROP POLICY IF EXISTS "Admins can delete registrations" ON public.registrations;
DROP POLICY IF EXISTS "Anyone can submit a registration" ON public.registrations;
DROP POLICY IF EXISTS "Admins can read all roles" ON public.user_roles;

CREATE POLICY "Admins can read all roles"
ON public.user_roles FOR SELECT TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles ur
  WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::public.app_role
));

CREATE POLICY "Admins can view registrations"
ON public.registrations FOR SELECT TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles ur
  WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::public.app_role
));

CREATE POLICY "Admins can update registrations"
ON public.registrations FOR UPDATE TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles ur
  WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::public.app_role
))
WITH CHECK (EXISTS (
  SELECT 1 FROM public.user_roles ur
  WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::public.app_role
));

CREATE POLICY "Admins can delete registrations"
ON public.registrations FOR DELETE TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles ur
  WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::public.app_role
));

-- 2) Replace the always-true INSERT policy with validated public submissions
CREATE POLICY "Public can submit a valid registration"
ON public.registrations FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND length(btrim(full_name)) BETWEEN 2 AND 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 200
  AND length(btrim(phone)) BETWEEN 6 AND 30
  AND length(btrim(gender)) BETWEEN 1 AND 40
  AND date_of_birth < CURRENT_DATE AND date_of_birth > (CURRENT_DATE - INTERVAL '120 years')
  AND length(btrim(participation_role)) BETWEEN 1 AND 60
  AND length(btrim(emergency_contact_name)) BETWEEN 2 AND 120
  AND length(btrim(emergency_contact_phone)) BETWEEN 6 AND 30
  AND (address IS NULL OR length(address) <= 300)
  AND (city IS NULL OR length(city) <= 100)
  AND (country IS NULL OR length(country) <= 100)
  AND (tier IS NULL OR length(tier) <= 60)
  AND (costume_size IS NULL OR length(costume_size) <= 40)
  AND (emergency_contact_relationship IS NULL OR length(emergency_contact_relationship) <= 80)
  AND (notes IS NULL OR length(notes) <= 2000)
);

-- 3) Drop the SECURITY DEFINER helper now that nothing depends on it
DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role);
