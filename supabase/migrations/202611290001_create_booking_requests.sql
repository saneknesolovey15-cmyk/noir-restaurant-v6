-- NOIR booking requests (MVP: requests require manual restaurant confirmation).
-- Apply with: supabase db push
create extension if not exists pgcrypto;

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  customer_email text not null check (char_length(customer_email) <= 254),
  booking_date date not null,
  booking_time time not null,
  guests smallint not null check (guests between 1 and 6),
  message text not null default '' check (char_length(message) <= 1000),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'declined', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists booking_requests_date_status_idx
  on public.booking_requests (booking_date, status);

alter table public.booking_requests enable row level security;

-- No public policies are intentionally created. Browser clients cannot read
-- or write booking data directly; the Edge Function uses the server-only
-- SUPABASE_SERVICE_ROLE_KEY after validating each request.
revoke all on public.booking_requests from anon, authenticated;
