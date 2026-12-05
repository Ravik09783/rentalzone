import { cn } from "@/lib/cn";

// The content column of an admin screen: gutter, max width and vertical rhythm.
//   <AdminPage>
//     <PageHeader title="Dashboard" description="…" actions={<Button …/>} />
//     …
//   </AdminPage>
export default function AdminPage({ width = "default", className, children, ...props }) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 py-6 text-sm sm:px-6 lg:px-8 lg:py-8",
        width === "default" && "max-w-7xl",
        width === "narrow" && "max-w-3xl",
        width === "full" && "max-w-none",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description, actions, className, children }) {
  return (
    <header className={cn("mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="min-w-0">
        {eyebrow && <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>}
        <h1 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-[1.75rem]">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-ink-500">{description}</p>}
        {children}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function SectionTitle({ title, action, className }) {
  return (
    <div className={cn("mb-3 flex items-center justify-between gap-3", className)}>
      <h2 className="text-base font-semibold text-ink-950">{title}</h2>
      {action}
    </div>
  );
}
