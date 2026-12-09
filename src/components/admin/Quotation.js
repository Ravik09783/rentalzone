"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { ArrowRight, Download, Eye, FilePlus2, Save } from "lucide-react";
import { Badge, Button, Field, Input, Select, Spinner, Textarea } from "@/components/ui";
import {
  QUOTATION_MIGRATION_HINT,
  QUOTATION_STATUSES,
  emptyQuotationForm,
  fetchNextQuotationNumber,
  fetchQuotationById,
  generateQuotationPDF,
  isMissingTableError,
  quotationRowToForm,
  quotationToInvoiceForm,
  saveQuotation,
  validateQuotationForm,
} from "@/lib/invoice";
import ActionsMenu from "./billing/ActionsMenu";
import CustomerFields, { EventFields } from "./billing/CustomerFields";
import InvoicePreview from "./billing/InvoicePreview";
import ItemsTable from "./billing/ItemsTable";
import RecentQuotations from "./billing/RecentQuotations";
import Totals from "./billing/Totals";
import Workspace, { Panel } from "./billing/Workspace";
import { useSuggestions } from "./billing/suggestions";
import useDocumentForm, { useUnsavedWarning, writeHandoff } from "./billing/useDocumentForm";

// The quotation tool (/admin/quotation). URL contract:
//   ?quotation=<id>  load that quotation for editing
// Quotations are stored in public.quotation (migration 004); until that
// migration runs, the page still builds PDFs and shows a setup notice.
const setUrl = (query) => {
  if (typeof window === "undefined") return;
  const url = `/admin/quotation${query ? `?${query}` : ""}`;
  if (window.location.pathname + window.location.search !== url) window.history.replaceState(window.history.state, "", url);
};

const pdfOptions = (form, number) => ({
  items: form.items,
  eventDate: form.eventDate,
  eventVenue: form.eventVenue,
  quotationNo: number,
  quotationDate: form.quotationDate,
  validUntil: form.validUntil,
  customerName: form.customerName,
  customerAddress: form.customerAddress,
  customerPhone: form.customerPhone,
  discount: form.discount,
});

