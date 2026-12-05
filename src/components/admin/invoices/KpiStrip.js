"use client";

import { useMemo } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { Skeleton } from "@/components/ui";
import { cn } from "@/lib/cn";
import { financialYearLabel, financialYearStart, formatINR, monthKey, toNumber } from "./utils";

function summarise(data) {
  const now = data?.now ? new Date(data.now) : new Date();
  const thisKey = monthKey(now);
  const lastKey = monthKey(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  const fyStart = financialYearStart(now).getTime();
  const out = {
    thisMonth: { count: 0, revenue: 0 },
    lastMonth: { count: 0, revenue: 0 },
    fy: { count: 0, revenue: 0 },
    pending: { count: 0, amount: 0 },
  };
  for (const row of data?.recent ?? []) {
    if (row.payment_status === "cancelled") continue;
    const amount = toNumber(row.amount);
    const key = monthKey(row.invoice_date);
    const time = row.invoice_date ? new Date(row.invoice_date).getTime() : 0;
    if (key === thisKey) {
      out.thisMonth.count += 1;
      out.thisMonth.revenue += amount;
    } else if (key === lastKey) {
      out.lastMonth.count += 1;
      out.lastMonth.revenue += amount;
    }
    if (time >= fyStart) {
      out.fy.count += 1;
      out.fy.revenue += amount;
    }
  }
  for (const row of data?.outstanding ?? []) {
    const due = Math.max(0, toNumber(row.amount) - toNumber(row.amount_paid));
    if (due > 0) {
      out.pending.count += 1;
      out.pending.amount += due;
    }
  }
  return out;
}

function Delta({ current, previous, upIsGood = true }) {
  if (!previous && !current) return <span className="text-xs text-ink-400">No data last month</span>;
  if (!previous) return <span className="text-xs text-ink-500">Nothing last month</span>;
  const pct = ((current - previous) / previous) * 100;
  const flat = Math.abs(pct) < 0.5;
  const good = flat ? null : pct > 0 === upIsGood;
  const Icon = flat ? Minus : pct > 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-medium",
        flat ? "text-ink-500" : good ? "text-emerald-700" : "text-brand-700"
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {flat ? "Flat" : `${pct > 0 ? "+" : ""}${Math.round(pct)}%`}
      <span className="font-normal text-ink-500">&nbsp;vs last month</span>
    </span>
  );
}

function Tile({ label, value, sub, children, loading }) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-card sm:p-5">
      <p className="text-xs font-medium text-ink-500">{label}</p>
      {loading ? (
        <>
          <Skeleton className="mt-2 h-8 w-28" />
          <Skeleton className="mt-2 h-3.5 w-36" />
        </>
      ) : (
        <>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink-950 sm:text-[1.75rem]">{value}</p>
          <div className="mt-1.5 flex min-h-4 flex-wrap items-center gap-x-2 text-xs text-ink-500">
            {children}
            {sub && <span>{sub}</span>}
          </div>
        </>
      )}
    </div>
  );
}

export default function KpiStrip({ data, loading, hasStatus }) {
  const s = useMemo(() => summarise(data), [data]);
  const now = data?.now ? new Date(data.now) : new Date();
  const monthName = now.toLocaleDateString("en-IN", { month: "long" });

  return (
    <section aria-label="Key figures" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <Tile label={`Invoices in ${monthName}`} value={s.thisMonth.count} loading={loading}>
        <Delta current={s.thisMonth.count} previous={s.lastMonth.count} />
      </Tile>
      <Tile label={`Revenue in ${monthName}`} value={formatINR(s.thisMonth.revenue)} loading={loading}>
        <Delta current={s.thisMonth.revenue} previous={s.lastMonth.revenue} />
      </Tile>
      <Tile
        label={`Revenue ${financialYearLabel(now)}`}
        value={formatINR(s.fy.revenue)}
        loading={loading}
        sub={`${s.fy.count} invoice${s.fy.count === 1 ? "" : "s"} since 1 April`}
      />
      <Tile
        label="Pending payments"
        value={hasStatus ? formatINR(s.pending.amount) : "—"}
        loading={loading}
        sub={
          hasStatus
            ? s.pending.count
              ? `${s.pending.count} invoice${s.pending.count === 1 ? "" : "s"} not fully paid`
              : "Everything is settled"
            : "Needs migration 003 (payment status)"
        }
      />
    </section>
  );
}
