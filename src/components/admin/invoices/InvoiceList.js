"use client";

import { ChevronLeft, ChevronRight, FileText, MapPin, Phone } from "lucide-react";
import { Badge, Button, EmptyState, Skeleton } from "@/components/ui";
import { cn } from "@/lib/cn";
import RowActions from "./RowActions";
import { STATUS, formatDate, formatINR, hasPaymentColumns, safeItems, toNumber } from "./utils";

export function StatusBadge({ invoice, size = "sm" }) {
  if (!hasPaymentColumns(invoice)) return <span className="text-xs text-ink-400">—</span>;
  const meta = STATUS[invoice.payment_status] ?? { label: invoice.payment_status || "Unknown", tone: "neutral" };
  return (
    <Badge tone={meta.tone} size={size} dot>
      {meta.label}
    </Badge>
  );
}

const COLUMNS = ["#", "Customer", "Venue", "Event date", "Amount", "Status", "Actions"];

function RowSkeleton() {
  return (
    <tr>
      <td className="px-4 py-3.5">
        <Skeleton className="h-4 w-10" />
      </td>
      <td className="px-4 py-3.5">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="mt-1.5 h-3 w-24" />
      </td>
      <td className="px-4 py-3.5">
        <Skeleton className="h-4 w-28" />
      </td>
      <td className="px-4 py-3.5">
        <Skeleton className="h-4 w-20" />
      </td>
      <td className="px-4 py-3.5">
        <Skeleton className="ml-auto h-4 w-16" />
      </td>
      <td className="px-4 py-3.5">
        <Skeleton className="h-5 w-16 rounded-full" />
      </td>
      <td className="px-4 py-3.5">
        <Skeleton className="ml-auto h-7 w-32" />
      </td>
    </tr>
  );
}

function Empty({ filtered, onReset }) {
  return (
    <EmptyState
      icon={<FileText />}
      title={filtered ? "No invoices match" : "No invoices yet"}
      description={filtered ? "Try a different search or widen the date range." : "Invoices you create in Billing will show up here."}
      action={
        filtered ? (
          <Button variant="outline" size="sm" shape="rounded" onClick={onReset}>
            Clear filters
          </Button>
        ) : (
          <Button href="/admin/billing" size="sm" shape="rounded">
            New invoice
          </Button>
        )
      }
      className="border-0"
    />
  );
}

function PaidLine({ invoice }) {
  if (!hasPaymentColumns(invoice)) return null;
  if (invoice.payment_status === "partial") {
    return <span className="block text-xs text-ink-500">{formatINR(invoice.amount_paid)} paid</span>;
  }
  return null;
}

