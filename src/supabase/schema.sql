-- Create custom types for status fields to enforce data integrity.
CREATE TYPE business_status AS ENUM ('Active', 'Inactive');
CREATE TYPE client_status AS ENUM ('Interested', 'Not Interested', 'Neutral');

-- Create the businesses table if it doesn't exist.
CREATE TABLE IF NOT EXISTS businesses (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  name text NOT NULL,
  category text,
  email text,
  phone text,
  website text,
  status business_status DEFAULT 'Active'::business_status,
  description text
);

-- Create the clients table if it doesn't exist.
CREATE TABLE IF NOT EXISTS clients (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  name text NOT NULL,
  email text,
  phone text,
  status client_status DEFAULT 'Neutral'::client_status,
  notes text,
  requirements text
);

-- Create the services table if it doesn't exist.
CREATE TABLE IF NOT EXISTS services (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  name text NOT NULL,
  description text,
  price numeric NOT NULL,
  category text,
  duration text,
  availability text,
  target_audience text,
  prerequisites text,
  service_location text,
  is_featured boolean DEFAULT false
);

-- Enable Row Level Security (RLS) for all tables.
-- This is a security best practice in Supabase.
-- By default, it denies all access. We will add policies below.
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public (anon) access to the tables.
-- In a real production app, you would likely have more restrictive policies
-- based on user authentication (e.g., allow users to only see their own data).

-- Policies for 'businesses' table
DROP POLICY IF EXISTS "Allow public read access to businesses" ON businesses;
CREATE POLICY "Allow public read access to businesses" ON businesses FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert access to businesses" ON businesses;
CREATE POLICY "Allow public insert access to businesses" ON businesses FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update access to businesses" ON businesses;
CREATE POLICY "Allow public update access to businesses" ON businesses FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete access to businesses" ON businesses;
CREATE POLICY "Allow public delete access to businesses" ON businesses FOR DELETE USING (true);


-- Policies for 'clients' table
DROP POLICY IF EXISTS "Allow public read access to clients" ON clients;
CREATE POLICY "Allow public read access to clients" ON clients FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert access to clients" ON clients;
CREATE POLICY "Allow public insert access to clients" ON clients FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update access to clients" ON clients;
CREATE POLICY "Allow public update access to clients" ON clients FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete access to clients" ON clients;
CREATE POLICY "Allow public delete access to clients" ON clients FOR DELETE USING (true);


-- Policies for 'services' table
DROP POLICY IF EXISTS "Allow public read access to services" ON services;
CREATE POLICY "Allow public read access to services" ON services FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert access to services" ON services;
CREATE POLICY "Allow public insert access to services" ON services FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update access to services" ON services;
CREATE POLICY "Allow public update access to services" ON services FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete access to services" ON services;
CREATE POLICY "Allow public delete access to services" ON services FOR DELETE USING (true);
