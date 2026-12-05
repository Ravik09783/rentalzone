"use client";

import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";

// "More" dropdown for secondary actions. items: [{ label, icon, onClick, danger, disabled }]
export default function ActionsMenu({ items, label = "More actions", size = "md", className, align = "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <Button variant="outline" size={size} shape="rounded" iconOnly icon={<MoreHorizontal />} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {label}
      </Button>
      {open && (
        <ul
          role="menu"
          className={cn(
            "absolute z-40 mb-2 min-w-56 overflow-hidden rounded-xl border border-ink-200 bg-white py-1 shadow-card-hover",
            "bottom-full lg:bottom-auto lg:top-full lg:mb-0 lg:mt-2",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {items.map((it) => (
            <li key={it.label} role="none">
              <button
                type="button"
                role="menuitem"
                disabled={it.disabled}
                onClick={() => {
                  setOpen(false);
                  it.onClick();
                }}
                className={cn(
                  "flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm disabled:opacity-50 [&_svg]:size-4 [&_svg]:text-ink-400",
                  it.danger ? "text-red-600 hover:bg-red-50" : "text-ink-800 hover:bg-ink-50"
                )}
              >
                {it.icon}
                {it.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
