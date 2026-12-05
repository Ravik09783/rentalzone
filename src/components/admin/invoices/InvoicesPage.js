"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { AlertTriangle, BarChart3, Download, List, Plus } from "lucide-react";
import { Button, Skeleton } from "@/components/ui";
import { cn } from "@/lib/cn";
import Analytics from "./Analytics";
import FilterBar from "./FilterBar";
import InvoiceDrawer from "./InvoiceDrawer";
import { InvoiceCards, InvoiceTable, Pagination } from "./InvoiceList";
import KpiStrip from "./KpiStrip";
import { PaymentPopover } from "./RowActions";
import { fetchAllFiltered, useAnalyticsRows, useInvoiceList, useKpis, usePaymentColumns } from "./data";
import useInvoiceFilters from "./useInvoiceFilters";
import { downloadTextFile, invoicesToCsv, toISODate } from "./utils";

function PageHeader({ tab, onTab, onExport, exporting, count }) {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Billing</p>
        <h1 className="mt-1 text-2xl sm:text-3xl">Invoices</h1>
        <p className="mt-1 text-sm text-ink-500">
          {count == null ? "Every invoice you have raised, with payments and trends." : `${count.toLocaleString("en-IN")} invoice${count === 1 ? "" : "s"} on record.`}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div role="tablist" aria-label="View" className="inline-flex rounded-xl border border-ink-200 bg-white p-1 text-sm shadow-sm">
          {[
            { key: "list", label: "List", icon: List },
            { key: "analytics", label: "Analytics", icon: BarChart3 },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => onTab(key)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition",
                tab === key ? "bg-ink-950 text-white" : "text-ink-600 hover:bg-ink-50 hover:text-ink-950"
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" shape="rounded" icon={<Download />} loading={exporting} onClick={onExport}>
          Export CSV
        </Button>
        <Button href="/admin/billing" size="sm" shape="rounded" icon={<Plus />}>
          New invoice
        </Button>
      </div>
    </header>
  );
}

function ErrorBanner({ error, onRetry }) {
  return (
    <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800 sm:flex-row sm:items-center">
      <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
      <div className="flex-1">
        <p className="font-semibold">Invoices could not load</p>
        <p className="text-red-700">{error?.message || "Unknown error"}</p>
      </div>
      <Button variant="outline" size="xs" shape="rounded" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

function Invoices() {
  const hasStatus = usePaymentColumns();
  const { filters, update, reset, activeCount } = useInvoiceFilters();
  const [version, setVersion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [popover, setPopover] = useState(null);
  const [exporting, setExporting] = useState(false);

  const list = useInvoiceList(filters, hasStatus, version);
  const kpis = useKpis(hasStatus, version);
  const analytics = useAnalyticsRows(filters.tab === "analytics", version);

  const rows = list.data?.rows ?? [];
  const count = list.data?.count ?? 0;
  const pageOutOfRange = list.error?.code === "PGRST103" && filters.page > 1;

  useEffect(() => {
    if (pageOutOfRange) update({ page: 1 });
  }, [pageOutOfRange, update]);

  useEffect(() => {
    if (list.error && !pageOutOfRange) toast.error(`Could not load invoices: ${list.error.message}`);
  }, [list.error, pageOutOfRange]);
  useEffect(() => {
    if (kpis.error) toast.error(`Could not load the summary: ${kpis.error.message}`);
  }, [kpis.error]);

  // The drawer shows the live row when it is on the current page.
  const drawerInvoice = selected ? (rows.find((r) => r.id === selected.id) ?? selected) : null;

  const closePopover = useCallback(() => setPopover(null), []);
  const closeDrawer = useCallback(() => setSelected(null), []);

  const onMarkPaid = useCallback((invoice, rect) => setPopover({ invoice, rect }), []);

  const patchList = list.patch;
  const onSaved = useCallback(
    (row) => {
      patchList((data) => (data ? { ...data, rows: data.rows.map((r) => (r.id === row.id ? { ...r, ...row } : r)) } : data));
      setSelected((s) => (s && s.id === row.id ? { ...s, ...row } : s));
      setVersion((v) => v + 1);
    },
    [patchList]
  );

  const onExport = async () => {
    setExporting(true);
    try {
      const all = await fetchAllFiltered(filters, hasStatus);
      if (all.length === 0) {
        toast.info("Nothing to export for this filter.");
        return;
      }
      const csv = invoicesToCsv(all, { withStatus: Boolean(hasStatus) });
      const suffix = filters.from || filters.to ? `-${filters.from || "start"}-to-${filters.to || toISODate(new Date())}` : `-${toISODate(new Date())}`;
      downloadTextFile(`invoices${suffix}.csv`, csv);
      toast.success(`Exported ${all.length.toLocaleString("en-IN")} invoice${all.length === 1 ? "" : "s"}`);
    } catch (error) {
      toast.error(`Export failed: ${error?.message ?? "unknown error"}`);
    } finally {
      setExporting(false);
    }
  };

  const listLoading = list.loading || hasStatus === null;
  const total = activeCount === 0 && list.data ? count : undefined;

  return (
    <div className="space-y-5">
      <PageHeader tab={filters.tab} onTab={(tab) => update({ tab, page: filters.page })} onExport={onExport} exporting={exporting} count={total} />

      <KpiStrip data={kpis.data} loading={kpis.loading || hasStatus === null} hasStatus={Boolean(hasStatus)} />

      {filters.tab === "analytics" ? (
        <Analytics rows={analytics.data} loading={analytics.loading} error={analytics.error} />
      ) : (
        <>
          <FilterBar filters={filters} update={update} reset={reset} activeCount={activeCount} hasStatus={Boolean(hasStatus)} count={count} loading={listLoading} />

          {list.error && !pageOutOfRange ? (
            <ErrorBanner error={list.error} onRetry={() => setVersion((v) => v + 1)} />
          ) : (
            <>
              <div className="hidden md:block">
                <InvoiceTable
                  rows={rows}
                  loading={listLoading}
                  filtered={activeCount > 0}
                  onOpen={setSelected}
                  onMarkPaid={onMarkPaid}
                  onReset={reset}
                  pageSize={filters.size}
                />
              </div>
              <div className="md:hidden">
                <InvoiceCards rows={rows} loading={listLoading} filtered={activeCount > 0} onOpen={setSelected} onMarkPaid={onMarkPaid} onReset={reset} />
              </div>
              {!listLoading && <Pagination page={filters.page} pageSize={filters.size} total={count} onPage={(page) => update({ page })} />}
            </>
          )}
        </>
      )}

      <InvoiceDrawer invoice={drawerInvoice} onClose={closeDrawer} onMarkPaid={onMarkPaid} />
      {popover && <PaymentPopover key={popover.invoice.id} invoice={popover.invoice} anchorRect={popover.rect} onClose={closePopover} onSaved={onSaved} />}
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <div>
        <Skeleton className="h-3 w-16" />
        <Skeleton className="mt-2 h-8 w-40" />
        <Skeleton className="mt-2 h-4 w-72" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-3 h-8 w-32" />
          </div>
        ))}
      </div>
      <Skeleton className="h-40 w-full rounded-2xl" />
    </div>
  );
}

// Reads the URL (useSearchParams), so it must sit inside a Suspense boundary.
export default function InvoicesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Invoices />
    </Suspense>
  );
}
