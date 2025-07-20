-- This script can be run multiple times without causing errors.
-- It will create tables only if they do not already exist.

-- Create Businesses Table
CREATE TABLE IF NOT EXISTS businesses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  category text,
  email text,
  phone text,
  website text,
  status text DEFAULT 'Active'::text,
  description text
);

-- Create Clients Table
CREATE TABLE IF NOT EXISTS clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  email text,
  phone text,
  status text DEFAULT 'Neutral'::text,
  notes text,
  requirements text
);

-- Create Services Table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  description text,
  price numeric DEFAULT 0,
  category text,
  duration text,
  availability text,
  target_audience text,
  prerequisites text,
  service_location text,
  is_featured boolean DEFAULT false
);

-- Create Products Table
CREATE TABLE IF NOT EXISTS products (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    name text NOT NULL,
    description text,
    price numeric DEFAULT 0,
    sku text,
    stock_quantity integer DEFAULT 0,
    supplier text,
    category text
);


-- Set up Row Level Security (RLS)
-- This is a basic setup that allows public read access.
-- You might want to customize this for your specific application needs.

-- Enable RLS for all tables
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist, to avoid errors on re-run
DROP POLICY IF EXISTS "Allow public read access" ON businesses;
DROP POLICY IF EXISTS "Allow all access for authenticated users" ON businesses;

DROP POLICY IF EXISTS "Allow public read access" ON clients;
DROP POLICY IF EXISTS "Allow all access for authenticated users" ON clients;

DROP POLICY IF EXISTS "Allow public read access" ON services;
DROP POLICY IF EXISTS "Allow all access for authenticated users" ON services;

DROP POLICY IF EXISTS "Allow public read access" ON products;
DROP POLICY IF EXISTS "Allow all access for authenticated users" ON products;

-- Create policies for businesses
CREATE POLICY "Allow public read access" ON businesses FOR SELECT USING (true);
CREATE POLICY "Allow all access for authenticated users" ON businesses FOR ALL USING (auth.role() = 'authenticated');

-- Create policies for clients
CREATE POLICY "Allow public read access" ON clients FOR SELECT USING (true);
CREATE POLICY "Allow all access for authenticated users" ON clients FOR ALL USING (auth.role() = 'authenticated');

-- Create policies for services
CREATE POLICY "Allow public read access" ON services FOR SELECT USING (true);
CREATE POLICY "Allow all access for authenticated users" ON services FOR ALL USING (auth.role() = 'authenticated');

-- Create policies for products
CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);
CREATE POLICY "Allow all access for authenticated users" ON products FOR ALL USING (auth.role() = 'authenticated');
