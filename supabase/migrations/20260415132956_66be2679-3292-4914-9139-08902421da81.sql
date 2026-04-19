
-- Fix payments policies
DROP POLICY IF EXISTS "Anyone can create a payment" ON public.payments;
DROP POLICY IF EXISTS "Anyone can read payments" ON public.payments;

CREATE POLICY "Authenticated users can create payments" ON public.payments FOR INSERT TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = customer_id AND c.user_id = auth.uid())
);
CREATE POLICY "Users can read their own payments" ON public.payments FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = customer_id AND c.user_id = auth.uid())
);

-- Fix referral_codes policies
DROP POLICY IF EXISTS "Anyone can check referral codes" ON public.referral_codes;
DROP POLICY IF EXISTS "Anyone can create a referral code" ON public.referral_codes;
DROP POLICY IF EXISTS "Anyone can update referral counts" ON public.referral_codes;

-- Anyone can validate a referral code (public read for code validation)
CREATE POLICY "Anyone can check referral codes" ON public.referral_codes FOR SELECT USING (true);

-- Only authenticated users can create their own referral codes
CREATE POLICY "Authenticated users can create referral codes" ON public.referral_codes FOR INSERT TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = customer_id AND c.user_id = auth.uid())
);

-- Only code owners can update referral counts
CREATE POLICY "Code owners can update referral counts" ON public.referral_codes FOR UPDATE TO authenticated USING (
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = customer_id AND c.user_id = auth.uid())
);