export default function Quotation() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const quotationParam = searchParams.get("quotation");

  const f = useDocumentForm(emptyQuotationForm());
  const { form, totals, dirty, setField, setItems, load } = f;
  const [nextNumber, setNextNumber] = useState(undefined); // undefined = loading, null = unavailable
  const [tableMissing, setTableMissing] = useState(false);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(null); // "save" | "pdf" | null
  const [loadedParam, setLoadedParam] = useState(null); // the ?quotation value already loaded
  const [listVersion, setListVersion] = useState(0);
  const suggestions = useSuggestions();
  const handledRef = useRef(null);

  useUnsavedWarning(dirty);

  const onMissingTable = useCallback(() => setTableMissing(true), []);

  const refreshNumber = useCallback(() => {
    fetchNextQuotationNumber()
      .then((n) => setNextNumber(n))
      .catch((e) => {
        setNextNumber(null);
        if (isMissingTableError(e)) setTableMissing(true);
      });
  }, []);

  useEffect(() => {
    refreshNumber();
  }, [refreshNumber]);

  // Load from the URL (?quotation) once per value.
  useEffect(() => {
    const key = quotationParam ? `quotation:${quotationParam}` : "none";
    if (handledRef.current === key) return;
    handledRef.current = key;
    if (!quotationParam) return undefined;

    let cancelled = false;
    fetchQuotationById(Number(quotationParam))
      .then((row) => {
        if (cancelled) return;
        if (!row) {
          toast.error(`Quotation #${quotationParam} was not found.`);
          setUrl("");
        } else load(quotationRowToForm(row));
      })
      .catch((e) => {
        if (cancelled) return;
        if (isMissingTableError(e)) setTableMissing(true);
        else toast.error(`Could not load quotation #${quotationParam}: ${e.message}`);
      })
      .finally(() => !cancelled && setLoadedParam(quotationParam));
    return () => {
      cancelled = true;
    };
  }, [quotationParam, load]);

  const loadingParam = !!quotationParam && loadedParam !== quotationParam;
  const editing = !!form.id;
  const displayNo = form.id ?? nextNumber;
  const converted = form.status === "converted";

  const validate = () => {
    const errs = validateQuotationForm(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error(Object.values(errs)[0]);
      return false;
    }
    return true;
  };

  const confirmDiscard = () => !dirty || window.confirm("You have unsaved changes. Discard them?");

  const openForm = (next, { url } = {}) => {
    load(next);
    setErrors({});
    handledRef.current = url ? `quotation:${next.id}` : "none";
    if (url) setLoadedParam(String(next.id));
    setUrl(url ?? "");
  };

  const save = async ({ withPdf }) => {
    if (busy || loadingParam) return;
    if (!validate()) return;
    if (tableMissing) {
      toast.error(QUOTATION_MIGRATION_HINT, { autoClose: 8000 });
      return;
    }
    setBusy(withPdf ? "pdf" : "save");
    try {
      const wasNew = !form.id;
      const row = await saveQuotation(form);
      const next = quotationRowToForm(row);
      openForm(next, { url: `quotation=${row.id}` });
      toast.success(wasNew ? `Quotation #${row.id} saved.` : `Quotation #${row.id} updated.`);
      setListVersion((v) => v + 1);
      suggestions.refresh();
      if (wasNew) refreshNumber();
      if (withPdf) generateQuotationPDF(pdfOptions(next, row.id));
    } catch (e) {
      console.error(e);
      if (isMissingTableError(e)) {
        setTableMissing(true);
        toast.error(QUOTATION_MIGRATION_HINT, { autoClose: 8000 });
      } else toast.error(`Could not save: ${e.message || "unknown error"}`);
    } finally {
      setBusy(null);
    }
  };

  const downloadOnly = () => {
    if (busy || !validate()) return;
    setBusy("pdf");
    try {
      const doc = generateQuotationPDF(pdfOptions(form, displayNo ?? "draft"));
      if (doc) toast.success(editing ? "Quotation PDF downloaded." : "PDF downloaded (not saved).");
    } catch (e) {
      console.error(e);
      toast.error(`Could not make the PDF: ${e.message}`);
    } finally {
      setBusy(null);
    }
  };

  const convert = () => {
    if (!validate()) return;
    if (dirty && form.id && !window.confirm("This quotation has unsaved changes. Convert using the current values anyway?")) return;
    writeHandoff({ ...quotationToInvoiceForm(form), quotationId: form.id });
    f.markClean();
    router.push("/admin/billing");
  };

  const newQuotation = () => {
    if (!confirmDiscard()) return;
    openForm(emptyQuotationForm());
    refreshNumber();
  };

  const openRow = (row) => {
    if (row.id === form.id && !dirty) return;
    if (!confirmDiscard()) return;
    openForm(quotationRowToForm(row), { url: `quotation=${row.id}` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const duplicateRow = (row) => {
    if (!confirmDiscard()) return;
    const base = emptyQuotationForm();
    openForm({ ...quotationRowToForm(row), id: null, quotationDate: base.quotationDate, validUntil: base.validUntil, status: "draft", invoiceId: null });
    toast.info(`Copied quotation #${row.id} — it will be saved as a new quotation.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const downloadRow = (row) => generateQuotationPDF(pdfOptions(quotationRowToForm(row), row.id));

  const showHidden = () => {
    const n = suggestions.clearHidden();
    toast.success(n ? `${n} hidden suggestion${n === 1 ? "" : "s"} will show again.` : "No suggestions were hidden.");
  };
  const hiddenItem = { label: `Show hidden suggestions${suggestions.hiddenCount ? ` (${suggestions.hiddenCount})` : ""}`, icon: <Eye />, onClick: showHidden, disabled: !suggestions.hiddenCount };
  const menuItems = [
    { label: "New quotation", icon: <FilePlus2 />, onClick: newQuotation },
    { label: "Download PDF only", icon: <Download />, onClick: downloadOnly, disabled: !!busy },
    { label: "Convert to invoice", icon: <ArrowRight />, onClick: convert },
    hiddenItem,
  ];

  const actions = (
    <>
      <Button variant="outline" shape="rounded" icon={<FilePlus2 />} onClick={newQuotation}>
        New
      </Button>
      <Button variant="outline" shape="rounded" iconRight={<ArrowRight />} onClick={convert}>
        Convert to invoice
      </Button>
      <Button variant="outline" shape="rounded" icon={<Download />} onClick={downloadOnly} disabled={!!busy}>
        PDF only
      </Button>
      <Button variant="dark" shape="rounded" icon={<Save />} onClick={() => save({ withPdf: false })} disabled={!!busy || tableMissing} loading={busy === "save"}>
        Save
      </Button>
      <Button variant="primary" shape="rounded" icon={<Download />} onClick={() => save({ withPdf: true })} disabled={!!busy || tableMissing} loading={busy === "pdf"}>
        Save &amp; download PDF
      </Button>
      <ActionsMenu items={[hiddenItem]} label="More" />
    </>
  );

  const mobileActions = (
    <>
      <ActionsMenu items={menuItems} />
      <Button variant="dark" shape="rounded" icon={<Save />} onClick={() => save({ withPdf: false })} disabled={!!busy || tableMissing} loading={busy === "save"} className="flex-1">
        Save
      </Button>
      <Button variant="primary" shape="rounded" icon={<Download />} onClick={() => save({ withPdf: true })} disabled={!!busy || tableMissing} loading={busy === "pdf"} className="flex-[1.4]">
        Save &amp; PDF
      </Button>
    </>
  );

  const status = QUOTATION_STATUSES[form.status];
  const meta = (
    <>
      <Badge tone={editing ? "brand" : "neutral"}>
        {editing ? `Editing quotation #${form.id}` : displayNo ? `Next quotation #${displayNo}` : nextNumber === null ? "Number assigned on save" : "Loading number…"}
      </Badge>
      {editing && status && (
        <Badge tone={status.tone} dot>
          {converted && form.invoiceId ? `Converted → invoice #${form.invoiceId}` : status.label}
        </Badge>
      )}
      {dirty && (
        <Badge tone="warning" dot>
          Unsaved changes
        </Badge>
      )}
      {loadingParam && <Spinner size="sm" className="text-ink-400" />}
      {suggestions.status === "error" && !suggestions.index && <span className="text-xs text-amber-700">Suggestions unavailable (can&apos;t read past invoices)</span>}
    </>
  );

  const formUI = (
    <>
      {tableMissing && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="status">
          <p className="font-semibold">Saving quotations isn&apos;t set up yet.</p>
          <p className="mt-1">
            Run <code className="rounded bg-white/70 px-1">supabase/migrations/004_quotations.sql</code> in the Supabase SQL Editor, then reload. Until then you can still fill in a
            quotation, download its PDF and convert it to an invoice.
          </p>
        </div>
      )}

      <Panel title="Quotation details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Quotation number" htmlFor="q-no" help={editing ? "Numbers can't change; make a new quotation instead." : "Assigned on save (last number + 1)."}>
            <Input id="q-no" value={displayNo ?? ""} readOnly disabled className="font-semibold tabular-nums" />
          </Field>
          <Field label="Status" htmlFor="q-status">
            <Select id="q-status" value={form.status} onChange={(e) => setField("status", e.target.value)} disabled={converted}>
              {Object.entries(QUOTATION_STATUSES).map(([value, s]) => (
                <option key={value} value={value} disabled={value === "converted" && !converted}>
                  {s.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Quotation date" htmlFor="q-date" required error={errors.quotationDate}>
            <Input id="q-date" type="date" value={form.quotationDate} onChange={(e) => setField("quotationDate", e.target.value)} invalid={!!errors.quotationDate} />
          </Field>
          <Field label="Valid until" htmlFor="q-valid" error={errors.validUntil} help={!errors.validUntil && "Printed on the PDF."}>
            <Input id="q-valid" type="date" value={form.validUntil ?? ""} onChange={(e) => setField("validUntil", e.target.value)} invalid={!!errors.validUntil} />
          </Field>
        </div>
        <div className="mt-4">
          <EventFields form={form} errors={errors} onField={setField} idPrefix="q" />
        </div>
      </Panel>

      <Panel title="Customer">
        <CustomerFields form={form} errors={errors} onField={setField} searchCustomers={suggestions.searchCustomers} onHideCustomer={suggestions.hideCustomer} idPrefix="q" />
      </Panel>

      <Panel title="Items" description="Start typing a description to reuse past items with their last rate.">
        <ItemsTable items={form.items} onChange={setItems} searchItems={suggestions.searchItems} onHideItem={suggestions.hideItem} error={errors.items} idPrefix="q" />
      </Panel>

      <Panel title="Totals">
        <Totals totals={totals} discount={form.discount} onDiscount={(v) => setField("discount", v)} error={errors.discount} idPrefix="q" className="ml-auto sm:max-w-sm" />
      </Panel>

      <Panel title="Notes" description="Private — not printed on the PDF.">
        <Textarea id="q-notes" rows={2} value={form.notes} onChange={(e) => setField("notes", e.target.value)} placeholder="Follow-up date, what the customer asked for…" aria-label="Notes" />
      </Panel>

      {!tableMissing && (
        <Panel title="Recent quotations" description="Open one to edit it, download its PDF, or copy it into a new quotation.">
          <RecentQuotations refreshKey={listVersion} currentId={form.id} onOpen={openRow} onDownload={downloadRow} onDuplicate={duplicateRow} onMissingTable={onMissingTable} />
        </Panel>
      )}
    </>
  );

  return (
    <Workspace
      eyebrow="Billing"
      title={editing ? `Quotation #${form.id}` : "New quotation"}
      meta={meta}
      actions={actions}
      mobileActions={mobileActions}
      form={formUI}
      preview={<InvoicePreview kind="quotation" form={form} number={displayNo ?? "—"} totals={totals} />}
    />
  );
}
