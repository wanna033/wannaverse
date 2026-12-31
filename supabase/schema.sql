-- Run in the Supabase SQL editor for the project used in config.js.
create table if not exists public.reading_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  version integer not null default 1 check (version > 0),
  updated_at timestamptz not null default now(),
  constraint reading_profiles_object check (jsonb_typeof(payload) = 'object'),
  constraint reading_profiles_size check (octet_length(payload::text) <= 3145728)
);
alter table public.reading_profiles enable row level security;
revoke all on public.reading_profiles from anon, authenticated;
grant select, insert, update, delete on public.reading_profiles to authenticated;
drop policy if exists "Read own profile" on public.reading_profiles;
create policy "Read own profile" on public.reading_profiles for select to authenticated
  using ((select auth.uid()) = user_id);
drop policy if exists "Insert own profile" on public.reading_profiles;
create policy "Insert own profile" on public.reading_profiles for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "Update own profile" on public.reading_profiles;
create policy "Update own profile" on public.reading_profiles for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Delete own profile" on public.reading_profiles;
create policy "Delete own profile" on public.reading_profiles for delete to authenticated
  using ((select auth.uid()) = user_id);
