"use client";

import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BarChart3 } from "lucide-react";
import { EmptyState, Skeleton } from "@/components/ui";
import { cn } from "@/lib/cn";
import { computeAnalytics, formatINR, formatINRCompact } from "./utils";

// Chart colours come from the theme tokens (Tailwind v4 exposes them as CSS variables).
const BRAND = "var(--color-brand-600)";
const BRAND_SOFT = "var(--color-brand-100)";
const GRID = "var(--color-ink-100)";
const TICK = { fill: "var(--color-ink-500)", fontSize: 11 };

function Panel({ title, subtitle, children, className }) {
  return (
    <section className={cn("rounded-2xl border border-ink-100 bg-white p-4 shadow-card sm:p-5", className)}>
      <header className="mb-4">
        <h3 className="text-sm font-semibold text-ink-950">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-ink-500">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}

function Tile({ label, value, sub }) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-card sm:p-5">
      <p className="text-xs font-medium text-ink-500">{label}</p>
      <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink-950 sm:text-[1.75rem]">{value}</p>
      {sub && <p className="mt-1.5 text-xs text-ink-500">{sub}</p>}
    </div>
  );
}

function MonthTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const m = payload[0].payload;
  return (
    <div className="rounded-xl border border-ink-100 bg-white px-3 py-2 text-xs shadow-card">
      <p className="font-semibold text-ink-900">{m.label}</p>
      <p className="mt-0.5 text-ink-700">{formatINR(m.revenue)}</p>
      <p className="text-ink-500">
        {m.count} invoice{m.count === 1 ? "" : "s"}
      </p>
    </div>
  );
}

function RankedBars({ rows, valueKey, format, meta, emptyText }) {
  if (!rows.length) return <p className="py-8 text-center text-sm text-ink-500">{emptyText}</p>;
  const max = Math.max(...rows.map((r) => r[valueKey]), 1);
  return (
    <ol className="space-y-2.5">
      {rows.map((row, i) => (
        <li key={row.name + i} className="grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-x-3 text-sm">
          <span className="text-xs tabular-nums text-ink-400">{i + 1}</span>
          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate font-medium text-ink-900">{row.name}</span>
              <span className="shrink-0 text-xs text-ink-500">{meta(row)}</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-ink-100" aria-hidden="true">
              <div className="h-full rounded-full bg-brand-600" style={{ width: `${Math.max(2, (row[valueKey] / max) * 100)}%` }} />
            </div>
          </div>
          <span className="w-[5.5rem] text-right font-semibold tabular-nums text-ink-950">{format(row[valueKey])}</span>
        </li>
      ))}
    </ol>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading analytics">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-3 h-8 w-32" />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="mt-4 h-64 w-full" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
            <Skeleton className="h-4 w-40" />
            <div className="mt-4 space-y-3">
              {Array.from({ length: 6 }, (_, j) => (
                <Skeleton key={j} className="h-6 w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Analytics({ rows, loading, error }) {
  const a = useMemo(() => (rows ? computeAnalytics(rows) : null), [rows]);

  if (loading) return <LoadingSkeleton />;
  if (error) {
    return <EmptyState icon={<BarChart3 />} title="Analytics could not load" description={error.message} className="bg-white" />;
  }
  if (!a || a.count === 0) {
    return <EmptyState icon={<BarChart3 />} title="Nothing to chart yet" description="Create a few invoices and the trends will appear here." className="bg-white" />;
  }

  const bestMonth = a.monthly.reduce((best, m) => (m.revenue > (best?.revenue ?? -1) ? m : best), null);
  const last12 = a.monthly.reduce((sum, m) => sum + m.revenue, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Tile label="Average invoice value" value={formatINR(a.average)} sub={`Across ${a.count.toLocaleString("en-IN")} invoices`} />
        <Tile label="Revenue, last 12 months" value={formatINR(last12)} sub={`${a.monthly.reduce((n, m) => n + m.count, 0)} invoices`} />
        <Tile label="Best month" value={bestMonth?.revenue ? bestMonth.label : "—"} sub={bestMonth?.revenue ? formatINR(bestMonth.revenue) : "No revenue in the last year"} />
        <Tile label="All-time revenue" value={formatINR(a.total)} sub={`${a.count.toLocaleString("en-IN")} invoices in total`} />
      </div>

      <Panel title="Monthly revenue" subtitle="Last 12 months by invoice date">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={a.monthly} margin={{ top: 8, right: 8, bottom: 0, left: 0 }} barCategoryGap="30%">
              <CartesianGrid vertical={false} stroke={GRID} strokeWidth={1} />
              <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: GRID }} tick={TICK} interval={0} minTickGap={0} />
              <YAxis tickFormatter={formatINRCompact} tickLine={false} axisLine={false} tick={TICK} width={56} />
              <Tooltip cursor={{ fill: BRAND_SOFT, opacity: 0.5 }} content={<MonthTooltip />} />
              <Bar dataKey="revenue" fill={BRAND} radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Top customers" subtitle="By total billed, all time">
          <RankedBars
            rows={a.topCustomers}
            valueKey="revenue"
            format={formatINR}
            meta={(r) => `${r.count} invoice${r.count === 1 ? "" : "s"}`}
            emptyText="No customers yet."
          />
        </Panel>
        <Panel title="Most rented items" subtitle="Invoices that include each item, all time">
          <RankedBars
            rows={a.topItems}
            valueKey="count"
            format={(n) => `${n}×`}
            meta={(r) => `${r.qty.toLocaleString("en-IN")} units · ${formatINRCompact(r.revenue)}`}
            emptyText="No line items found."
          />
        </Panel>
      </div>
    </div>
  );
}
