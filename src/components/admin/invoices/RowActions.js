"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { BadgeCheck, FileDown, MessageCircle, Pencil } from "lucide-react";
import { Button, Input, Select, toWhatsApp } from "@/components/ui";
import { cn } from "@/lib/cn";
import { updatePayment } from "./data";
import { MIGRATION_HINT, STATUS, STATUS_KEYS, formatINR, isMissingColumnError, toNumber, whatsappText } from "./utils";

export async function downloadPdf(invoice) {
  try {
    // jspdf and the PDF assets are heavy and browser-only: load them on demand.
    const { downloadInvoicePdf } = await import("@/lib/invoice");
    await downloadInvoicePdf(invoice);
  } catch (error) {
    toast.error(`Could not build the PDF: ${error?.message ?? "unknown error"}`);
  }
}

export const editHref = (invoice) => `/admin/billing?invoice=${encodeURIComponent(invoice.id)}`;

/* ---------- payment popover ---------- */

const WIDTH = 296;

function placement(rect) {
  if (!rect || typeof window === "undefined") return { top: 80, left: 16 };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const left = Math.max(8, Math.min(rect.right - WIDTH, vw - WIDTH - 8));
  const below = rect.bottom + 8;
  const estimatedHeight = 260;
  const top = below + estimatedHeight > vh ? Math.max(8, rect.top - estimatedHeight - 8) : below;
  return { top, left };
}

export function PaymentPopover({ invoice, anchorRect, onClose, onSaved }) {
  const initialStatus = STATUS[invoice.payment_status] ? invoice.payment_status : "paid";
  const [status, setStatus] = useState(initialStatus === "pending" ? "paid" : initialStatus);
  const [paid, setPaid] = useState(() => {
    if (invoice.payment_status === "partial") return String(toNumber(invoice.amount_paid));
    return String(toNumber(invoice.amount));
  });
  const [saving, setSaving] = useState(false);
  const ref = useRef(null);
  const ids = { status: useId(), paid: useId() };
  const pos = placement(anchorRect);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [onClose]);

  const pickStatus = (next) => {
    setStatus(next);
    if (next === "paid") setPaid(String(toNumber(invoice.amount)));
    if (next === "pending" || next === "cancelled") setPaid("0");
  };

  const amountPaid = Math.max(0, toNumber(paid));
  const total = toNumber(invoice.amount);
  const invalid = status === "partial" && (amountPaid <= 0 || amountPaid >= total);

  const save = async (e) => {
    e.preventDefault();
    if (invalid) return;
    setSaving(true);
    try {
      const row = await updatePayment(invoice.id, { payment_status: status, amount_paid: amountPaid });
      toast.success(`Invoice #${invoice.id} marked ${STATUS[status].label.toLowerCase()}`);
      onSaved(row ?? { ...invoice, payment_status: status, amount_paid: amountPaid });
      onClose();
    } catch (error) {
      toast.error(isMissingColumnError(error) ? MIGRATION_HINT : `Could not update invoice #${invoice.id}: ${error?.message ?? "unknown error"}`, {
        autoClose: isMissingColumnError(error) ? 8000 : 4000,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      ref={ref}
      onSubmit={save}
      role="dialog"
      aria-label={`Payment for invoice #${invoice.id}`}
      style={{ top: pos.top, left: pos.left, width: WIDTH }}
      className="fixed z-50 rounded-2xl border border-ink-100 bg-white p-4 text-left shadow-card-hover"
      onClick={(e) => e.stopPropagation()}
    >
      <p className="text-sm font-semibold text-ink-950">Payment for #{invoice.id}</p>
      <p className="mt-0.5 text-xs text-ink-500">Total {formatINR(total)}</p>
      <div className="mt-3 space-y-3">
        <div>
          <label htmlFor={ids.status} className="mb-1 block text-xs font-medium text-ink-600">
            Status
          </label>
          <Select id={ids.status} size="sm" value={status} onChange={(e) => pickStatus(e.target.value)}>
            {STATUS_KEYS.map((key) => (
              <option key={key} value={key}>
                {STATUS[key].label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <label htmlFor={ids.paid} className="mb-1 block text-xs font-medium text-ink-600">
            Amount paid (₹)
          </label>
          <Input
            id={ids.paid}
            type="number"
            size="sm"
            min="0"
            step="1"
            inputMode="numeric"
            value={paid}
            invalid={invalid}
            onChange={(e) => setPaid(e.target.value)}
            disabled={status === "pending" || status === "cancelled"}
          />
          <p className={cn("mt-1 text-xs", invalid ? "text-red-600" : "text-ink-500")}>
            {invalid
              ? "A partial payment must be more than ₹0 and less than the total."
              : status === "partial"
                ? `Balance ${formatINR(Math.max(0, total - amountPaid))}`
                : status === "paid"
                  ? "Fully settled."
                  : "No payment recorded."}
          </p>
        </div>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" shape="rounded" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="sm" shape="rounded" loading={saving} disabled={invalid}>
          Save
        </Button>
      </div>
    </form>
  );
}

/* ---------- the action cluster ---------- */

export default function RowActions({ invoice, onMarkPaid, size = "xs", labels = false, className }) {
  const wa = toWhatsApp(invoice.customer_phone, whatsappText(invoice));
  const common = { size, shape: "rounded", iconOnly: !labels };
  const stop = (e) => e.stopPropagation();

  return (
    <div className={cn("flex items-center gap-1", className)} onClick={stop} onKeyDown={stop}>
      <Button {...common} variant="ghost" icon={<FileDown />} title="Download PDF" onClick={() => downloadPdf(invoice)}>
        {labels ? "PDF" : "Download PDF"}
      </Button>
      <Link
        href={editHref(invoice)}
        title="Edit in billing"
        className={cn(
          "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl font-semibold text-ink-700 transition hover:bg-ink-100 hover:text-ink-950 [&_svg]:size-[1.15em]",
          size === "xs" ? "h-8 text-xs" : "h-9 text-sm",
          labels ? (size === "xs" ? "px-3" : "px-3.5") : size === "xs" ? "w-8" : "w-9"
        )}
      >
        <Pencil aria-hidden="true" />
        {labels ? "Edit" : <span className="sr-only">Edit</span>}
      </Link>
      <Button
        {...common}
        variant="ghost"
        icon={<BadgeCheck />}
        title={invoice.payment_status === "paid" ? "Change payment" : "Mark paid / partial"}
        className={invoice.payment_status === "paid" ? "text-emerald-700 hover:text-emerald-800" : undefined}
        onClick={(e) => onMarkPaid(invoice, e.currentTarget.getBoundingClientRect())}
      >
        {labels ? (invoice.payment_status === "paid" ? "Payment" : "Mark paid") : "Mark paid / partial"}
      </Button>
      {wa ? (
        <Button {...common} variant="ghost" href={wa} icon={<MessageCircle />} title="WhatsApp the customer" className="text-[#128C7E] hover:text-[#0d6b60]">
          {labels ? "WhatsApp" : "WhatsApp customer"}
        </Button>
      ) : (
        <Button {...common} variant="ghost" icon={<MessageCircle />} title="No phone number" disabled>
          {labels ? "WhatsApp" : "WhatsApp customer (no phone)"}
        </Button>
      )}
    </div>
  );
}
