-- Create businesses table
create table
  public.businesses (
    id uuid not null default gen_random_uuid (),
    created_at timestamp with time zone not null default now(),
    name text not null,
    category text null,
    email text null,
    phone text null,
    website text null,
    status text null,
    description text null,
    constraint businesses_pkey primary key (id)
  ) tablespace pg_default;

-- Create clients table
create table
  public.clients (
    id uuid not null default gen_random_uuid (),
    created_at timestamp with time zone not null default now(),
    name text not null,
    email text null,
    phone text null,
    status text null,
    notes text null,
    requirements text null,
    constraint clients_pkey primary key (id)
  ) tablespace pg_default;

-- Create services table
create table
  public.services (
    id uuid not null default gen_random_uuid (),
    created_at timestamp with time zone not null default now(),
    name text not null,
    description text null,
    price real null,
    category text null,
    duration text null,
    constraint services_pkey primary key (id)
  ) tablespace pg_default;

-- Enable Row Level Security
alter table public.businesses enable row level security;
alter table public.clients enable row level security;
alter table public.services enable row level security;

-- Create policies for public access
create policy "Allow public read access" on public.businesses for select using (true);
create policy "Allow public insert access" on public.businesses for insert with check (true);
create policy "Allow public update access" on public.businesses for update using (true);
create policy "Allow public delete access" on public.businesses for delete using (true);

create policy "Allow public read access" on public.clients for select using (true);
create policy "Allow public insert access" on public.clients for insert with check (true);
create policy "Allow public update access" on public.clients for update using (true);
create policy "Allow public delete access" on public.clients for delete using (true);

create policy "Allow public read access" on public.services for select using (true);
create policy "Allow public insert access" on public.services for insert with check (true);
create policy "Allow public update access" on public.services for update using (true);
create policy "Allow public delete access" on public.services for delete using (true);
