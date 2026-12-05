"use client";

import { useId, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Icon } from "@/content/icons";
import { cn } from "@/lib/cn";
import { useField } from "../EditorContext";
import FieldShell from "../FieldShell";
import Popover from "../Popover";

// A visual icon picker: the chosen icon on a button, and a searchable grid of
// every available icon in a popover.
export function IconField({ field, path }) {
  const id = useId();
  const f = useField(path);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const options = field.options ?? [];
  const current = options.find((o) => o.value === f.value);
  const q = query.trim().toLowerCase();
  const shown = q ? options.filter((o) => o.label.toLowerCase().includes(q) || o.value.includes(q)) : options;

  const choose = (value) => {
    f.update(value);
    setOpen(false);
    setQuery("");
  };

  return (
    <FieldShell label={field.label} htmlFor={id} help={field.help} field={f} className="max-w-sm">
      <Popover
        open={open}
        onClose={() => setOpen(false)}
        label={`Choose ${field.label.toLowerCase()}`}
        width="w-[19rem] sm:w-80"
        trigger={
          <button
            id={id}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="flex h-9 w-full items-center gap-2.5 rounded-xl border border-ink-200 bg-white pl-1.5 pr-3 text-left text-sm text-ink-900 shadow-sm transition hover:border-ink-300 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10"
          >
            <span className="flex size-6 items-center justify-center rounded-md bg-ink-950 text-white">
              {current ? <Icon name={current.value} className="size-3.5" /> : <span className="text-xs">?</span>}
            </span>
            <span className="flex-1 truncate">{current?.label ?? (f.value ? `Unknown icon “${f.value}”` : "Choose an icon")}</span>
            <ChevronDown className="size-4 text-ink-400" />
          </button>
        }
      >
        <div className="relative mb-2">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            data-autofocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search icons…"
            aria-label="Search icons"
            className="h-9 w-full rounded-lg border border-ink-200 bg-ink-50 pl-8 pr-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div role="listbox" aria-label="Icons" className="grid max-h-64 grid-cols-6 gap-1 overflow-y-auto p-0.5">
          {shown.map((o) => {
            const selected = o.value === f.value;
            return (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={selected}
                title={o.label}
                onClick={() => choose(o.value)}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-lg border text-ink-700 transition",
                  selected
                    ? "border-brand-600 bg-brand-50 text-brand-700 ring-2 ring-brand-600/20"
                    : "border-transparent hover:border-ink-200 hover:bg-ink-50"
                )}
              >
                <Icon name={o.value} className="size-5" />
                <span className="sr-only">{o.label}</span>
              </button>
            );
          })}
          {shown.length === 0 && <p className="col-span-6 py-6 text-center text-xs text-ink-500">No icon matches “{query}”.</p>}
        </div>
        <p className="mt-2 border-t border-ink-100 px-1 pt-2 text-xs text-ink-500">
          {shown.length} of {options.length} icons
        </p>
      </Popover>
    </FieldShell>
  );
}
