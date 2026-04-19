
-- Enum for course duration
CREATE TYPE public.course_duration AS ENUM ('2-months', '3-months');

-- Enum for enrollment role count
CREATE TYPE public.enrollment_role AS ENUM ('1-role', '3-roles');

-- Enrollments table
CREATE TABLE public.enrollments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  college TEXT NOT NULL,
  address TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  duration public.course_duration NOT NULL,
  role_count public.enrollment_role NOT NULL,
  price INTEGER NOT NULL,
  original_price INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create enrollments"
  ON public.enrollments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Enrollment payments table
CREATE TABLE public.enrollment_payments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  enrollment_id UUID NOT NULL REFERENCES public.enrollments(id) ON DELETE CASCADE,
  utr_number TEXT NOT NULL,
  amount INTEGER NOT NULL,
  status public.payment_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  verified_at TIMESTAMPTZ
);

ALTER TABLE public.enrollment_payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create enrollment payments"
  ON public.enrollment_payments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Trigger for updated_at
CREATE TRIGGER update_enrollments_updated_at
  BEFORE UPDATE ON public.enrollments
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_enrollment_payments_enrollment_id ON public.enrollment_payments(enrollment_id);
