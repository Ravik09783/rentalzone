"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { computeTotals, emptyInvoiceForm, normaliseItems } from "@/lib/invoice";

// Form state shared by the invoice and quotation tools: the field values, the
// derived totals, and whether anything changed since the last save/load.
//
//   const f = useDocumentForm(initial);
//   f.form, f.totals, f.dirty, f.setField(name, value), f.setItems(items),
//   f.load(form) (replaces everything and marks clean), f.markClean()
export default function useDocumentForm(initial) {
  const [form, setForm] = useState(() => initial ?? emptyInvoiceForm());
  const [cleanForm, setCleanForm] = useState(form);

  const setField = useCallback((name, value) => setForm((f) => (f[name] === value ? f : { ...f, [name]: value })), []);
  const setItems = useCallback((items) => setForm((f) => ({ ...f, items: normaliseItems(items) })), []);
  const patch = useCallback((values) => setForm((f) => ({ ...f, ...values })), []);

  const load = useCallback((next) => {
    const value = { ...emptyInvoiceForm(), ...next, items: normaliseItems(next.items?.length ? next.items : emptyInvoiceForm().items) };
    setForm(value);
    setCleanForm(value);
  }, []);

  // Marks the current values (or `next`, when given) as saved.
  const markClean = useCallback(
    (next) => {
      if (next) setForm(next);
      setCleanForm(next ?? form);
    },
    [form]
  );

  const dirty = useMemo(() => JSON.stringify(form) !== JSON.stringify(cleanForm), [form, cleanForm]);
  const totals = useMemo(() => computeTotals(form.items, form.discount), [form.items, form.discount]);

  return { form, setForm, setField, setItems, patch, load, markClean, dirty, totals };
}

// Warns before the tab closes / a full navigation happens with unsaved changes.
// Admin links are plain <a> (SmartLink treats /admin as a separate shell), so
// this covers in-app navigation too.
export function useUnsavedWarning(dirty) {
  useEffect(() => {
    if (!dirty) return undefined;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);
}

// sessionStorage hand-off between the quotation and invoice tools.
export const HANDOFF_KEY = "rz.billing-handoff.v1";
export const writeHandoff = (form) => {
  try {
    sessionStorage.setItem(HANDOFF_KEY, JSON.stringify(form));
  } catch {
    /* ignore */
  }
};
export const takeHandoff = () => {
  try {
    const raw = sessionStorage.getItem(HANDOFF_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(HANDOFF_KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
};
