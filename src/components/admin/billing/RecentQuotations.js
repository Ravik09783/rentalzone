"use client";

import { useEffect, useState } from "react";
import { Copy, Download, FolderOpen, Search } from "lucide-react";
import { Badge, Button, Input, Spinner } from "@/components/ui";
import { QUOTATION_STATUSES, fetchRecentQuotations, isMissingTableError, round2 } from "@/lib/invoice";

const money = (n) => "₹" + round2(n).toLocaleString("en-IN");
const fmtDate = (iso) => (iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "");

// The latest 20 saved quotations with a search box; each row can be opened
// for editing, downloaded as a PDF or duplicated. `refreshKey` changes after
// a save so the list reloads.
export default function RecentQuotations({ refreshKey, disabled, currentId, onOpen, onDownload, onDuplicate, onMissingTable }) {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState(null); // null = not loaded yet
  const [doneKey, setDoneKey] = useState(null); // the request whose result is shown
  const [error, setError] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setQuery(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);

  const requestKey = `${query}|${refreshKey}`;
  const loading = !disabled && doneKey !== requestKey;

  useEffect(() => {
    if (disabled) return undefined;
    let cancelled = false;
    fetchRecentQuotations({ search: query })
      .then((data) => {
        if (cancelled) return;
        setRows(data);
        setError(null);
      })
      .catch((e) => {
        if (cancelled) return;
        if (isMissingTableError(e)) onMissingTable?.();
        else setError(e.message || "Could not load quotations.");
      })
      .finally(() => !cancelled && setDoneKey(`${query}|${refreshKey}`));
    return () => {
      cancelled = true;
    };
  }, [query, refreshKey, disabled, onMissingTable]);

  if (disabled) return null;

  return (
    <div>
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
        <Input size="sm" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by number, name or phone" className="pl-9" aria-label="Search quotations" />
        {loading && <Spinner size="sm" className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400" />}
      </div>

      {error && (
        <p className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      {rows && rows.length === 0 && !error && <p className="py-4 text-center text-sm text-ink-500">{query ? "No quotations match." : "No saved quotations yet."}</p>}

      {rows && rows.length > 0 && (
        <ul className="divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-100">
          {rows.map((row) => {
            const status = QUOTATION_STATUSES[row.status] || QUOTATION_STATUSES.draft;
            const current = row.id === currentId;
            return (
              <li key={row.id} className={current ? "bg-brand-50/60" : "bg-white"}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2 text-sm">
                  <button type="button" onClick={() => onOpen(row)} className="min-w-0 flex-1 text-left" title="Open for editing">
                    <span className="font-semibold tabular-nums text-ink-900">#{row.id}</span>
                    <span className="ml-2 font-medium text-ink-800">{row.customer_name || <span className="italic text-ink-400">No name</span>}</span>
                    <span className="block text-xs text-ink-500 sm:inline sm:ml-2">
                      {fmtDate(row.quotation_date)}
                      {row.customer_phone && ` · ${row.customer_phone}`}
                    </span>
                  </button>
                  <span className="font-semibold tabular-nums text-ink-900">{money(row.amount)}</span>
                  <Badge tone={status.tone} size="sm">
                    {row.status === "converted" && row.invoice_id ? `Invoice #${row.invoice_id}` : status.label}
                  </Badge>
                  <span className="flex items-center">
                    <Button variant="ghost" size="xs" shape="rounded" iconOnly icon={<FolderOpen />} onClick={() => onOpen(row)} aria-label={`Open quotation ${row.id}`}>
                      Open
                    </Button>
                    <Button variant="ghost" size="xs" shape="rounded" iconOnly icon={<Download />} onClick={() => onDownload(row)} aria-label={`Download PDF of quotation ${row.id}`}>
                      PDF
                    </Button>
                    <Button variant="ghost" size="xs" shape="rounded" iconOnly icon={<Copy />} onClick={() => onDuplicate(row)} aria-label={`Duplicate quotation ${row.id}`}>
                      Duplicate
                    </Button>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
