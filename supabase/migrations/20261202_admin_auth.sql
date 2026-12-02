create table if not exists public.resort_content (
  id text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create or replace function public.is_primary_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select lower(coalesce(auth.jwt()->>'email', '')) =
         'mk8928644@gmail.com';
$$;

alter table public.resort_content enable row level security;

drop policy if exists "Public can read resort content" on public.resort_content;
create policy "Public can read resort content"
  on public.resort_content for select
  using (true);

drop policy if exists "Only primary admin can modify resort content" on public.resort_content;
create policy "Only primary admin can modify resort content"
  on public.resort_content for all
  using (is_primary_admin())
  with check (is_primary_admin());
