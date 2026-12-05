"use client";

import { useState } from "react";
import { Eye, PencilLine } from "lucide-react";
import { cn } from "@/lib/cn";

// Page shell for the invoice and quotation tools: a header with the title and
// desktop actions, the form on the left and a sticky live preview on the
// right. On phones the two become tabs ("Form" / "Preview") and the actions
// move to a sticky bar at the bottom.
//
//   <Workspace title eyebrow meta actions form preview mobileActions />
export default function Workspace({ eyebrow, title, meta, actions, form, preview, mobileActions }) {
  const [tab, setTab] = useState("form");

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-10">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>}
          <h1 className="mt-1 text-2xl sm:text-3xl">{title}</h1>
          {meta && <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink-500">{meta}</div>}
        </div>
        {actions && <div className="hidden flex-wrap items-center gap-2 lg:flex">{actions}</div>}
      </header>

      {/* Mobile tab switch */}
      <div className="mt-5 grid grid-cols-2 rounded-xl bg-ink-100 p-1 text-sm font-semibold lg:hidden" role="tablist">
        {[
          { id: "form", label: "Form", icon: <PencilLine /> },
          { id: "preview", label: "Preview", icon: <Eye /> },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex h-10 items-center justify-center gap-2 rounded-lg transition [&_svg]:size-4",
              tab === t.id ? "bg-white text-ink-950 shadow-sm" : "text-ink-500 hover:text-ink-800"
            )}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,25rem)] 2xl:grid-cols-[minmax(0,1fr)_minmax(380px,32rem)]">
        <div className={cn("space-y-5", tab !== "form" && "hidden lg:block")}>{form}</div>
        <aside className={cn("lg:sticky lg:top-6 lg:self-start", tab !== "preview" && "hidden lg:block")}>
          <div className="mb-2 hidden items-center justify-between text-xs font-semibold uppercase tracking-wide text-ink-500 lg:flex">
            <span>Live preview</span>
            <span className="font-normal normal-case tracking-normal">matches the PDF</span>
          </div>
          <div className="lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto lg:rounded-2xl">{preview}</div>
        </aside>
      </div>

      {/* Sticky mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-ink-100 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgb(9_12_31/0.25)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-2 [&>*]:min-w-0">{mobileActions ?? actions}</div>
      </div>
    </div>
  );
}

// A titled white card for a group of fields.
export function Panel({ title, description, aside, children, className }) {
  return (
    <section className={cn("rounded-2xl border border-ink-100 bg-white p-4 shadow-card sm:p-5", className)}>
      {(title || aside) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-base font-semibold text-ink-950">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-ink-500">{description}</p>}
          </div>
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}
