-- Non-destructive, idempotent extension for The Corridor CMS pages & staff viewer.
-- Reuses existing public.* / private.* schema (marker: dilraj-editorial-v1).
-- Does NOT drop, truncate, or modify existing articles, cases, or team rows.

create table if not exists public.site_pages (
  slug text primary key check (slug in ('about', 'vision', 'contact', 'submission-guidelines', 'join-our-team', 'privacy', 'terms')),
  title text not null,
  eyebrow text not null default '',
  body jsonb not null default '[]'::jsonb,
  meta_title text not null default '',
  meta_description text not null default '',
  canonical_url text not null default '',
  og_image text not null default '/brand/the-corridor-logo-white-bg-1024.png',
  status text not null default 'draft' check (status in ('draft', 'published')),
  updated_at timestamptz not null default now()
);

alter table public.site_pages enable row level security;

drop policy if exists public_site_pages on public.site_pages;
create policy public_site_pages on public.site_pages
  for select to anon, authenticated
  using (status = 'published');

drop policy if exists staff_read on public.site_pages;
create policy staff_read on public.site_pages
  for select to authenticated
  using ((select private.is_staff()));

drop policy if exists staff_insert on public.site_pages;
create policy staff_insert on public.site_pages
  for insert to authenticated
  with check ((select private.is_staff()));

drop policy if exists staff_update on public.site_pages;
create policy staff_update on public.site_pages
  for update to authenticated
  using ((select private.is_staff()))
  with check ((select private.is_staff()));

drop policy if exists staff_delete on public.site_pages;
create policy staff_delete on public.site_pages
  for delete to authenticated
  using ((select private.is_staff()));

create or replace function public.list_staff_accounts()
returns table (user_id uuid, role text, active boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select s.user_id, s.role, s.active
  from private.staff_accounts s
  where (select private.is_admin());
$$;

revoke all on function public.list_staff_accounts() from public, anon;
grant execute on function public.list_staff_accounts() to authenticated;
