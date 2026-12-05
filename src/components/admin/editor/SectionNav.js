"use client";

import { cn } from "@/lib/cn";

// Jump list of the page's sections. Dots: amber = unsaved changes in that
// section, hollow = differs from the original content (customised).
//
// `sections`: [{ id, title, unsaved, custom }]
export default function SectionNav({ sections, activeId, onJump, variant = "side" }) {
  if (variant === "chips") {
    return (
      <nav aria-label="Sections" className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onJump(s.id)}
            aria-current={s.id === activeId ? "location" : undefined}
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition",
              s.id === activeId
                ? "border-ink-950 bg-ink-950 text-white"
                : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-ink-50"
            )}
          >
            {s.title}
            <Dots unsaved={s.unsaved} custom={s.custom} dark={s.id === activeId} />
          </button>
        ))}
      </nav>
    );
  }

  return (
    <nav aria-label="Sections" className="text-sm">
      <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">On this page</p>
      <ul className="space-y-0.5">
        {sections.map((s) => {
          const active = s.id === activeId;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onJump(s.id)}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg border-l-2 py-1.5 pl-3 pr-2 text-left transition",
                  active
                    ? "border-brand-600 bg-brand-50/70 font-semibold text-ink-950"
                    : "border-transparent text-ink-600 hover:bg-ink-50 hover:text-ink-950"
                )}
              >
                <span className="min-w-0 flex-1 truncate">{s.title}</span>
                <Dots unsaved={s.unsaved} custom={s.custom} />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 px-3 text-[11px] leading-relaxed text-ink-400">
        <span className="mr-1 inline-block size-1.5 rounded-full bg-amber-500 align-middle" aria-hidden="true" /> unsaved ·{" "}
        <span className="mx-1 inline-block size-1.5 rounded-full border border-ink-400 align-middle" aria-hidden="true" /> customised
      </p>
    </nav>
  );
}

function Dots({ unsaved, custom, dark }) {
  if (!unsaved && !custom) return null;
  return (
    <span className="flex shrink-0 items-center gap-1">
      {unsaved && (
        <span className="size-1.5 rounded-full bg-amber-500" title="Unsaved changes">
          <span className="sr-only">Unsaved changes</span>
        </span>
      )}
      {custom && !unsaved && (
        <span className={cn("size-1.5 rounded-full border", dark ? "border-white/70" : "border-ink-400")} title="Differs from the original content">
          <span className="sr-only">Differs from the original content</span>
        </span>
      )}
    </span>
  );
}
