"use client";

import { useId, useState } from "react";
import { ChevronDown, ChevronsDownUp, ChevronsUpDown, Copy, GripVertical, Plus, Trash2 } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { Fields } from "@/components/admin/fields";
import { cn } from "@/lib/cn";
import { useField } from "../EditorContext";
import FieldShell from "../FieldShell";
import { clone, emptyItem, itemTitle, move } from "../utils";
import { useDragReorder } from "./useDragReorder";

const iconButton =
  "inline-flex size-7 items-center justify-center rounded-md text-ink-500 transition hover:bg-ink-100 hover:text-ink-900 disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-4";

// Re-numbers a set of open positions after items move, go or get added.
const remap = (set, fn) => new Set([...set].map(fn).filter((i) => i !== null && i !== undefined));

export function ListField({ field, path }) {
  return field.of === "text" ? <TextListField field={field} path={path} /> : <ObjectListField field={field} path={path} />;
}

/* ───────── list of objects: collapsible cards ───────── */

function ObjectListField({ field, path }) {
  const f = useField(path);
  const items = Array.isArray(f.value) ? f.value : [];
  const [open, setOpen] = useState(() => new Set());
  const itemLabel = field.itemLabel ?? "Item";
  const lower = itemLabel.toLowerCase();

  const reorder = (from, to) => {
    f.update(move(items, from, to));
    setOpen((prev) =>
      remap(prev, (i) => {
        if (i === from) return to;
        if (from < to && i > from && i <= to) return i - 1;
        if (to < from && i >= to && i < from) return i + 1;
        return i;
      })
    );
  };

  const drag = useDragReorder({ count: items.length, onMove: reorder });

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const remove = (i) => {
    if (!window.confirm(`Remove “${itemTitle(field, items[i], i)}”?`)) return;
    f.update(items.filter((_, j) => j !== i));
    setOpen((prev) => remap(prev, (j) => (j === i ? null : j > i ? j - 1 : j)));
  };

  const duplicate = (i) => {
    const next = [...items];
    next.splice(i + 1, 0, clone(items[i]));
    f.update(next);
    setOpen((prev) => new Set([...remap(prev, (j) => (j > i ? j + 1 : j)), i + 1]));
  };

  const add = () => {
    f.update([...items, emptyItem(field.fields)]);
    setOpen((prev) => new Set(prev).add(items.length));
  };

  const allOpen = items.length > 0 && items.every((_, i) => open.has(i));

  return (
    <FieldShell
      label={field.label}
      help={field.help}
      field={f}
      labelAs="span"
      actions={
        <>
          <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-ink-600">
            {items.length} {items.length === 1 ? lower : `${lower}s`}
          </span>
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => setOpen(allOpen ? new Set() : new Set(items.map((_, i) => i)))}
              className="inline-flex h-6 items-center gap-1 rounded-md px-1.5 text-xs font-medium text-ink-500 hover:bg-ink-100 hover:text-ink-800 [&_svg]:size-3.5"
            >
              {allOpen ? <ChevronsDownUp /> : <ChevronsUpDown />}
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
          )}
        </>
      }
    >
      <ul className={cn("relative space-y-2", drag.active && "select-none")}>
        {items.map((item, i) => (
          <ListItem
            key={i}
            field={field}
            path={path}
            index={i}
            count={items.length}
            isOpen={open.has(i)}
            onToggle={() => toggle(i)}
            onMove={reorder}
            onDuplicate={() => duplicate(i)}
            onRemove={() => remove(i)}
            drag={drag}
          />
        ))}
        {drag.to === items.length && <DropLine className="-bottom-1" />}
        {items.length === 0 && (
          <li className="rounded-xl border border-dashed border-ink-200 px-4 py-6 text-center text-sm text-ink-500">
            No {lower}s yet.
          </li>
        )}
      </ul>
      <Button variant="outline" size="xs" shape="rounded" icon={<Plus />} onClick={add} className="mt-3">
        Add {lower}
      </Button>
    </FieldShell>
  );
}

