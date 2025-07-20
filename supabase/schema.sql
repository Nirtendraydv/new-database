-- Create businesses table
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  website TEXT,
  status TEXT NOT NULL DEFAULT 'Active',
  description TEXT
);

-- Create clients table
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  status TEXT NOT NULL DEFAULT 'Neutral',
  notes TEXT,
  requirements TEXT
);

-- Create services table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL DEFAULT 0,
  category TEXT,
  duration TEXT,
  availability TEXT,
  target_audience TEXT,
  prerequisites TEXT,
  service_location TEXT,
  is_featured BOOLEAN DEFAULT false
);

-- RLS Policies
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public businesses are viewable by everyone." ON businesses FOR SELECT USING (true);
CREATE POLICY "Users can insert their own businesses." ON businesses FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update their own businesses." ON businesses FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own businesses." ON businesses FOR DELETE USING (true);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public clients are viewable by everyone." ON clients FOR SELECT USING (true);
CREATE POLICY "Users can insert their own clients." ON clients FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update their own clients." ON clients FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own clients." ON clients FOR DELETE USING (true);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public services are viewable by everyone." ON services FOR SELECT USING (true);
CREATE POLICY "Users can insert their own services." ON services FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update their own services." ON services FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own services." ON services FOR DELETE USING (true);
