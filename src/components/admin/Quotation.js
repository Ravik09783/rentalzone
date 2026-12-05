"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ArrowRight, Download, FilePlus2 } from "lucide-react";
import { Badge, Button, Field, Input } from "@/components/ui";
import { emptyInvoiceForm, generateQuotationPDF, validateInvoiceForm } from "@/lib/invoice";
import ActionsMenu from "./billing/ActionsMenu";
import CustomerFields, { EventFields } from "./billing/CustomerFields";
import InvoicePreview from "./billing/InvoicePreview";
import ItemsTable from "./billing/ItemsTable";
import Totals from "./billing/Totals";
import Workspace, { Panel } from "./billing/Workspace";
import { useSuggestions } from "./billing/suggestions";
import useDocumentForm, { useUnsavedWarning, writeHandoff } from "./billing/useDocumentForm";

// Quotations aren't stored: the admin fills the form, downloads the PDF and
// can carry the same data into a new invoice.
const defaultNumber = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `Q${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
};

export default function Quotation() {
  const router = useRouter();
  const f = useDocumentForm();
  const { form, totals, dirty, setField, setItems, load } = f;
  const [number, setNumber] = useState(defaultNumber);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const suggestions = useSuggestions();

  useUnsavedWarning(dirty);

  const validate = () => {
    const errs = validateInvoiceForm({ ...form, paymentStatus: "pending" });
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error(Object.values(errs)[0]);
      return false;
    }
    return true;
  };

  const download = () => {
    if (busy || !validate()) return;
    setBusy(true);
    try {
      const doc = generateQuotationPDF({
        items: form.items,
        eventDate: form.eventDate,
        eventVenue: form.eventVenue,
        quotationNo: number,
        quotationDate: form.invoiceDate,
        customerName: form.customerName,
        customerAddress: form.customerAddress,
        customerPhone: form.customerPhone,
        discount: form.discount,
      });
      if (doc) {
        toast.success("Quotation PDF downloaded.");
        f.markClean();
      }
    } catch (e) {
      console.error(e);
      toast.error(`Could not make the PDF: ${e.message}`);
    } finally {
      setBusy(false);
    }
  };

  const convert = () => {
    if (!validate()) return;
    writeHandoff({ ...form, id: null, notes: `From quotation ${number}` });
    f.markClean();
    router.push("/admin/billing");
  };

  const reset = () => {
    if (dirty && !window.confirm("You have unsaved changes. Discard them?")) return;
    load(emptyInvoiceForm());
    setNumber(defaultNumber());
    setErrors({});
  };

  const actions = (
    <>
      <Button variant="outline" shape="rounded" icon={<FilePlus2 />} onClick={reset}>
        New
      </Button>
      <Button variant="dark" shape="rounded" iconRight={<ArrowRight />} onClick={convert}>
        Convert to invoice
      </Button>
      <Button variant="primary" shape="rounded" icon={<Download />} onClick={download} loading={busy}>
        Download quotation PDF
      </Button>
    </>
  );

  const mobileActions = (
    <>
      <ActionsMenu items={[{ label: "New quotation", icon: <FilePlus2 />, onClick: reset }]} />
      <Button variant="dark" shape="rounded" iconRight={<ArrowRight />} onClick={convert} className="flex-1">
        To invoice
      </Button>
      <Button variant="primary" shape="rounded" icon={<Download />} onClick={download} loading={busy} className="flex-[1.3]">
        PDF
      </Button>
    </>
  );

  const meta = (
    <>
      <Badge tone="neutral">Not stored — download the PDF or convert it</Badge>
      {dirty && (
        <Badge tone="warning" dot>
          Unsaved changes
        </Badge>
      )}
    </>
  );

  const formUI = (
    <>
      <Panel title="Quotation details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Quotation number" htmlFor="q-no" help="Any reference you like.">
            <Input id="q-no" value={number} onChange={(e) => setNumber(e.target.value)} />
          </Field>
          <Field label="Quotation date" htmlFor="q-date" required error={errors.invoiceDate}>
            <Input id="q-date" type="date" value={form.invoiceDate} onChange={(e) => setField("invoiceDate", e.target.value)} invalid={!!errors.invoiceDate} />
          </Field>
        </div>
        <div className="mt-4">
          <EventFields form={form} errors={errors} onField={setField} idPrefix="q" />
        </div>
      </Panel>

      <Panel title="Customer">
        <CustomerFields form={form} errors={errors} onField={setField} searchCustomers={suggestions.searchCustomers} idPrefix="q" />
      </Panel>

      <Panel title="Items" description="Start typing a description to reuse past items with their last rate.">
        <ItemsTable items={form.items} onChange={setItems} searchItems={suggestions.searchItems} error={errors.items} idPrefix="q" />
      </Panel>

      <Panel title="Totals">
        <Totals totals={totals} discount={form.discount} onDiscount={(v) => setField("discount", v)} error={errors.discount} idPrefix="q" />
      </Panel>
    </>
  );

  return (
    <Workspace
      eyebrow="Billing"
      title="Quotation"
      meta={meta}
      actions={actions}
      mobileActions={mobileActions}
      form={formUI}
      preview={<InvoicePreview kind="quotation" form={form} number={number} totals={totals} />}
    />
  );
}
