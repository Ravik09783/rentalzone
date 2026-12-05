-- Rental Zone: admin accounts, editable page content and image uploads.
--
-- Safe to run while the old site is still live: it only adds new things.
-- Run it in Supabase Dashboard -> SQL Editor -> New query.
--
-- Before running, create the admin login:
--   Authentication -> Users -> Add user -> Create new user
--   (enter email + password, tick "Auto Confirm User").
-- Then put that email in step 5 at the bottom. Running the file again is safe.

-- 1. Who is an admin ------------------------------------------------------------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

-- Each user may only see their own row. There is deliberately no insert/update
-- policy: admins are added here in the SQL Editor, never from the website.
drop policy if exists "admins see own row" on public.admins;
create policy "admins see own row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

-- True when the signed-in user is in public.admins. Used by the app and by the
-- policies below.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2. Editable page content ---------------------------------------------------------
-- One row per page (site, home, about, services, products, gallery, contact).
-- No row = the page shows its original content from src/content/defaults.js.
create table if not exists public.site_content (
  slug       text primary key check (slug ~ '^[a-z0-9-]+$'),
  content    jsonb not null default '{}'::jsonb check (jsonb_typeof(content) = 'object'),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.site_content enable row level security;
revoke all on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;

drop policy if exists "site_content public read"  on public.site_content;
drop policy if exists "site_content admin insert" on public.site_content;
drop policy if exists "site_content admin update" on public.site_content;
drop policy if exists "site_content admin delete" on public.site_content;

create policy "site_content public read" on public.site_content
  for select to anon, authenticated using (true);
create policy "site_content admin insert" on public.site_content
  for insert to authenticated with check ((select public.is_admin()));
create policy "site_content admin update" on public.site_content
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "site_content admin delete" on public.site_content
  for delete to authenticated using ((select public.is_admin()));

-- 3. Image uploads -------------------------------------------------------------------
-- Public bucket: anyone can view the images, only admins can add or change them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-media', 'site-media', true, 5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "site-media admin read"   on storage.objects;
drop policy if exists "site-media admin upload" on storage.objects;
drop policy if exists "site-media admin update" on storage.objects;
drop policy if exists "site-media admin delete" on storage.objects;

create policy "site-media admin read" on storage.objects
  for select to authenticated using (bucket_id = 'site-media' and (select public.is_admin()));
create policy "site-media admin upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-media' and (select public.is_admin()));
create policy "site-media admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'site-media' and (select public.is_admin()))
  with check (bucket_id = 'site-media' and (select public.is_admin()));
create policy "site-media admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'site-media' and (select public.is_admin()));

-- 4. Make the API see the new tables right away ------------------------------------
notify pgrst, 'reload schema';

-- 5. Make your account an admin ------------------------------------------------------
-- Replace the email with the one you created under Authentication -> Users.
-- Run just this statement again later to add more admins.
insert into public.admins (user_id)
select id from auth.users where email = 'CHANGE-ME@example.com'
on conflict (user_id) do nothing;
