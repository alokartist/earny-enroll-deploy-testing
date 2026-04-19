CREATE POLICY "Anyone can view their enrollment by id"
ON public.enrollments FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can view enrollment payments"
ON public.enrollment_payments FOR SELECT
TO anon, authenticated
USING (true);