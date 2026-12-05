import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/cn";

// A dashboard figure. `delta` is a fraction (0.12 = +12%) compared with
// `deltaLabel` (e.g. "last month"); `hint` is a one-line note under the value.
export default function KpiCard({ icon, label, value, sub, delta, deltaLabel, hint, tone = "neutral", href, className }) {
  const Tag = href ? Link : "div";
  const trend = delta == null || !Number.isFinite(delta) ? null : delta > 0.005 ? "up" : delta < -0.005 ? "down" : "flat";
  return (
    <Card
      as={Tag}
      href={href}
      padding="none"
      className={cn("flex flex-col justify-between p-5", href && "transition hover:-translate-y-0.5 hover:shadow-card-hover", className)}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{label}</p>
        {icon && (
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-xl [&_svg]:size-[18px]",
              tone === "brand" && "bg-brand-50 text-brand-600",
              tone === "neutral" && "bg-ink-50 text-ink-600",
              tone === "success" && "bg-emerald-50 text-emerald-600",
              tone === "warning" && "bg-amber-50 text-amber-600",
              tone === "info" && "bg-sky-50 text-sky-600"
            )}
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-[1.75rem]">{value}</p>
        {sub && <p className="mt-0.5 text-sm text-ink-500">{sub}</p>}
      </div>
      {(trend || hint) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold",
                trend === "up" && "bg-emerald-50 text-emerald-700",
                trend === "down" && "bg-red-50 text-red-700",
                trend === "flat" && "bg-ink-100 text-ink-600"
              )}
            >
              {trend === "up" ? <ArrowUpRight className="size-3.5" aria-hidden="true" /> : trend === "down" ? <ArrowDownRight className="size-3.5" aria-hidden="true" /> : <Minus className="size-3.5" aria-hidden="true" />}
              {trend === "flat" ? "0%" : `${Math.abs(Math.round(delta * 100))}%`}
            </span>
          )}
          {trend && deltaLabel && <span className="text-ink-500">vs {deltaLabel}</span>}
          {hint && (
            <span className="min-w-0 truncate text-ink-500" title={typeof hint === "string" ? hint : undefined}>
              {hint}
            </span>
          )}
        </div>
      )}
    </Card>
  );
}
