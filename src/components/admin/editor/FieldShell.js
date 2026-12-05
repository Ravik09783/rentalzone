"use client";

import { useState } from "react";
import { MoreHorizontal, RotateCcw, Undo2 } from "lucide-react";
import { cn } from "@/lib/cn";
import Popover from "./Popover";

// The frame around every control: label, help text, a soft warning or error,
// an amber dot when the value differs from the saved copy, and a "…" menu
// (also on right-click) to revert the field or put it back to the original.
export default function FieldShell({
  label,
  htmlFor,
  help,
  warning,
  error,
  field,
  labelAs: LabelTag = "label",
  layout = "stacked",
  actions,
  className,
  children,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { modified, isDefault, hasDefault, revert, resetToDefault } = field;
  const canReset = hasDefault && !isDefault;
  const hasMenu = modified || canReset;

  const openMenu = (e) => {
    if (!hasMenu) return;
    e.preventDefault();
    setMenuOpen(true);
  };

  const menu = (
    <Popover
      open={menuOpen}
      onClose={() => setMenuOpen(false)}
      label={`Options for ${label}`}
      align="end"
      width="w-60"
      trigger={
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={`Options for ${label}`}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className={cn(
            "inline-flex size-6 items-center justify-center rounded-md text-ink-400 transition hover:bg-ink-100 hover:text-ink-700",
            "focus-visible:opacity-100 group-hover/field:opacity-100",
            menuOpen || modified ? "opacity-100" : "opacity-0"
          )}
        >
          <MoreHorizontal className="size-4" />
        </button>
      }
    >
      <div role="menu" className="text-sm">
        <MenuItem
          icon={<Undo2 />}
          disabled={!modified}
          onClick={() => {
            revert();
            setMenuOpen(false);
          }}
        >
          Revert unsaved change
        </MenuItem>
        <MenuItem
          icon={<RotateCcw />}
          disabled={!canReset}
          onClick={() => {
            resetToDefault();
            setMenuOpen(false);
          }}
        >
          Reset to original
        </MenuItem>
        {!hasDefault && <p className="px-2.5 pb-1 pt-1.5 text-xs text-ink-400">No original value for this field.</p>}
      </div>
    </Popover>
  );

  const labelNode = (
    <LabelTag htmlFor={LabelTag === "label" ? htmlFor : undefined} className="text-sm font-medium text-ink-800">
      {label}
    </LabelTag>
  );

  const status = modified && (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700" title="Changed since the last save">
      <span className="size-1.5 rounded-full bg-amber-500" aria-hidden="true" />
      <span className="sr-only">Changed since the last save</span>
    </span>
  );

  const message = error ? (
    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
      {error}
    </p>
  ) : warning ? (
    <p className="mt-1.5 text-xs font-medium text-amber-700">{warning}</p>
  ) : (
    help && <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{help}</p>
  );

  if (layout === "inline") {
    return (
      <div className={cn("group/field", className)} onContextMenu={openMenu}>
        <div className="flex items-center gap-3">
          {children}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {labelNode}
              {status}
            </div>
          </div>
          {actions}
          {menu}
        </div>
        {message}
      </div>
    );
  }

  return (
    <div className={cn("group/field", className)} onContextMenu={openMenu}>
      <div className="mb-1.5 flex min-h-6 items-center gap-2">
        {labelNode}
        {status}
        <span className="flex-1" />
        {actions}
        {menu}
      </div>
      {children}
      {message}
    </div>
  );
}

function MenuItem({ icon, disabled, onClick, children }) {
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-ink-800 hover:bg-ink-50 disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-4 [&_svg]:text-ink-400"
    >
      {icon}
      {children}
    </button>
  );
}
