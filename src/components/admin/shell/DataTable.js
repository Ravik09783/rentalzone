import { cn } from "@/lib/cn";

// A dense table with a sticky header, inside a card. Use `Th` / `Td` for
// cells; hide a column on small screens with className="hidden md:table-cell".
//
//   <DataTable>
//     <thead><tr><Th>Name</Th><Th align="right">Amount</Th></tr></thead>
//     <tbody>{rows.map(r => <tr key={r.id} className="…"><Td>…</Td></tr>)}</tbody>
//   </DataTable>
export default function DataTable({ className, maxHeight, children, ...props }) {
  return (
    <div
      className={cn("overflow-auto rounded-2xl border border-ink-100 bg-white shadow-card", className)}
      style={maxHeight ? { maxHeight } : undefined}
      {...props}
    >
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">{children}</table>
    </div>
  );
}

export function Th({ align = "left", className, children, ...props }) {
  return (
    <th
      scope="col"
      className={cn(
        "sticky top-0 z-10 whitespace-nowrap border-b border-ink-100 bg-ink-50/95 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-500 backdrop-blur",
        align === "right" && "text-right",
        align === "center" && "text-center",
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

export function Td({ align = "left", className, children, ...props }) {
  return (
    <td className={cn("border-b border-ink-100 px-4 py-3 align-middle text-ink-800", align === "right" && "text-right tabular-nums", align === "center" && "text-center", className)} {...props}>
      {children}
    </td>
  );
}

export const rowClasses = "transition-colors hover:bg-ink-50/70 last:[&>td]:border-b-0";
