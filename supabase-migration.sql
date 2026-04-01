-- Run this SQL in your Supabase project's SQL Editor
-- (Dashboard > SQL Editor > New Query)

CREATE TABLE vendors (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  business_type TEXT NOT NULL CHECK (business_type IN ('B2C', 'B2B', 'Both')),
  primary_url TEXT NOT NULL,
  date_evaluated TIMESTAMPTZ DEFAULT NOW(),
  criteria JSONB NOT NULL
);

-- Allow all operations since app has no auth
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read" ON vendors
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert" ON vendors
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public delete" ON vendors
  FOR DELETE USING (true);