function ListItem({ field, path, index: i, count, isOpen, onToggle, onMove, onDuplicate, onRemove, drag }) {
  const id = useId();
  const itemPath = [...path, i];
  const item = useField(itemPath);
  const title = itemTitle(field, item.value, i);
  const dragging = drag.from === i;

  return (
    <li
      ref={drag.setItemRef(i)}
      className={cn(
        "relative rounded-xl border bg-white transition-shadow",
        isOpen ? "border-ink-200 shadow-card" : "border-ink-100",
        dragging && "opacity-40"
      )}
    >
      {drag.to === i && <DropLine className="-top-1.5" />}
      <div className="flex items-center gap-1 py-1.5 pl-1.5 pr-2">
        <button
          type="button"
          {...drag.handleProps(i)}
          aria-label={`Drag to reorder ${title}`}
          title="Drag to reorder"
          className={cn(iconButton, "cursor-grab text-ink-300 active:cursor-grabbing")}
        >
          <GripVertical />
        </button>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-body`}
          className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-1 py-1 text-left text-sm font-medium text-ink-900 hover:bg-ink-50"
        >
          <ChevronDown className={cn("size-4 shrink-0 text-ink-400 transition-transform", !isOpen && "-rotate-90")} />
          <span className="w-5 shrink-0 text-xs tabular-nums text-ink-400">{i + 1}</span>
          <span className="truncate">{title}</span>
          {item.modified && (
            <span className="ml-1 size-1.5 shrink-0 rounded-full bg-amber-500" title="Changed since the last save">
              <span className="sr-only">Changed since the last save</span>
            </span>
          )}
        </button>
        <button type="button" className={iconButton} disabled={i === 0} onClick={() => onMove(i, i - 1)} aria-label="Move up">
          <ChevronDown className="rotate-180" />
        </button>
        <button type="button" className={iconButton} disabled={i === count - 1} onClick={() => onMove(i, i + 1)} aria-label="Move down">
          <ChevronDown />
        </button>
        <button type="button" className={iconButton} onClick={onDuplicate} aria-label={`Duplicate ${title}`} title="Duplicate">
          <Copy />
        </button>
        <button
          type="button"
          className={cn(iconButton, "hover:bg-red-50 hover:text-red-700")}
          onClick={onRemove}
          aria-label={`Remove ${title}`}
          title="Remove"
        >
          <Trash2 />
        </button>
      </div>
      {isOpen && (
        <div id={`${id}-body`} className="space-y-4 border-t border-ink-100 px-4 py-4">
          <Fields fields={field.fields} path={itemPath} />
        </div>
      )}
    </li>
  );
}

/* ───────── list of plain text ───────── */

function TextListField({ field, path }) {
  const id = useId();
  const f = useField(path);
  const items = Array.isArray(f.value) ? f.value : [];
  const itemLabel = field.itemLabel ?? "Item";
  const lower = itemLabel.toLowerCase();
  const reorder = (from, to) => f.update(move(items, from, to));
  const drag = useDragReorder({ count: items.length, onMove: reorder });
  const set = (i, text) => f.update(items.map((v, j) => (j === i ? text : v)), { coalesce: true });

  return (
    <FieldShell
      label={field.label}
      help={field.help}
      field={f}
      labelAs="span"
      actions={
        <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-ink-600">
          {items.length}
        </span>
      }
    >
      <ul className={cn("relative space-y-1.5", drag.active && "select-none")}>
        {items.map((item, i) => (
          <li
            key={i}
            ref={drag.setItemRef(i)}
            className={cn("relative flex items-center gap-1", drag.from === i && "opacity-40")}
          >
            {drag.to === i && <DropLine className="-top-1" />}
            <button
              type="button"
              {...drag.handleProps(i)}
              aria-label={`Drag to reorder ${lower} ${i + 1}`}
              className={cn(iconButton, "cursor-grab text-ink-300 active:cursor-grabbing")}
            >
              <GripVertical />
            </button>
            <Input
              id={`${id}-${i}`}
              size="sm"
              type="text"
              aria-label={`${itemLabel} ${i + 1}`}
              value={item ?? ""}
              onChange={(e) => set(i, e.target.value)}
            />
            <button type="button" className={iconButton} disabled={i === 0} onClick={() => reorder(i, i - 1)} aria-label="Move up">
              <ChevronDown className="rotate-180" />
            </button>
            <button
              type="button"
              className={iconButton}
              disabled={i === items.length - 1}
              onClick={() => reorder(i, i + 1)}
              aria-label="Move down"
            >
              <ChevronDown />
            </button>
            <button
              type="button"
              className={cn(iconButton, "hover:bg-red-50 hover:text-red-700")}
              onClick={() => f.update(items.filter((_, j) => j !== i))}
              aria-label={`Remove ${lower} ${i + 1}`}
            >
              <Trash2 />
            </button>
          </li>
        ))}
        {drag.to === items.length && <DropLine className="-bottom-1" />}
      </ul>
      <Button variant="outline" size="xs" shape="rounded" icon={<Plus />} onClick={() => f.update([...items, ""])} className="mt-2">
        Add {lower}
      </Button>
    </FieldShell>
  );
}

function DropLine({ className }) {
  return <span aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 z-10 h-0.5 rounded-full bg-brand-600", className)} />;
}
