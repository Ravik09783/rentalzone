import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

// A − n + control for quantities and days. Touch targets are 40px.
export default function Stepper({ value, onChange, min = 1, max = 999, label, size = "md", className, tone = "light" }) {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));
  const sm = size === "sm";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center overflow-hidden rounded-full border",
        tone === "light" ? "border-ink-200 bg-white" : "border-white/20 bg-white/5",
        sm ? "h-9" : "h-11",
        className
      )}
    >
      <button
        type="button"
        onClick={dec}
        disabled={value <= min}
        aria-label={`Decrease ${label ?? "value"}`}
        className={cn("flex h-full items-center justify-center text-ink-700 transition hover:bg-ink-50 disabled:opacity-30", sm ? "w-9" : "w-10")}
      >
        <Minus className="size-4" />
      </button>
      <span className={cn("min-w-7 text-center font-display font-semibold tabular-nums text-ink-950", sm ? "text-sm" : "text-base")} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={inc}
        disabled={value >= max}
        aria-label={`Increase ${label ?? "value"}`}
        className={cn("flex h-full items-center justify-center text-ink-700 transition hover:bg-ink-50 disabled:opacity-30", sm ? "w-9" : "w-10")}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
