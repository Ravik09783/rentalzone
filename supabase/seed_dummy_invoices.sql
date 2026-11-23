-- 509 dummy invoices (#1 - #509) for testing the billing site.
-- Run AFTER schema.sql, in Supabase Dashboard -> SQL Editor.
-- Only inserts when the invoice table is empty, so re-running it is safe.
-- The next real invoice will be #510.
--
-- To remove the dummy data later (invoice numbering continues from 510):
--   delete from public.invoice where customer_name like 'Dummy Customer %';

insert into public.invoice
  (id, created_at, updated_at, invoice_date, event_date, event_venue,
   customer_name, customer_address, customer_phone, amount, items)
select
  g.i,
  t.ts,
  t.ts,
  t.ts::date,
  (t.ts + ((g.i % 20) || ' days')::interval)::date,
  (array['Community Hall', 'Banquet Hall', 'Farm House', 'Hotel Garden',
         'Marriage Lawn', 'Temple Ground'])[1 + (g.i % 6)],
  'Dummy Customer ' || g.i,
  'Dummy Address ' || g.i,
  '9' || lpad(((g.i::bigint * 7919393) % 1000000000)::text, 9, '0'),
  it.total,
  it.items
from generate_series(1, 509) as g(i)
-- spread over the last ~12 months, oldest = #1, newest = #509
cross join lateral (
  select now() - ((509 - g.i) * interval '17 hours') as ts
) t
cross join lateral (
  select
    coalesce(sum((s.x ->> 'amount')::numeric), 0) as total,
    jsonb_agg(s.x order by s.k)                   as items
  from (
    select
      k,
      jsonb_build_object(
        'description', d.descr,
        'qty',    q.qty,
        'days',   q.days,
        'rate',   d.rate,
        'amount', q.qty * q.days * d.rate
      ) as x
    from generate_series(1, 1 + (g.i % 4)) as k          -- 1 to 4 items per invoice
    cross join lateral (
      select c.descr, c.rate
      from (values
        (0, 'Tent / Shamiyana',          2500),
        (1, 'Plastic Chair',               10),
        (2, 'Round Table',                150),
        (3, 'Stage Setup',               8000),
        (4, 'LED Par Light',              300),
        (5, 'Sound System',              5000),
        (6, 'Generator (15 KVA)',        3500),
        (7, 'Air Cooler',                 600),
        (8, 'Carpet (per 100 sq ft)',     400),
        (9, 'Flower Decoration',         4000)
      ) as c(idx, descr, rate)
      where c.idx = (g.i * 7 + k * 3) % 10
    ) d
    cross join lateral (
      select
        case when d.rate < 100 then 50 * (1 + (g.i + k) % 6)   -- chairs: 50-300
             else 1 + (g.i + k) % 4 end                         -- others: 1-4
          as qty,
        1 + (g.i % 3) as days
    ) q
  ) s
) it
where not exists (select 1 from public.invoice);

-- Keep the auto-number in sync so the next invoice gets #510.
select setval(
  pg_get_serial_sequence('public.invoice', 'id'),
  (select coalesce(max(id), 1) from public.invoice)
);
