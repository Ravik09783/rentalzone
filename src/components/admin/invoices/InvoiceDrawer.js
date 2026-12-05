"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Button, Divider } from "@/components/ui";
import { cn } from "@/lib/cn";
import RowActions from "./RowActions";
import { StatusBadge } from "./InvoiceList";
import { balanceDue, formatDate, formatDateTime, formatINR, hasPaymentColumns, itemAmount, itemsTotal, safeItems, toNumber } from "./utils";

function Row({ label, children, className }) {
  return (
    <div className={cn("grid grid-cols-[7.5rem_1fr] gap-3 py-2 text-sm", className)}>
      <dt className="text-ink-500">{label}</dt>
      <dd className="min-w-0 break-words text-ink-900">{children ?? <span className="text-ink-400">—</span>}</dd>
    </div>
  );
}

export default function InvoiceDrawer({ invoice, onClose, onMarkPaid }) {
  const panel = useRef(null);
  const open = Boolean(invoice);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!invoice) return null;
  const items = safeItems(invoice);
  const subtotal = itemsTotal(invoice);
  const total = toNumber(invoice.amount);
  const withPayment = hasPaymentColumns(invoice);
  const due = balanceDue(invoice);

  return (
    <div className="fixed inset-0 z-40" role="presentation">
      <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <aside
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="invoice-drawer-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-white shadow-card-hover outline-none sm:rounded-l-3xl"
      >
        <header className="flex items-start gap-3 border-b border-ink-100 px-5 py-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="invoice-drawer-title" className="text-lg">
                Invoice #{invoice.id}
              </h2>
              <StatusBadge invoice={invoice} />
            </div>
            <p className="mt-0.5 text-sm text-ink-500">
              {formatDate(invoice.invoice_date, { long: true })} · {invoice.customer_name || "Unnamed customer"}
            </p>
          </div>
          <Button variant="ghost" size="sm" shape="rounded" iconOnly icon={<X />} onClick={onClose}>
            Close
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          <div className="rounded-2xl bg-ink-50 p-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-ink-500">Invoice total</p>
                <p className="mt-0.5 text-2xl font-semibold tracking-tight text-ink-950">{formatINR(total)}</p>
              </div>
              {withPayment && (
                <div className="text-right">
                  <p className="text-xs font-medium text-ink-500">{due > 0 ? "Balance due" : "Paid"}</p>
                  <p className={cn("mt-0.5 text-lg font-semibold tabular-nums", due > 0 ? "text-brand-700" : "text-emerald-700")}>
                    {formatINR(due > 0 ? due : toNumber(invoice.amount_paid) || total)}
                  </p>
                </div>
              )}
            </div>
          </div>

          <RowActions invoice={invoice} onMarkPaid={onMarkPaid} size="sm" labels className="mt-4 flex-wrap" />

          <Divider className="my-4" />

          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500">Customer</h3>
          <dl className="mt-1 divide-y divide-ink-100">
            <Row label="Name">{invoice.customer_name}</Row>
            <Row label="Phone">
              {invoice.customer_phone ? (
                <a href={`tel:${String(invoice.customer_phone).replace(/[^\d+]/g, "")}`} className="font-medium text-brand-700 hover:underline">
                  {invoice.customer_phone}
                </a>
              ) : null}
            </Row>
            <Row label="Address">{invoice.customer_address}</Row>
          </dl>

          <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-500">Event</h3>
          <dl className="mt-1 divide-y divide-ink-100">
            <Row label="Event date">{invoice.event_date ? formatDate(invoice.event_date, { long: true }) : null}</Row>
            <Row label="Venue">{invoice.event_venue}</Row>
          </dl>

          <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-500">Items</h3>
          {items.length === 0 ? (
            <p className="mt-2 rounded-xl border border-dashed border-ink-200 px-4 py-6 text-center text-sm text-ink-500">No line items on this invoice.</p>
          ) : (
            <div className="mt-2 overflow-x-auto rounded-xl border border-ink-100">
              <table className="w-full min-w-[420px] text-sm">
                <thead className="bg-ink-50 text-xs uppercase tracking-wider text-ink-500">
                  <tr>
                    <th scope="col" className="px-3 py-2 text-left font-semibold">
                      Description
                    </th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">
                      Qty
                    </th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">
                      Days
                    </th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">
                      Rate
                    </th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {items.map((item, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2 text-ink-900">{item?.description || <span className="text-ink-400">—</span>}</td>
                      <td className="px-3 py-2 text-right tabular-nums text-ink-700">{toNumber(item?.qty) || "—"}</td>
                      <td className="px-3 py-2 text-right tabular-nums text-ink-700">{toNumber(item?.days) || "—"}</td>
                      <td className="px-3 py-2 text-right tabular-nums text-ink-700">{formatINR(item?.rate)}</td>
                      <td className="px-3 py-2 text-right font-medium tabular-nums text-ink-900">{formatINR(itemAmount(item))}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-ink-50 text-sm">
                  <tr>
                    <td colSpan={4} className="px-3 py-2 text-right text-ink-500">
                      Items total
                    </td>
                    <td className="px-3 py-2 text-right font-medium tabular-nums text-ink-900">{formatINR(subtotal)}</td>
                  </tr>
                  {Math.abs(subtotal - total) >= 1 && (
                    <tr>
                      <td colSpan={4} className="px-3 py-2 text-right text-ink-500">
                        {subtotal > total ? "Discount / adjustment" : "Extra charges"}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums text-ink-900">{formatINR(total - subtotal)}</td>
                    </tr>
                  )}
                  <tr className="border-t border-ink-200">
                    <td colSpan={4} className="px-3 py-2 text-right font-semibold text-ink-900">
                      Invoice total
                    </td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums text-ink-950">{formatINR(total)}</td>
                  </tr>
                  {withPayment && (
                    <>
                      <tr>
                        <td colSpan={4} className="px-3 py-2 text-right text-ink-500">
                          Amount paid
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-ink-900">{formatINR(invoice.amount_paid)}</td>
                      </tr>
                      <tr>
                        <td colSpan={4} className="px-3 py-2 text-right text-ink-500">
                          Balance due
                        </td>
                        <td className={cn("px-3 py-2 text-right font-semibold tabular-nums", due > 0 ? "text-brand-700" : "text-ink-900")}>{formatINR(due)}</td>
                      </tr>
                    </>
                  )}
                </tfoot>
              </table>
            </div>
          )}

          {withPayment && (
            <>
              <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-500">Notes</h3>
              <p className={cn("mt-2 whitespace-pre-wrap text-sm", invoice.notes ? "text-ink-800" : "text-ink-400")}>{invoice.notes || "No notes."}</p>
            </>
          )}

          <Divider className="my-4" />
          <dl className="divide-y divide-ink-100 text-xs">
            <Row label="Created" className="text-xs">
              {formatDateTime(invoice.created_at)}
            </Row>
            <Row label="Last updated" className="text-xs">
              {formatDateTime(invoice.updated_at)}
            </Row>
          </dl>
        </div>
      </aside>
    </div>
  );
}
