"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Inbox, X, ChevronRight } from "lucide-react";
import { Badge, EmptyState, Input, buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";
import { ENQUIRY_STATUSES, formatPhone } from "@/lib/enquiries";
import DataTable, { Th, Td, rowClasses } from "@/components/admin/shell/DataTable";
import { formatDateOnly, timeAgo } from "@/components/admin/shell/format";
import { SourceBadge, StatusBadge, summariseItems, normaliseItems } from "./enquiry-utils";
import EnquiryDrawer from "./EnquiryDrawer";

const TABS = [{ key: "all", label: "All" }, ...Object.entries(ENQUIRY_STATUSES).map(([key, meta]) => ({ key, label: meta.label }))];

const tabHref = (key, query) => {
  const params = new URLSearchParams();
  if (key !== "all") params.set("status", key);
  if (query) params.set("q", query);
  const s = params.toString();
  return `/admin/enquiries${s ? `?${s}` : ""}`;
};

export default function EnquiriesView({ enquiries, status, query, counts, selectedId, truncated }) {
  const [openId, setOpenId] = useState(selectedId);
  const selected = enquiries.find((e) => e.id === openId) ?? null;

  return (
    <>
      {/* Tabs + search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Status" className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <ul className="flex gap-1 rounded-xl bg-white p-1 shadow-card ring-1 ring-ink-100 w-max">
            {TABS.map((tab) => {
              const active = tab.key === status;
              const count = counts[tab.key] ?? 0;
              return (
                <li key={tab.key}>
                  <Link
                    href={tabHref(tab.key, query)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-8 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors",
                      active ? "bg-ink-950 text-white" : "text-ink-600 hover:bg-ink-50 hover:text-ink-950"
                    )}
                  >
                    {tab.label}
                    <span className={cn("rounded-full px-1.5 text-[11px] font-semibold tabular-nums", active ? "bg-white/15 text-white" : "bg-ink-100 text-ink-600")}>{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <form method="get" action="/admin/enquiries" role="search" className="flex items-center gap-2">
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
            <Input name="q" size="sm" defaultValue={query} placeholder="Search name, phone, venue…" aria-label="Search enquiries" className="pl-9 pr-9" />
            {query && (
              <Link href={tabHref(status, "")} className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-400 hover:bg-ink-100 hover:text-ink-700" aria-label="Clear search">
                <X className="size-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
          <button type="submit" className={buttonClasses({ variant: "outline", size: "sm", shape: "rounded" })}>
            Search
          </button>
        </form>
      </div>

      {/* Result line */}
      <p className="mt-3 text-xs text-ink-500">
        {enquiries.length === 0
          ? "No enquiries"
          : `${enquiries.length}${truncated ? "+" : ""} enquir${enquiries.length === 1 ? "y" : "ies"}${query ? ` matching “${query}”` : ""}${status !== "all" ? ` · ${ENQUIRY_STATUSES[status].label}` : ""}`}
        {truncated && " · showing the latest 200, refine your search to see more"}
      </p>

      {enquiries.length === 0 ? (
        <EmptyState
          icon={<Inbox />}
          title={query ? "Nothing matches" : status === "all" ? "No enquiries yet" : `No ${ENQUIRY_STATUSES[status].label.toLowerCase()} enquiries`}
          description={query ? "Try a shorter search, or clear it." : "Messages and quote requests from the website will appear here."}
          action={
            (query || status !== "all") && (
              <Link href="/admin/enquiries" className={buttonClasses({ variant: "outline", size: "sm", shape: "rounded" })}>
                Show all enquiries
              </Link>
            )
          }
          className="mt-4 bg-white"
        />
      ) : (
        <>
          {/* Desktop table */}
          <DataTable className="mt-4 hidden md:block">
            <thead>
              <tr>
                <Th>Customer</Th>
                <Th>Event</Th>
                <Th>Items / message</Th>
                <Th>Source</Th>
                <Th>Status</Th>
                <Th align="right">Received</Th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((e) => {
                const items = normaliseItems(e.items);
                return (
                  <tr
                    key={e.id}
                    tabIndex={0}
                    onClick={() => setOpenId(e.id)}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        setOpenId(e.id);
                      }
                    }}
                    aria-label={`Open enquiry from ${e.name || "unnamed"}`}
                    className={cn(rowClasses, "cursor-pointer focus-visible:bg-brand-50/60 focus-visible:outline-none", e.status === "new" && "bg-brand-50/30")}
                  >
                    <Td>
                      <span className="block font-medium text-ink-950">{e.name || "Unnamed"}</span>
                      <span className="block whitespace-nowrap text-xs tabular-nums text-ink-500">{formatPhone(e.phone)}</span>
                    </Td>
                    <Td>
                      <span className="block">{e.event_type || "—"}</span>
                      <span className="block text-xs text-ink-500">
                        {e.event_date ? formatDateOnly(e.event_date) : ""}
                        {e.event_date && e.venue ? " · " : ""}
                        {e.venue}
                      </span>
                    </Td>
                    <Td className="max-w-[22rem]">
                      {items.length > 0 && (
                        <span className="block truncate font-medium text-ink-800">
                          {items.length} item{items.length === 1 ? "" : "s"}: {summariseItems(items)}
                        </span>
                      )}
                      <span className="block truncate text-xs text-ink-500">{e.message || (items.length ? "" : "No message")}</span>
                    </Td>
                    <Td>
                      <SourceBadge source={e.source} />
                    </Td>
                    <Td>
                      <StatusBadge status={e.status} />
                    </Td>
                    <Td align="right" className="whitespace-nowrap text-xs text-ink-500">
                      <time dateTime={e.created_at} title={new Date(e.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}>
                        {timeAgo(e.created_at)}
                      </time>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </DataTable>

          {/* Mobile cards */}
          <ul className="mt-4 space-y-2 md:hidden">
            {enquiries.map((e) => {
              const items = summariseItems(e.items);
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(e.id)}
                    className={cn("flex w-full items-start gap-3 rounded-2xl border border-ink-100 bg-white p-4 text-left shadow-card", e.status === "new" && "border-brand-100")}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate font-medium text-ink-950">{e.name || "Unnamed"}</span>
                        <span className="shrink-0 text-[11px] text-ink-400">{timeAgo(e.created_at)}</span>
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-500">
                        {formatPhone(e.phone)}
                        {e.event_type ? ` · ${e.event_type}` : ""}
                        {e.event_date ? ` · ${formatDateOnly(e.event_date)}` : ""}
                      </span>
                      {(items || e.message) && <span className="mt-1.5 line-clamp-2 block text-xs text-ink-600">{items ? `${items}${e.message ? " · " : ""}` : ""}{e.message}</span>}
                      <span className="mt-2 flex flex-wrap gap-1.5">
                        <StatusBadge status={e.status} />
                        <SourceBadge source={e.source} />
                      </span>
                    </span>
                    <ChevronRight className="mt-1 size-4 shrink-0 text-ink-300" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {selectedId && !selected && (
        <p className="mt-3 text-xs text-ink-500">
          <Badge tone="neutral">Note</Badge> Enquiry #{selectedId} isn&apos;t in this list (it may be under another status, or deleted).
        </p>
      )}

      <EnquiryDrawer enquiry={selected} onClose={() => setOpenId(null)} />
    </>
  );
}
