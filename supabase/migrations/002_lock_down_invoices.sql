-- Rental Zone: only signed-in admins may read, create or edit invoices.
--
-- Until now the invoice table was open to the public (anon) key, which is
-- visible in the browser: anyone could read or change every invoice.
--
-- Run this AFTER the Next.js site is live and you can sign in at /admin.
-- The old site's /bill page uses the public key and stops working once this runs.
-- Requires 001_admin_and_site_content.sql (it uses public.is_admin()).

revoke all on public.invoice from anon;
revoke usage, select on all sequences in schema public from anon;

grant select, insert, update on public.invoice to authenticated;
grant usage, select on all sequences in schema public to authenticated;

drop policy if exists "invoice read"   on public.invoice;
drop policy if exists "invoice insert" on public.invoice;
drop policy if exists "invoice update" on public.invoice;
drop policy if exists "invoice admin read"   on public.invoice;
drop policy if exists "invoice admin insert" on public.invoice;
drop policy if exists "invoice admin update" on public.invoice;

create policy "invoice admin read" on public.invoice
  for select to authenticated using ((select public.is_admin()));
create policy "invoice admin insert" on public.invoice
  for insert to authenticated with check ((select public.is_admin()));
create policy "invoice admin update" on public.invoice
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

notify pgrst, 'reload schema';