export function InvoiceTable({ rows, loading, filtered, onOpen, onMarkPaid, onReset, pageSize }) {
  const showEmpty = !loading && rows.length === 0;
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
      <div className="max-h-[70vh] overflow-auto">
        <table className="w-full min-w-[860px] border-separate border-spacing-0 text-left text-sm">
          <thead className="sticky top-0 z-10 bg-ink-50/95 backdrop-blur">
            <tr>
              {COLUMNS.map((c) => (
                <th
                  key={c}
                  scope="col"
                  className={cn(
                    "border-b border-ink-100 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ink-500",
                    (c === "Amount" || c === "Actions") && "text-right"
                  )}
                >
                  {c === "Actions" ? <span className="sr-only">Actions</span> : c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: Math.min(pageSize, 8) }, (_, i) => <RowSkeleton key={i} />)
              : rows.map((inv) => {
                  const items = safeItems(inv);
                  return (
                    <tr
                      key={inv.id}
                      tabIndex={0}
                      onClick={() => onOpen(inv)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onOpen(inv);
                        }
                      }}
                      className="group cursor-pointer outline-none transition-colors hover:bg-ink-50/70 focus-visible:bg-brand-50/60 [&>td]:border-b [&>td]:border-ink-100"
                    >
                      <td className="whitespace-nowrap px-4 py-3 align-top font-semibold tabular-nums text-ink-950">
                        #{inv.id}
                        <span className="mt-0.5 block text-xs font-normal text-ink-500">{formatDate(inv.invoice_date)}</span>
                      </td>
                      <td className="max-w-[260px] px-4 py-3 align-top">
                        <p className="truncate font-medium text-ink-900">{inv.customer_name || <span className="text-ink-400">Unnamed customer</span>}</p>
                        <p className="mt-0.5 truncate text-xs text-ink-500">
                          {inv.customer_phone || "No phone"}
                          {inv.customer_address ? ` · ${inv.customer_address}` : ""}
                        </p>
                      </td>
                      <td className="max-w-[200px] px-4 py-3 align-top">
                        <p className="truncate text-ink-800">{inv.event_venue || <span className="text-ink-400">—</span>}</p>
                        <p className="mt-0.5 text-xs text-ink-500">
                          {items.length} item{items.length === 1 ? "" : "s"}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 align-top text-ink-800">{formatDate(inv.event_date)}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right align-top font-semibold tabular-nums text-ink-950">
                        {formatINR(inv.amount)}
                        <PaidLine invoice={inv} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 align-top">
                        <StatusBadge invoice={inv} />
                      </td>
                      <td className="whitespace-nowrap px-2 py-2 text-right align-top">
                        <RowActions invoice={inv} onMarkPaid={onMarkPaid} className="justify-end" />
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
        {showEmpty && <Empty filtered={filtered} onReset={onReset} />}
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-card">
      <div className="flex justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="mt-2 h-3 w-40" />
      <Skeleton className="mt-3 h-3 w-24" />
      <Skeleton className="mt-4 h-8 w-full" />
    </div>
  );
}

export function InvoiceCards({ rows, loading, filtered, onOpen, onMarkPaid, onReset }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-ink-100 bg-white shadow-card">
        <Empty filtered={filtered} onReset={onReset} />
      </div>
    );
  }
  return (
    <ul className="space-y-3">
      {rows.map((inv) => (
        <li key={inv.id}>
          <article className="rounded-2xl border border-ink-100 bg-white shadow-card">
            <div
              role="button"
              tabIndex={0}
              aria-label={`Open invoice #${inv.id}`}
              onClick={() => onOpen(inv)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpen(inv);
                }
              }}
              className="block w-full cursor-pointer rounded-t-2xl p-4 text-left outline-none focus-visible:bg-brand-50/60"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink-950">{inv.customer_name || "Unnamed customer"}</p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    #{inv.id} · {formatDate(inv.invoice_date)}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-semibold tabular-nums text-ink-950">{formatINR(inv.amount)}</p>
                  {inv.payment_status === "partial" && <p className="text-xs text-ink-500">{formatINR(toNumber(inv.amount_paid))} paid</p>}
                </div>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-ink-600">
                <div className="flex items-center gap-1.5 truncate">
                  <Phone className="size-3.5 shrink-0 text-ink-400" aria-hidden="true" />
                  <dt className="sr-only">Phone</dt>
                  <dd className="truncate">{inv.customer_phone || "—"}</dd>
                </div>
                <div className="flex items-center gap-1.5 truncate">
                  <dt className="sr-only">Event date</dt>
                  <dd className="truncate">Event {formatDate(inv.event_date)}</dd>
                </div>
                <div className="col-span-2 flex items-center gap-1.5 truncate">
                  <MapPin className="size-3.5 shrink-0 text-ink-400" aria-hidden="true" />
                  <dt className="sr-only">Venue</dt>
                  <dd className="truncate">{inv.event_venue || "No venue"}</dd>
                </div>
              </dl>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-ink-100 px-2 py-1.5">
              <div className="pl-2">
                <StatusBadge invoice={inv} />
              </div>
              <RowActions invoice={inv} onMarkPaid={onMarkPaid} />
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function Pagination({ page, pageSize, total, onPage }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (total === 0) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  const numbers = [];
  const lo = Math.max(1, Math.min(page - 2, pages - 4));
  for (let n = lo; n <= Math.min(pages, lo + 4); n += 1) numbers.push(n);

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <p className="text-ink-500">
        Showing <span className="font-medium text-ink-800">{start.toLocaleString("en-IN")}</span>–
        <span className="font-medium text-ink-800">{end.toLocaleString("en-IN")}</span> of{" "}
        <span className="font-medium text-ink-800">{total.toLocaleString("en-IN")}</span>
      </p>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="xs" shape="rounded" iconOnly icon={<ChevronLeft />} disabled={page <= 1} onClick={() => onPage(page - 1)}>
          Previous page
        </Button>
        {numbers[0] > 1 && (
          <>
            <PageButton n={1} page={page} onPage={onPage} />
            {numbers[0] > 2 && <span className="px-1 text-ink-400">…</span>}
          </>
        )}
        {numbers.map((n) => (
          <PageButton key={n} n={n} page={page} onPage={onPage} />
        ))}
        {numbers[numbers.length - 1] < pages && (
          <>
            {numbers[numbers.length - 1] < pages - 1 && <span className="px-1 text-ink-400">…</span>}
            <PageButton n={pages} page={page} onPage={onPage} />
          </>
        )}
        <Button variant="outline" size="xs" shape="rounded" iconOnly icon={<ChevronRight />} disabled={page >= pages} onClick={() => onPage(page + 1)}>
          Next page
        </Button>
      </div>
    </nav>
  );
}

function PageButton({ n, page, onPage }) {
  const active = n === page;
  return (
    <button
      type="button"
      onClick={() => onPage(n)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "h-8 min-w-8 rounded-xl px-2 text-xs font-semibold tabular-nums transition",
        active ? "bg-ink-950 text-white" : "text-ink-700 hover:bg-ink-100"
      )}
    >
      {n}
    </button>
  );
}
