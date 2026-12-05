import { cn } from "@/lib/cn";

export function Spinner({ className, size = "md" }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block animate-spin rounded-full border-2 border-current border-r-transparent",
        { sm: "size-4", md: "size-6", lg: "size-10 border-[3px]" }[size],
        className
      )}
    />
  );
}

export function Skeleton({ className }) {
  return <div className={cn("animate-pulse rounded-lg bg-ink-100", className)} aria-hidden="true" />;
}

export function EmptyState({ icon, title, description, action, className }) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 px-6 py-14 text-center", className)}>
      {icon && <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-ink-50 text-ink-400 [&_svg]:size-7">{icon}</div>}
      <h3 className="text-base font-semibold text-ink-900">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-ink-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Stat({ value, label, tone = "light", className }) {
  const dark = tone === "dark";
  return (
    <div className={cn("text-center", className)}>
      <div className={cn("font-display text-3xl font-bold tracking-tight sm:text-4xl", dark ? "text-white" : "text-ink-950")}>{value}</div>
      <div className={cn("mt-1 text-sm font-medium", dark ? "text-ink-300" : "text-ink-500")}>{label}</div>
    </div>
  );
}

export function Divider({ className }) {
  return <hr className={cn("border-ink-100", className)} />;
}
