import { Database, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/cn";

// Shown in place of data when a migration hasn't been run yet.
//   <SetupNotice migration="003_enquiries_and_invoice_status.sql" detail={error.message} />
export default function SetupNotice({ title, migration, detail, children, compact = false, className }) {
  const file = migration?.startsWith("supabase/") ? migration : `supabase/migrations/${migration}`;
  return (
    <div
      role="status"
      className={cn(
        "flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 text-amber-900",
        compact ? "p-3 text-xs" : "p-4 text-sm",
        className
      )}
    >
      <span className={cn("flex shrink-0 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm", compact ? "size-7 [&_svg]:size-4" : "size-9 [&_svg]:size-5")} aria-hidden="true">
        <Database />
      </span>
      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-semibold">{title ?? "Finish setting up the database"}</p>
        {children ?? (
          <p>
            Run <Code>{file}</Code> in the Supabase SQL Editor, then reload this page.
          </p>
        )}
        {detail && <p className="text-xs text-amber-800/80">Supabase said: {detail}</p>}
      </div>
    </div>
  );
}

export function Code({ children }) {
  return <code className="break-all rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-[0.85em] text-amber-950 ring-1 ring-inset ring-amber-200">{children}</code>;
}

export function ErrorNotice({ title = "Something went wrong", children, className }) {
  return (
    <div role="alert" className={cn("flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900", className)}>
      <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-semibold">{title}</p>
        {children}
      </div>
    </div>
  );
}
