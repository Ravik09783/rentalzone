"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { Copy, Download, Eye, FilePlus2, Hash, Save } from "lucide-react";
import { Badge, Button, Field, Input, Spinner } from "@/components/ui";
import {
  MIGRATION_HINT,
  PAYMENT_STATUSES,
  emptyInvoiceForm,
  enquiryToForm,
  fetchEnquiryById,
  fetchInvoiceById,
  fetchLatestInvoice,
  fetchNextInvoiceNumber,
  generatePDF,
  invoiceRowToForm,
  isMissingColumnError,
  markQuotationConverted,
  saveInvoice,
  todayISO,
  validateInvoiceForm,
} from "@/lib/invoice";
import ActionsMenu from "./billing/ActionsMenu";
import CustomerFields, { EventFields } from "./billing/CustomerFields";
import InvoicePreview from "./billing/InvoicePreview";
import ItemsTable from "./billing/ItemsTable";
import Totals, { PaymentFields } from "./billing/Totals";
import Workspace, { Panel } from "./billing/Workspace";
import { useSuggestions } from "./billing/suggestions";
import useDocumentForm, { takeHandoff, useUnsavedWarning } from "./billing/useDocumentForm";

// The invoice creator (/admin/billing). URL contracts:
//   ?invoice=<id>  load that invoice for editing
//   ?enquiry=<id>  prefill a new invoice from an enquiries row
// A quotation can also hand its data over through sessionStorage.
const setUrl = (query) => {
  if (typeof window === "undefined") return;
  const url = `/admin/billing${query ? `?${query}` : ""}`;
  if (window.location.pathname + window.location.search !== url) window.history.replaceState(window.history.state, "", url);
};

const focusFirstError = (errors) => {
  const order = ["customerName", "customerPhone", "invoiceDate", "items", "discount", "amountPaid"];
  const key = order.find((k) => errors[k]);
  const target = {
    customerName: "#inv-name",
    customerPhone: "#inv-phone",
    invoiceDate: "#inv-date",
    items: '[data-cell^="description-"]',
    discount: "#inv-discount",
    amountPaid: "#inv-paid",
  }[key];
  const el = target && document.querySelector(target);
  el?.scrollIntoView?.({ block: "center", behavior: "smooth" });
  el?.focus?.();
};

