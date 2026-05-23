-- GiftMe beta waitlist (run in Supabase SQL Editor or via CLI)

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now(),
  source text not null default 'mobile_landing'
);

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;

-- Allow anonymous signups from the landing page (insert only)
create policy "waitlist_anon_insert"
  on public.waitlist
  for insert
  to anon
  with check (true);

-- No public read/update/delete; view rows in Supabase Table Editor (service role)
