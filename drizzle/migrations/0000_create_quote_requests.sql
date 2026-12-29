CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  company_size text NOT NULL,
  service text NOT NULL,
  budget text NOT NULL,
  timeline text NOT NULL,
  details text NOT NULL
);
CREATE INDEX quote_requests_created_at_idx ON public.quote_requests (created_at DESC);
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;