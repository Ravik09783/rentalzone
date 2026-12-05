"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

// On-page navigation for the Terms page. Highlights the section currently in
// view. `items`: [{ id, label }]. Renders a sticky list on large screens and a
// horizontally scrolling chip row below that.
export default function TermsNav({ title, items }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const elements = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    // Whichever section crosses the upper third of the viewport is "active".
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label={title || "On this page"}>
      {/* Phones and tablets: chip row */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:-mx-6 sm:px-6 lg:hidden">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition",
              activeId === item.id
                ? "border-ink-950 bg-ink-950 text-white"
                : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-ink-50"
            )}
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* Desktop: sticky list */}
      <div className="hidden lg:block">
        {title && <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{title}</p>}
        <ol className="border-l border-ink-100">
          {items.map((item, i) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "-ml-px flex items-baseline gap-3 border-l-2 py-2 pl-4 text-sm transition",
                    active
                      ? "border-brand-600 font-semibold text-ink-950"
                      : "border-transparent text-ink-500 hover:border-ink-300 hover:text-ink-900"
                  )}
                >
                  <span className={cn("font-display text-xs tabular-nums", active ? "text-brand-600" : "text-ink-300")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
