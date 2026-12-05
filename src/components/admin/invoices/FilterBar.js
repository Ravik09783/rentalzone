"use client";

import { useEffect, useId, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button, Input, Select } from "@/components/ui";
import { cn } from "@/lib/cn";
import { PAGE_SIZES, SORTS, STATUS, STATUS_KEYS, datePresets } from "./utils";

const DEBOUNCE_MS = 350;

function Chip({ active, onClick, children, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition",
        active
          ? "border-ink-950 bg-ink-950 text-white"
          : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-ink-50",
        className
      )}
    >
      {children}
    </button>
  );
}

function SearchBox({ value, onCommit }) {
  // Typing is local and debounced; the URL (and the query) follows a moment later.
  const [draft, setDraft] = useState(value);
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    // The URL changed from outside (back button, reset): adopt it.
    setSeen(value);
    setDraft(value);
  }
  useEffect(() => {
    if (draft === value) return undefined;
    const t = setTimeout(() => onCommit(draft), DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [draft, value, onCommit]);

  return (
    <div className="relative flex-1 min-w-0">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
      <Input
        type="search"
        size="sm"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onCommit(draft);
          if (e.key === "Escape") {
            setDraft("");
            onCommit("");
          }
        }}
        placeholder="Search name, phone, venue, address or invoice #"
        aria-label="Search invoices"
        className="pl-10 pr-9 [&::-webkit-search-cancel-button]:hidden"
      />
      {draft && (
        <button
          type="button"
          onClick={() => {
            setDraft("");
            onCommit("");
          }}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-400 hover:bg-ink-100 hover:text-ink-700"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

export default function FilterBar({ filters, update, reset, activeCount, hasStatus, count, loading }) {
  const [open, setOpen] = useState(false);
  const ids = { from: useId(), to: useId(), sort: useId(), size: useId() };
  const presets = datePresets();
  const activePreset = presets.find((p) => p.from === filters.from && p.to === filters.to)?.key;

  return (
    <section aria-label="Filters" className="rounded-2xl border border-ink-100 bg-white p-3 shadow-card sm:p-4">
      <div className="flex items-center gap-2">
        <SearchBox value={filters.q} onCommit={(q) => update({ q })} />
        <span className="md:hidden">
          <Button
            variant={open || activeCount ? "dark" : "outline"}
            size="sm"
            shape="rounded"
            icon={<SlidersHorizontal />}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="invoice-filters"
          >
            Filters{activeCount ? ` (${activeCount})` : ""}
          </Button>
        </span>
      </div>

      <div id="invoice-filters" className={cn("mt-3 space-y-3", !open && "hidden md:block")}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <div className="flex items-end gap-2">
            <div>
              <label htmlFor={ids.from} className="mb-1 block text-xs font-medium text-ink-500">
                Invoice date from
              </label>
              <Input
                id={ids.from}
                type="date"
                size="sm"
                value={filters.from}
                max={filters.to || undefined}
                onChange={(e) => update({ from: e.target.value })}
                className="w-[9.5rem]"
              />
            </div>
            <div>
              <label htmlFor={ids.to} className="mb-1 block text-xs font-medium text-ink-500">
                To
              </label>
              <Input
                id={ids.to}
                type="date"
                size="sm"
                value={filters.to}
                min={filters.from || undefined}
                onChange={(e) => update({ to: e.target.value })}
                className="w-[9.5rem]"
              />
            </div>
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 lg:pb-0">
            {presets.map((p) => (
              <Chip
                key={p.key}
                active={activePreset === p.key}
                onClick={() => (activePreset === p.key ? update({ from: "", to: "" }) : update({ from: p.from, to: p.to }))}
              >
                {p.label}
              </Chip>
            ))}
          </div>
          <div className="flex items-end gap-2 lg:ml-auto">
            <div>
              <label htmlFor={ids.sort} className="mb-1 block text-xs font-medium text-ink-500">
                Sort
              </label>
              <Select id={ids.sort} size="sm" value={filters.sort} onChange={(e) => update({ sort: e.target.value })} className="w-44">
                {Object.entries(SORTS).map(([key, s]) => (
                  <option key={key} value={key}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor={ids.size} className="mb-1 block text-xs font-medium text-ink-500">
                Per page
              </label>
              <Select id={ids.size} size="sm" value={filters.size} onChange={(e) => update({ size: Number(e.target.value) })} className="w-20">
                {PAGE_SIZES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">
          {hasStatus && (
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto" role="group" aria-label="Payment status">
              <Chip active={!filters.status} onClick={() => update({ status: "" })}>
                All
              </Chip>
              {STATUS_KEYS.map((key) => (
                <Chip key={key} active={filters.status === key} onClick={() => update({ status: filters.status === key ? "" : key })}>
                  <span
                    className={cn("size-1.5 rounded-full", {
                      "bg-amber-500": key === "pending",
                      "bg-sky-500": key === "partial",
                      "bg-emerald-500": key === "paid",
                      "bg-ink-400": key === "cancelled",
                    })}
                    aria-hidden="true"
                  />
                  {STATUS[key].label}
                </Chip>
              ))}
            </div>
          )}
          <p className="ml-auto text-xs text-ink-500" aria-live="polite">
            {loading ? "Loading…" : `${count.toLocaleString("en-IN")} invoice${count === 1 ? "" : "s"}${activeCount ? " match" : ""}`}
          </p>
          {activeCount > 0 && (
            <Button variant="ghost" size="xs" shape="rounded" icon={<X />} onClick={reset}>
              Clear filters
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
