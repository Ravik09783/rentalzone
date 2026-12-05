"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui";

// A small modal confirmation for destructive actions.
export default function ConfirmDialog({ open, title, children, confirmLabel = "Confirm", onConfirm, onCancel, pending }) {
  const confirmRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    confirmRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <button type="button" aria-label="Cancel" onClick={onCancel} className="absolute inset-0 bg-ink-950/40 backdrop-blur-[2px]" />
      <div className="relative w-full max-w-md rounded-2xl border border-ink-100 bg-white p-6 shadow-card-hover">
        <div className="flex gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertTriangle className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="confirm-title" className="text-base font-semibold text-ink-950">
              {title}
            </h2>
            <div className="mt-1.5 text-sm leading-relaxed text-ink-600">{children}</div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" size="sm" shape="rounded" onClick={onCancel} disabled={pending}>
            Cancel
          </Button>
          <Button ref={confirmRef} variant="danger" size="sm" shape="rounded" onClick={onConfirm} loading={pending}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
