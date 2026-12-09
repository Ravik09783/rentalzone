"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUp, Copy, Plus, Trash2 } from "lucide-react";
import { Button, controlClasses } from "@/components/ui";
import { cn } from "@/lib/cn";
import { emptyItem, itemAmount, round2, toNumber } from "@/lib/invoice";
import Autocomplete from "./Autocomplete";

const fmt = (n) => (n === "" || Number.isNaN(toNumber(n)) ? "—" : "₹" + round2(toNumber(n)).toLocaleString("en-IN"));
// An empty rate on a described row is billed as ₹0, so show ₹0 rather than "—".
const rowAmount = (it) =>
  it.amount === "" && String(it.description ?? "").trim() && String(it.rate ?? "").trim() === ""
    ? itemAmount({ ...it, rate: 0 })
    : it.amount;
const fmtDate = (ms) => (ms ? new Date(ms).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "");

export function ItemSuggestion(e) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="truncate font-medium">{e.description}</div>
        <div className="truncate text-xs text-ink-500">
          {e.count}× · last {fmtDate(e.lastAt)}
          {e.typicalDays !== "" && ` · usually ${e.typicalDays} day${Number(e.typicalDays) === 1 ? "" : "s"}`}
        </div>
      </div>
      {e.lastRate !== "" && <div className="shrink-0 text-sm font-semibold text-ink-900">{fmt(e.lastRate)}</div>}
    </div>
  );
}

const NUMERIC = (field) => ({
  type: "number",
  inputMode: "decimal",
  min: field === "rate" ? "0" : "1",
  step: field === "rate" ? "any" : "1",
});

// Table columns (from the @2xl container width up): #, description, qty, days, rate, amount, actions.
const TABLE_COLS = "@2xl:grid-cols-[2rem_minmax(0,1fr)_4.5rem_4.5rem_6rem_6.5rem_8.5rem]";

// The line items. One markup, two layouts driven by the container's width:
// a real table row when there is room, otherwise a two-line card (description
// on the first line; qty / days / rate / amount / actions on the second).
// Enter in the rate cell moves to the next row (adding one after the last);
// Tab flows across the cells naturally.
export default function ItemsTable({ items, onChange, searchItems, onHideItem, error, idPrefix = "inv" }) {
  const rootRef = useRef(null);

  const focusCell = (row, field) => {
    requestAnimationFrame(() => {
      rootRef.current?.querySelector(`[data-cell="${field}-${row}"]`)?.focus();
    });
  };

  const update = (i, patch) =>
    onChange(
      items.map((it, idx) => {
        if (idx !== i) return it;
        const next = { ...it, ...patch };
        return { ...next, amount: itemAmount(next) };
      })
    );
  const add = (focus = true) => {
    onChange([...items, emptyItem()]);
    if (focus) focusCell(items.length, "description");
  };
  const remove = (i) => {
    const next = items.filter((_, idx) => idx !== i);
    onChange(next.length ? next : [emptyItem()]);
  };
  const duplicate = (i) => {
    const next = [...items];
    next.splice(i + 1, 0, { ...items[i] });
    onChange(next);
  };
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  const pickSuggestion = (i, s) => {
    const it = items[i];
    update(i, {
      description: s.description,
      rate: s.lastRate !== "" ? String(s.lastRate) : it.rate,
      days: it.days || (s.typicalDays !== "" ? String(s.typicalDays) : "1"),
      qty: it.qty || "1",
    });
    focusCell(i, "qty");
  };

  const onRateKey = (i) => (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (i === items.length - 1) add();
    else focusCell(i + 1, "description");
  };

  const numInput = "h-9 px-2 text-right text-sm tabular-nums";
  const miniLabel = "mb-1 block text-[11px] font-semibold uppercase tracking-wide text-ink-500 @2xl:hidden";

  return (
    <div ref={rootRef} className="@container">
      <div className={cn("hidden gap-1.5 px-1 pb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-500 @2xl:grid", TABLE_COLS)}>
        <span>#</span>
        <span>Description</span>
        <span className="text-right">Qty</span>
        <span className="text-right">Days</span>
        <span className="text-right">Rate (₹)</span>
        <span className="text-right">Amount</span>
        <span className="sr-only">Actions</span>
      </div>

      <ol className="space-y-3 @2xl:space-y-1">
        {items.map((it, i) => (
          <li
            key={i}
            className={cn(
              "grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2 gap-y-2.5 rounded-xl border border-ink-100 bg-ink-50/60 p-3",
              "@2xl:items-center @2xl:gap-1.5 @2xl:rounded-none @2xl:border-0 @2xl:bg-transparent @2xl:p-1",
              TABLE_COLS
            )}
          >
            <div className="pt-2.5 text-sm font-semibold text-ink-500 @2xl:pt-0">{i + 1}</div>

            <Autocomplete
              size="sm"
              value={it.description}
              onChange={(v) => update(i, { description: v })}
              getSuggestions={searchItems}
              renderSuggestion={ItemSuggestion}
              onSelect={(s) => pickSuggestion(i, s)}
              onHide={onHideItem}
              hideLabel="Don't suggest this item"
              placeholder="Description, e.g. JBL sound system"
              data-cell={`description-${i}`}
              aria-label={`Item ${i + 1} description`}
              name={`${idPrefix}-item-${i}-description`}
            />

            {/* Second line in card mode; individual cells in table mode. */}
            <div className="col-span-2 flex flex-wrap items-end gap-2 @2xl:contents">
              {["qty", "days", "rate"].map((field) => (
                <div key={field} className={cn("w-[4.25rem] @2xl:w-auto", field === "rate" && "w-[5.5rem]")}>
                  <span className={miniLabel}>{field === "rate" ? "Rate ₹" : field}</span>
                  <input
                    {...NUMERIC(field)}
                    value={it[field]}
                    onChange={(e) => update(i, { [field]: e.target.value })}
                    onKeyDown={field === "rate" ? onRateKey(i) : undefined}
                    className={controlClasses(numInput)}
                    data-cell={`${field}-${i}`}
                    aria-label={`Item ${i + 1} ${field}`}
                    placeholder={field === "rate" ? "0" : "1"}
                  />
                </div>
              ))}

              <div className="ml-auto flex h-9 items-center justify-end text-sm font-semibold tabular-nums text-ink-900 @2xl:ml-0">{fmt(rowAmount(it))}</div>

              <div className="flex items-center justify-end">
                <Button variant="ghost" size="xs" shape="rounded" iconOnly icon={<ArrowUp />} onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
                  Move up
                </Button>
                <Button variant="ghost" size="xs" shape="rounded" iconOnly icon={<ArrowDown />} onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down">
                  Move down
                </Button>
                <Button variant="ghost" size="xs" shape="rounded" iconOnly icon={<Copy />} onClick={() => duplicate(i)} aria-label="Duplicate row">
                  Duplicate
                </Button>
                <Button variant="ghost" size="xs" shape="rounded" iconOnly icon={<Trash2 />} onClick={() => remove(i)} aria-label="Remove row" className="text-red-600 hover:bg-red-50 hover:text-red-700">
                  Remove
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <Button variant="outline" size="sm" shape="rounded" icon={<Plus />} onClick={() => add()}>
          Add item
        </Button>
        {error ? (
          <p className="text-xs font-medium text-red-600" role="alert">
            {error}
          </p>
        ) : (
          <p className="hidden text-xs text-ink-500 sm:block">Enter in the rate cell adds the next row.</p>
        )}
      </div>
    </div>
  );
}
