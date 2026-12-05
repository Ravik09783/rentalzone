"use client";

import { Eye, EyeOff, ExternalLink, Redo2, RotateCcw, Save, Undo2 } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatDateTime } from "./utils";

// The sticky bar above the form: page name, save status and the actions.
export default function SaveBar({
  schema,
  dirty,
  pending,
  savedAt,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  previewOpen,
  onTogglePreview,
  onReset,
  onSave,
}) {
  const status = pending
    ? { tone: "bg-ink-400 animate-pulse", text: "Saving…" }
    : dirty
      ? { tone: "bg-amber-500", text: "Unsaved changes" }
      : savedAt
        ? { tone: "bg-emerald-500", text: `Saved · ${formatDateTime(savedAt)}` }
        : { tone: "bg-ink-300", text: "Original content" };

  return (
    <div className="sticky top-0 z-30 -mx-4 border-b border-ink-100 bg-white/95 px-4 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/85 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="min-w-0">
            <h1 className="truncate font-display text-base font-semibold leading-tight text-ink-950">{schema.label}</h1>
            <p className="flex items-center gap-2 text-xs text-ink-500">
              <code className="rounded bg-ink-100 px-1 font-mono text-[11px] text-ink-600">{schema.path}</code>
              <span className="inline-flex items-center gap-1.5" aria-live="polite">
                <span className={cn("size-1.5 rounded-full", status.tone)} aria-hidden="true" />
                <span suppressHydrationWarning>{status.text}</span>
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <IconAction label="Undo (Ctrl+Z)" disabled={!canUndo} onClick={onUndo}>
            <Undo2 />
          </IconAction>
          <IconAction label="Redo (Ctrl+Shift+Z)" disabled={!canRedo} onClick={onRedo}>
            <Redo2 />
          </IconAction>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={previewOpen ? "soft" : "outline"}
            size="sm"
            shape="rounded"
            icon={previewOpen ? <EyeOff /> : <Eye />}
            onClick={onTogglePreview}
            aria-pressed={previewOpen}
          >
            Preview
          </Button>
          {/* Plain link: the public site is a separate app shell. */}
          <a
            href={schema.path}
            target="_blank"
            rel="noopener"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3.5 text-sm font-semibold text-ink-900 transition hover:border-ink-300 hover:bg-ink-50 [&_svg]:size-4"
          >
            <span className="hidden sm:inline">View live page</span>
            <span className="sm:hidden">Live</span>
            <ExternalLink />
          </a>
          {savedAt && (
            <Button variant="ghost" size="sm" shape="rounded" icon={<RotateCcw />} onClick={onReset} disabled={pending} className="text-red-700 hover:bg-red-50 hover:text-red-800">
              <span className="hidden md:inline">Reset to original</span>
              <span className="md:hidden">Reset</span>
            </Button>
          )}
          <Button size="sm" shape="rounded" icon={<Save />} onClick={onSave} disabled={!dirty || pending} loading={pending} title="Ctrl+S">
            {pending ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function IconAction({ label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="inline-flex size-9 items-center justify-center rounded-xl text-ink-600 transition hover:bg-ink-100 hover:text-ink-950 disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-4"
    >
      {children}
    </button>
  );
}
