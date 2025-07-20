-- Create the businesses table if it doesn't exist
CREATE TABLE IF NOT EXISTS businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  category TEXT,
  email TEXT,
  phone TEXT,
  website TEXT,
  status TEXT,
  description TEXT
);
-- Enable RLS for the businesses table
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
-- Allow public read access to the businesses table
CREATE POLICY "Allow public read access" ON businesses FOR SELECT USING (true);
-- Allow all authenticated access to the businesses table
CREATE POLICY "Allow all authenticated access" ON businesses FOR ALL USING (true);


-- Create the clients table if it doesn't exist
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  status TEXT,
  notes TEXT,
  requirements TEXT
);
-- Enable RLS for the clients table
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
-- Allow public read access to the clients table
CREATE POLICY "Allow public read access" ON clients FOR SELECT USING (true);
-- Allow all authenticated access to the clients table
CREATE POLICY "Allow all authenticated access" ON clients FOR ALL USING (true);


-- Create the services table if it doesn't exist
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC,
  category TEXT,
  duration TEXT,
  availability TEXT,
  target_audience TEXT,
  prerequisites TEXT,
  service_location TEXT,
  is_featured BOOLEAN
);
-- Enable RLS for the services table
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
-- Allow public read access to the services table
CREATE POLICY "Allow public read access" ON services FOR SELECT USING (true);
-- Allow all authenticated access to the services table
CREATE POLICY "Allow all authenticated access" ON services FOR ALL USING (true);

-- Create the products table if it doesn't exist
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC,
  sku TEXT,
  stock_quantity INTEGER,
  supplier TEXT,
  category TEXT
);
-- Enable RLS for the products table
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
-- Allow public read access to the products table
CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);
-- Allow all authenticated access to the products table
CREATE POLICY "Allow all authenticated access" ON products FOR ALL USING (true);
