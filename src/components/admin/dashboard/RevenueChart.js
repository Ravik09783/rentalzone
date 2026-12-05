"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatINR, formatINRCompact } from "@/components/admin/shell/format";

// Invoiced amount per month for the last six months. `data` is computed on the
// server: [{ key: "2026-07", label: "Jul", total: 12345, count: 3 }].

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-xl border border-ink-100 bg-white px-3 py-2 text-xs shadow-card">
      <p className="font-semibold text-ink-900">{point.longLabel}</p>
      <p className="mt-0.5 tabular-nums text-ink-700">{formatINR(point.total)}</p>
      <p className="text-ink-500">
        {point.count} invoice{point.count === 1 ? "" : "s"}
      </p>
    </div>
  );
}

export default function RevenueChart({ data }) {
  const empty = data.every((d) => d.total === 0);
  return (
    <div className="relative h-56 w-full sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }} barCategoryGap="38%">
          {!empty && <CartesianGrid vertical={false} stroke="var(--color-ink-100)" strokeDasharray="0" />}
          <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "var(--color-ink-500)", fontSize: 12 }} dy={6} />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={64}
            tick={empty ? false : { fill: "var(--color-ink-500)", fontSize: 11 }}
            domain={[0, empty ? 1 : "auto"]}
            tickFormatter={(v) => (v === 0 ? "0" : formatINRCompact(v))}
            allowDecimals={false}
          />
          <Tooltip cursor={{ fill: "var(--color-ink-50)" }} content={<ChartTooltip />} />
          <Bar dataKey="total" fill="var(--color-brand-600)" radius={[4, 4, 0, 0]} maxBarSize={44} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
      {empty && (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-ink-500">
          No invoices in the last six months.
        </p>
      )}
    </div>
  );
}
