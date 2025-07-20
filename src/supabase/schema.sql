-- supabase/schema.sql

-- Drop tables if they exist (for a clean slate during development)
-- You might want to remove this in production
DROP TABLE IF EXISTS public.businesses CASCADE;
DROP TABLE IF EXISTS public.clients CASCADE;
DROP TABLE IF EXISTS public.services CASCADE;
DROP TABLE IF EXISTS public.products CASCADE;

-- Create businesses table
CREATE TABLE IF NOT EXISTS public.businesses (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  category text,
  email text,
  phone text,
  website text,
  status text DEFAULT 'Active'::text,
  description text
);

-- Add comments for businesses table
COMMENT ON TABLE public.businesses IS 'Stores information about businesses.';
COMMENT ON COLUMN public.businesses.name IS 'The name of the business.';
COMMENT ON COLUMN public.businesses.category IS 'The category or industry of the business.';
COMMENT ON COLUMN public.businesses.email IS 'The contact email for the business.';
COMMENT ON COLUMN public.businesses.phone IS 'The contact phone number for the business.';
COMMENT ON COLUMN public.businesses.website IS 'The official website of the business.';
COMMENT ON COLUMN public.businesses.status IS 'The current status of the business (e.g., Active, Inactive).';
COMMENT ON COLUMN public.businesses.description IS 'A brief description of the business.';

-- Create clients table
CREATE TABLE IF NOT EXISTS public.clients (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  email text,
  phone text,
  status text DEFAULT 'Neutral'::text,
  notes text,
  requirements text
);

-- Add comments for clients table
COMMENT ON TABLE public.clients IS 'Stores information about individual clients.';
COMMENT ON COLUMN public.clients.name IS 'The name of the client.';
COMMENT ON COLUMN public.clients.email IS 'The contact email for the client.';
COMMENT ON COLUMN public.clients.phone IS 'The contact phone number for the client.';
COMMENT ON COLUMN public.clients.status IS 'The status of the client (e.g., Interested, Not Interested).';
COMMENT ON COLUMN public.clients.notes IS 'General notes about the client.';
COMMENT ON COLUMN public.clients.requirements IS 'Specific requirements of the client.';

-- Create services table
CREATE TABLE IF NOT EXISTS public.services (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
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

-- Add comments for services table
COMMENT ON TABLE public.services IS 'Stores information about services offered.';
COMMENT ON COLUMN public.services.name IS 'The name of the service.';
COMMENT ON COLUMN public.services.description IS 'A detailed description of the service.';
COMMENT ON COLUMN public.services.price IS 'The price of the service.';
COMMENT ON COLUMN public.services.category IS 'The category the service belongs to.';
COMMENT ON COLUMN public.services.duration IS 'The duration of the service (e.g., 1 hour, 3 months).';
COMMENT ON COLUMN public.services.availability IS 'When the service is available (e.g., Weekdays, 9am-5pm).';
COMMENT ON COLUMN public.services.target_audience IS 'The ideal customer for this service.';
COMMENT ON COLUMN public.services.prerequisites IS 'Any prerequisites for the service.';
COMMENT ON COLUMN public.services.service_location IS 'Where the service is provided (e.g., Online, On-site).';
COMMENT ON COLUMN public.services.is_featured IS 'Whether the service is featured.';

-- Create products table
CREATE TABLE IF NOT EXISTS public.products (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  description text,
  price numeric DEFAULT 0,
  sku text,
  stock_quantity integer DEFAULT 0,
  supplier text,
  category text
);

-- Add comments for products table
COMMENT ON TABLE public.products IS 'Stores information about products and inventory.';
COMMENT ON COLUMN public.products.name IS 'The name of the product.';
COMMENT ON COLUMN public.products.description IS 'A detailed description of the product.';
COMMENT ON COLUMN public.products.price IS 'The price of the product.';
COMMENT ON COLUMN public.products.sku IS 'The Stock Keeping Unit for the product.';
COMMENT ON COLUMN public.products.stock_quantity IS 'The quantity of the product in stock.';
COMMENT ON COLUMN public.products.supplier IS 'The supplier of the product.';
COMMENT ON COLUMN public.products.category IS 'The category the product belongs to.';


-- Set up Row Level Security (RLS)

-- Enable RLS for all tables
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Allow all for authenticated users" ON public.businesses;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON public.clients;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON public.services;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON public.products;

-- Create policies to allow all authenticated users to perform all operations
CREATE POLICY "Allow all for authenticated users" ON public.businesses
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all for authenticated users" ON public.clients
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all for authenticated users" ON public.services
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all for authenticated users" ON public.products
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