export default function Billing() {
  const searchParams = useSearchParams();
  const invoiceParam = searchParams.get("invoice");
  const enquiryParam = searchParams.get("enquiry");

  const f = useDocumentForm();
  const { form, totals, dirty, setField, setItems, load } = f;
  const [nextNumber, setNextNumber] = useState(undefined); // undefined = loading, null = unavailable
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(null); // "save" | "pdf" | "load" | null
  const [editNo, setEditNo] = useState("");
  const [showEdit, setShowEdit] = useState(false);
  const suggestions = useSuggestions();
  const handledRef = useRef(null);
  const hintedRef = useRef(false);
  const [fromQuotation, setFromQuotation] = useState(null); // quotation id to mark converted after the first save

  useUnsavedWarning(dirty);

  const refreshNumber = useCallback(() => {
    fetchNextInvoiceNumber().then((n) => setNextNumber(n));
  }, []);

  useEffect(() => {
    refreshNumber();
  }, [refreshNumber]);

  // Load from the URL (?invoice / ?enquiry) or a quotation hand-off, once per value.
  useEffect(() => {
    const key = invoiceParam ? `invoice:${invoiceParam}` : enquiryParam ? `enquiry:${enquiryParam}` : "none";
    if (handledRef.current === key) return;
    handledRef.current = key;

    let cancelled = false;
    const run = async () => {
      if (invoiceParam) {
        setBusy("load");
        try {
          const row = await fetchInvoiceById(Number(invoiceParam));
          if (cancelled) return;
          if (!row) {
            toast.error(`Invoice #${invoiceParam} was not found.`);
            setUrl("");
          } else load(invoiceRowToForm(row));
        } catch (e) {
          if (!cancelled) toast.error(`Could not load invoice #${invoiceParam}: ${e.message}`);
        } finally {
          if (!cancelled) setBusy(null);
        }
        return;
      }
      if (enquiryParam) {
        setBusy("load");
        try {
          const row = await fetchEnquiryById(Number(enquiryParam));
          if (cancelled) return;
          if (!row) toast.error(`Enquiry #${enquiryParam} was not found.`);
          else {
            load({ ...enquiryToForm(row), id: null });
            toast.info(`Prefilled from enquiry #${enquiryParam}. Check the rates, then save.`);
          }
        } catch (e) {
          if (!cancelled) toast.error(isMissingColumnError(e) || /enquiries/.test(e.message) ? "The enquiries table isn't set up yet (migration 003)." : `Could not load the enquiry: ${e.message}`);
        } finally {
          if (!cancelled) setBusy(null);
        }
        return;
      }
      const handoff = takeHandoff();
      if (handoff) {
        const { quotationId, ...data } = handoff;
        load({ ...emptyInvoiceForm(), ...data, id: null, invoiceDate: todayISO() });
        setFromQuotation(quotationId ?? null);
        toast.info(quotationId ? `Quotation #${quotationId} copied in — review and save it as an invoice.` : "Quotation copied in — review and save it as an invoice.");
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [invoiceParam, enquiryParam, load]);

  const editing = !!form.id;
  const displayNo = form.id ?? nextNumber;

  const validate = () => {
    const errs = validateInvoiceForm(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error(Object.values(errs)[0]);
      focusFirstError(errs);
      return false;
    }
    return true;
  };

  const confirmDiscard = () => !dirty || window.confirm("You have unsaved changes. Discard them?");

  const makePdf = (invoiceNo, data = form) =>
    generatePDF({
      items: data.items,
      eventDate: data.eventDate,
      eventVenue: data.eventVenue,
      invoiceNo,
      invoiceDate: data.invoiceDate,
      customerName: data.customerName,
      customerAddress: data.customerAddress,
      customerPhone: data.customerPhone,
      discount: data.discount,
      paymentStatus: data.paymentStatus,
      amountPaid: data.amountPaid,
    });

  const save = async ({ withPdf }) => {
    if (busy) return;
    if (!validate()) return;
    setBusy(withPdf ? "pdf" : "save");
    try {
      const wasNew = !form.id;
      const { row, fallback } = await saveInvoice(form);
      const next = invoiceRowToForm(row);
      // Keep what the admin typed for the columns the database doesn't have yet.
      if (fallback) Object.assign(next, { paymentStatus: form.paymentStatus, amountPaid: form.amountPaid, notes: form.notes });
      load(next);
      handledRef.current = `invoice:${row.id}`;
      setUrl(`invoice=${row.id}`);
      toast.success(wasNew ? `Invoice #${row.id} saved.` : `Invoice #${row.id} updated.`);
      if (fallback && !hintedRef.current) {
        hintedRef.current = true;
        toast.warn(MIGRATION_HINT, { autoClose: 8000 });
      }
      suggestions.refresh();
      if (wasNew) refreshNumber();
      if (wasNew && fromQuotation) {
        // Best effort: the quotation table may not exist yet.
        markQuotationConverted(fromQuotation, row.id)
          .then(() => toast.info(`Quotation #${fromQuotation} marked as converted.`))
          .catch((e) => console.warn("Could not mark the quotation converted", e));
        setFromQuotation(null);
      }
      if (withPdf) await makePdf(row.id, next);
    } catch (e) {
      console.error(e);
      toast.error(`Could not save: ${e.message || "unknown error"}`);
    } finally {
      setBusy(null);
    }
  };

  const downloadOnly = async () => {
    if (busy) return;
    if (!validate()) return;
    setBusy("pdf");
    try {
      const doc = await makePdf(displayNo ?? "draft");
      if (doc) toast.success(editing ? "PDF downloaded." : "PDF downloaded (not saved yet).");
    } catch (e) {
      console.error(e);
      toast.error(`Could not make the PDF: ${e.message}`);
    } finally {
      setBusy(null);
    }
  };

  const newInvoice = () => {
    if (!confirmDiscard()) return;
    load(emptyInvoiceForm());
    setErrors({});
    setFromQuotation(null);
    handledRef.current = "none";
    setUrl("");
    refreshNumber();
  };

  const openInvoice = async (id) => {
    const n = Number(id);
    if (!Number.isInteger(n) || n <= 0) return toast.error("Enter an invoice number.");
    if (!confirmDiscard()) return;
    setBusy("load");
    try {
      const row = await fetchInvoiceById(n);
      if (!row) return toast.error(`Invoice #${n} was not found.`);
      load(invoiceRowToForm(row));
      setErrors({});
      handledRef.current = `invoice:${n}`;
      setUrl(`invoice=${n}`);
      setShowEdit(false);
      setEditNo("");
    } catch (e) {
      toast.error(`Could not load invoice #${n}: ${e.message}`);
    } finally {
      setBusy(null);
    }
  };

  const duplicateLast = async () => {
    if (!confirmDiscard()) return;
    setBusy("load");
    try {
      const row = await fetchLatestInvoice();
      if (!row) return toast.error("There are no invoices to copy.");
      const copy = invoiceRowToForm(row);
      load({ ...copy, id: null, invoiceDate: todayISO(), paymentStatus: "pending", amountPaid: "", notes: "" });
      setErrors({});
      handledRef.current = "none";
      setUrl("");
      toast.info(`Copied invoice #${row.id} — it will be saved as a new invoice.`);
    } catch (e) {
      toast.error(`Could not copy the last invoice: ${e.message}`);
    } finally {
      setBusy(null);
    }
  };

  const showHidden = () => {
    const n = suggestions.clearHidden();
    toast.success(n ? `${n} hidden suggestion${n === 1 ? "" : "s"} will show again.` : "No suggestions were hidden.");
  };
  const hiddenItem = { label: `Show hidden suggestions${suggestions.hiddenCount ? ` (${suggestions.hiddenCount})` : ""}`, icon: <Eye />, onClick: showHidden, disabled: !suggestions.hiddenCount };

  const menuItems = [
    { label: "New invoice", icon: <FilePlus2 />, onClick: newInvoice },
    { label: "Edit invoice #…", icon: <Hash />, onClick: () => setShowEdit(true) },
    { label: "Duplicate last invoice", icon: <Copy />, onClick: duplicateLast },
    { label: "Download PDF only", icon: <Download />, onClick: downloadOnly, disabled: !!busy },
    hiddenItem,
  ];

  const actions = (
    <>
      <Button variant="outline" shape="rounded" icon={<FilePlus2 />} onClick={newInvoice}>
        New
      </Button>
      <Button variant="outline" shape="rounded" icon={<Hash />} onClick={() => setShowEdit((s) => !s)} aria-expanded={showEdit}>
        Edit #
      </Button>
      <Button variant="outline" shape="rounded" icon={<Copy />} onClick={duplicateLast} disabled={!!busy}>
        Duplicate last
      </Button>
      <Button variant="outline" shape="rounded" icon={<Download />} onClick={downloadOnly} disabled={!!busy}>
        PDF only
      </Button>
      <Button variant="dark" shape="rounded" icon={<Save />} onClick={() => save({ withPdf: false })} disabled={!!busy} loading={busy === "save"}>
        Save
      </Button>
      <Button variant="primary" shape="rounded" icon={<Download />} onClick={() => save({ withPdf: true })} disabled={!!busy} loading={busy === "pdf"}>
        Save &amp; download PDF
      </Button>
      <ActionsMenu items={[hiddenItem]} label="More" />
    </>
  );

  const mobileActions = (
    <>
      <ActionsMenu items={menuItems} />
      <Button variant="dark" shape="rounded" icon={<Save />} onClick={() => save({ withPdf: false })} disabled={!!busy} loading={busy === "save"} className="flex-1">
        Save
      </Button>
      <Button variant="primary" shape="rounded" icon={<Download />} onClick={() => save({ withPdf: true })} disabled={!!busy} loading={busy === "pdf"} className="flex-[1.4]">
        Save &amp; PDF
      </Button>
    </>
  );

  const status = PAYMENT_STATUSES[form.paymentStatus];
  const meta = (
    <>
      <Badge tone={editing ? "brand" : "neutral"}>
        {editing ? `Editing invoice #${form.id}` : displayNo ? `Next invoice #${displayNo}` : nextNumber === null ? "Number assigned on save" : "Loading number…"}
      </Badge>
      {editing && status && (
        <Badge tone={status.tone} dot>
          {status.label}
        </Badge>
      )}
      {dirty && (
        <Badge tone="warning" dot>
          Unsaved changes
        </Badge>
      )}
      {fromQuotation && !editing && <Badge tone="info">From quotation #{fromQuotation}</Badge>}
      {busy === "load" && <Spinner size="sm" className="text-ink-400" />}
      {suggestions.status === "loading" && <span className="text-xs text-ink-400">Loading suggestions…</span>}
      {suggestions.status === "error" && !suggestions.index && <span className="text-xs text-amber-700">Suggestions unavailable (can&apos;t read past invoices)</span>}
      {suggestions.index && (
        <span className="text-xs text-ink-400">
          {suggestions.index.customers.length} customers · {suggestions.index.items.length} items known
        </span>
      )}
    </>
  );

  const formUI = (
    <>
      {showEdit && (
        <Panel title="Edit an existing invoice" description="Enter its number to load it into the form.">
          <form
            className="flex flex-col gap-2 sm:flex-row sm:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              openInvoice(editNo);
            }}
          >
            <Field label="Invoice number" htmlFor="inv-edit-no" className="flex-1">
              <Input id="inv-edit-no" type="number" min="1" inputMode="numeric" value={editNo} onChange={(e) => setEditNo(e.target.value)} autoFocus placeholder="e.g. 512" />
            </Field>
            <div className="flex gap-2">
              <Button type="submit" variant="dark" shape="rounded" loading={busy === "load"}>
                Load
              </Button>
              <Button variant="ghost" shape="rounded" onClick={() => setShowEdit(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Panel>
      )}

      <Panel title="Invoice details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Invoice number" htmlFor="inv-no" help={editing ? "Numbers can't change; make a new invoice instead." : "Assigned on save (last number + 1)."}>
            <Input id="inv-no" value={displayNo ?? ""} readOnly disabled className="font-semibold tabular-nums" />
          </Field>
          <Field label="Invoice date" htmlFor="inv-date" required error={errors.invoiceDate}>
            <Input id="inv-date" type="date" value={form.invoiceDate} onChange={(e) => setField("invoiceDate", e.target.value)} invalid={!!errors.invoiceDate} />
          </Field>
        </div>
        <div className="mt-4">
          <EventFields form={form} errors={errors} onField={setField} />
        </div>
      </Panel>

      <Panel title="Customer">
        <CustomerFields form={form} errors={errors} onField={setField} searchCustomers={suggestions.searchCustomers} onHideCustomer={suggestions.hideCustomer} />
      </Panel>

      <Panel title="Items" description="Start typing a description to reuse past items with their last rate.">
        <ItemsTable items={form.items} onChange={setItems} searchItems={suggestions.searchItems} onHideItem={suggestions.hideItem} error={errors.items} />
      </Panel>

      <Panel title="Totals">
        <Totals totals={totals} discount={form.discount} onDiscount={(v) => setField("discount", v)} error={errors.discount} className="ml-auto sm:max-w-sm" />
      </Panel>

      <Panel title="Payment" description="Status, amount received and private notes.">
        <PaymentFields form={form} totals={totals} errors={errors} onField={setField} />
      </Panel>
    </>
  );

  return (
    <Workspace
      eyebrow="Billing"
      title={editing ? `Invoice #${form.id}` : "New invoice"}
      meta={meta}
      actions={actions}
      mobileActions={mobileActions}
      form={formUI}
      preview={<InvoicePreview kind="invoice" form={form} number={displayNo} totals={totals} />}
    />
  );
}
