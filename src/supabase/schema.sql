-- supabase/schema.sql

-- Enable RLS for all tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated;

-- Businesses Table
-- Stores information about the businesses in the directory.
CREATE TABLE IF NOT EXISTS businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  website TEXT,
  status TEXT NOT NULL DEFAULT 'Active', -- 'Active' or 'Inactive'
  description TEXT
);

-- Clients Table
-- Stores information about potential or existing clients.
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Neutral', -- 'Interested', 'Not Interested', or 'Neutral'
  notes TEXT,
  requirements TEXT
);

-- Services Table
-- Stores information about the services offered.
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price REAL NOT NULL,
  category TEXT NOT NULL,
  duration TEXT,
  availability TEXT,
  target_audience TEXT,
  prerequisites TEXT,
  service_location TEXT,
  is_featured BOOLEAN DEFAULT false
);

-- Policies for businesses table
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON businesses;
CREATE POLICY "Allow public read access" ON businesses FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow authenticated users to insert" ON businesses;
CREATE POLICY "Allow authenticated users to insert" ON businesses FOR INSERT WITH CHECK (auth.role() = 'authenticated');
DROP POLICY IF EXISTS "Allow authenticated users to update" ON businesses;
CREATE POLICY "Allow authenticated users to update" ON businesses FOR UPDATE USING (auth.role() = 'authenticated');
DROP POLICY IF EXISTS "Allow authenticated users to delete" ON businesses;
CREATE POLICY "Allow authenticated users to delete" ON businesses FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for clients table
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON clients;
CREATE POLICY "Allow public read access" ON clients FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow authenticated users to insert" ON clients;
CREATE POLICY "Allow authenticated users to insert" ON clients FOR INSERT WITH CHECK (auth.role() = 'authenticated');
DROP POLICY IF EXISTS "Allow authenticated users to update" ON clients;
CREATE POLICY "Allow authenticated users to update" ON clients FOR UPDATE USING (auth.role() = 'authenticated');
DROP POLICY IF EXISTS "Allow authenticated users to delete" ON clients;
CREATE POLICY "Allow authenticated users to delete" ON clients FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for services table
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON services;
CREATE POLICY "Allow public read access" ON services FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow authenticated users to insert" ON services;
CREATE POLICY "Allow authenticated users to insert" ON services FOR INSERT WITH CHECK (auth.role() = 'authenticated');
DROP POLICY IF EXISTS "Allow authenticated users to update" ON services;
CREATE POLICY "Allow authenticated users to update" ON services FOR UPDATE USING (auth.role() = 'authenticated');
DROP POLICY IF EXISTS "Allow authenticated users to delete" ON services;
CREATE POLICY "Allow authenticated users to delete" ON services FOR DELETE USING (auth.role() = 'authenticated');
