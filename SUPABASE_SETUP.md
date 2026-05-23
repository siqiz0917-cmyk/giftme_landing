# Supabase waitlist setup

**Public site:** after Supabase is configured, deploy with [DEPLOY.md](./DEPLOY.md) to get a shareable link (Vercel).

## 1. Create a Supabase project

1. Go to [https://supabase.com](https://supabase.com) and create a project.
2. Open **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`

## 2. Create the `waitlist` table

In the Supabase dashboard, open **SQL Editor** and run the migration:

`supabase/migrations/001_waitlist.sql`

Or paste:

```sql
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now(),
  source text not null default 'mobile_landing'
);

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;

create policy "waitlist_anon_insert"
  on public.waitlist
  for insert
  to anon
  with check (true);
```

## 3. Configure the app

```bash
cp .env.example .env
```

Edit `.env` with your URL and anon key, then restart the dev server:

```bash
npm run dev
# or
npm run start
```

## 4. View signups

Supabase → **Table Editor** → `waitlist`

Each row shows `email`, `created_at`, and `source` (`mobile_landing`).

## Security notes

- Only **insert** is allowed for anonymous users (landing page signups).
- Emails are not readable from the browser; use the Supabase dashboard or service role for exports.
