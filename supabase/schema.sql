-- Run this SQL in your Supabase Dashboard -> SQL Editor
-- Project: https://supabase.com/dashboard/project/ziuqvdfhbldlycojkkev/sql/new

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  service text not null,
  budget text not null,
  description text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_email text not null,
  client_phone text not null,
  project_title text not null,
  amount_inr integer not null check (amount_inr >= 0),
  status text not null default 'pending' check (status in ('paid', 'pending', 'failed')),
  provider text not null default 'Razorpay / UPI',
  reference_id text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
alter table public.payments enable row level security;

-- Lock down direct public reads; server API routes use SUPABASE_SECRET_KEY.
drop policy if exists "Allow public insert on enquiries" on public.enquiries;
create policy "Allow public insert on enquiries"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- Allow authenticated admin users (JWT user_metadata.role = 'admin') to receive Realtime updates.
drop policy if exists "Allow admin select on enquiries" on public.enquiries;
create policy "Allow admin select on enquiries"
  on public.enquiries
  for select
  to authenticated
  using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

drop policy if exists "Allow admin select on payments" on public.payments;
create policy "Allow admin select on payments"
  on public.payments
  for select
  to authenticated
  using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

-- Enable Supabase Realtime replication for both tables.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'enquiries'
  ) then
    alter publication supabase_realtime add table public.enquiries;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'payments'
  ) then
    alter publication supabase_realtime add table public.payments;
  end if;
end $$;
