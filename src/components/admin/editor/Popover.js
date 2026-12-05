"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

// A small floating panel anchored to its trigger. Closes on Escape and on a
// click outside; moves focus to the element marked data-autofocus when it
// opens and back to the trigger when it closes with Escape.
//
//   <Popover open={open} onClose={() => setOpen(false)} label="Pick an icon"
//            trigger={<button onClick={() => setOpen(true)}>…</button>}>
//     …
//   </Popover>
export default function Popover({ open, onClose, trigger, label, align = "start", width = "w-72", className, children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const root = rootRef.current;
    const previouslyFocused = document.activeElement;
    root?.querySelector("[data-autofocus]")?.focus();

    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onClose();
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
    const onPointerDown = (e) => {
      if (root && !root.contains(e.target)) onClose();
    };
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, onClose]);

  return (
    <div ref={rootRef} className={cn("relative", className)} data-popover-open={open || undefined}>
      {trigger}
      {open && (
        <div
          role="dialog"
          aria-label={label}
          className={cn(
            "absolute z-40 mt-1.5 rounded-xl border border-ink-200 bg-white p-2 shadow-card-hover",
            align === "end" ? "right-0" : "left-0",
            width
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
