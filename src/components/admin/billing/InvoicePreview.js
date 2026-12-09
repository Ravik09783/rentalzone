"use client";

import { ganesha, paymentQR, stamp } from "@/lib/pdf-assets";
import { cn } from "@/lib/cn";
import {
  BANK_DETAILS,
  BUSINESS,
  INVOICE_TERMS,
  PAYMENT_STATUSES,
  QUOTATION_TERMS,
  formatInvoiceDate,
  numberToWords,
  round2,
  toNumber,
} from "@/lib/invoice";

// An HTML rendering of the PDF so the admin sees what will print while typing.
// Same sections, same order, same numbers (computed by the same functions).
// The invoice PDF's palette is deep blue + gold on white; it is the business's
// established look, so it is kept here on purpose rather than the site tokens.

const n = (v) => (v === "" || Number.isNaN(toNumber(v)) ? "" : round2(toNumber(v)).toLocaleString("en-IN"));
const rs = (v) => "Rs. " + round2(v).toLocaleString("en-IN");
const BLUE = "#1e40af";
const GOLD = "#d4af37";
const PALE = "#f0f4ff";

function Rows({ items, header, headerText = "#fff" }) {
  const rows = items.filter((it) => String(it.description).trim() || it.amount !== "");
  return (
    <table className="w-full border-collapse text-[10px] leading-tight">
      <thead>
        <tr style={{ background: header, color: headerText }}>
          <th className="w-7 py-1.5 text-center font-semibold">S.No</th>
          <th className="py-1.5 pl-1.5 text-left font-semibold">Description</th>
          <th className="w-9 py-1.5 text-center font-semibold">Days</th>
          <th className="w-9 py-1.5 text-center font-semibold">Qty</th>
          <th className="w-14 py-1.5 text-center font-semibold">Rate (Rs.)</th>
          <th className="w-20 py-1.5 pr-1.5 text-right font-semibold">Amount (Rs.)</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && (
          <tr>
            <td colSpan={6} className="py-3 text-center italic text-ink-400">
              Items appear here as you add them
            </td>
          </tr>
        )}
        {rows.map((it, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? PALE : "transparent" }}>
            <td className="py-1.5 text-center">{i + 1}</td>
            <td className="truncate py-1.5 pl-1.5">{it.description}</td>
            <td className="py-1.5 text-center">{it.days}</td>
            <td className="py-1.5 text-center">{it.qty}</td>
            <td className="py-1.5 pr-1 text-right tabular-nums">{n(it.rate)}</td>
            <td className="py-1.5 pr-1.5 text-right tabular-nums">{n(it.amount)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function InvoicePaper({ form, number, totals, className }) {
  const status = form.paymentStatus && form.paymentStatus !== "pending" ? PAYMENT_STATUSES[form.paymentStatus] : null;
  const paid = toNumber(form.amountPaid) || 0;
  return (
    <div className={cn("relative mx-auto w-full bg-white p-[4%] text-black shadow-card", className)} style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
      <div className="border p-[3%]" style={{ borderColor: BLUE }}>
        <div className="h-1" style={{ background: BLUE }} />
        <div className="mt-px h-px" style={{ background: GOLD }} />

        <div className="mt-3 flex flex-col items-center">
          <img src={ganesha} alt="" className="size-16 object-contain" />
          <div className="mt-2 text-base font-bold tracking-wide" style={{ color: BLUE }}>
            {BUSINESS.name}
          </div>
          <div className="mt-0.5 h-px w-28" style={{ background: GOLD }} />
          <div className="mt-1.5 text-[9px]">{BUSINESS.tagline}</div>
        </div>

        <div className="mt-3 flex items-center overflow-hidden rounded text-[8.5px]" style={{ background: PALE }}>
          <div className="w-1 shrink-0 self-stretch" style={{ background: BLUE }} />
          <div className="flex flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-2 py-1.5 leading-tight">
            <span>
              <b>Address:</b> {BUSINESS.address}
            </span>
            <span className="hidden h-3 w-px bg-ink-300 sm:inline-block" />
            <span>
              {BUSINESS.phones.join(" | ")} | {BUSINESS.email}
            </span>
          </div>
        </div>

        <div className="mt-2 h-px" style={{ background: GOLD }} />
        <div className="mt-px h-1" style={{ background: BLUE }} />

        <div className="mt-3 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded px-4 py-1 text-[10px] font-bold text-white" style={{ background: BLUE }}>
              INVOICE
            </span>
            {status && (
              <span
                className="rounded border px-2 py-0.5 text-[8px] font-bold uppercase"
                style={{
                  color: { paid: "#16803d", partial: "#b45309", cancelled: "#646464" }[form.paymentStatus],
                  borderColor: "currentColor",
                }}
              >
                {status.label}
              </span>
            )}
          </div>
          <div className="grid grid-cols-[auto_auto] gap-x-3 text-[9.5px]">
            <b>Invoice No.:</b>
            <b>{number ?? "—"}</b>
            <b>Invoice Date:</b>
            <span>{formatInvoiceDate(form.invoiceDate)}</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-[9.5px]">
          <div className="min-h-[88px] rounded p-2.5" style={{ background: PALE }}>
            <div className="text-[8px] font-bold" style={{ color: BLUE }}>
              BILLED TO
            </div>
            <div className="mt-1.5 text-[10px] font-bold">{form.customerName || <span className="text-ink-400">Customer name</span>}</div>
            <div className="mt-1 whitespace-pre-line leading-snug">{form.customerAddress}</div>
            <div className="mt-1">Mob: {form.customerPhone}</div>
          </div>
          <div className="min-h-[88px] rounded p-2.5" style={{ background: PALE }}>
            <div className="text-[8px] font-bold" style={{ color: BLUE }}>
              EVENT DETAILS
            </div>
            <div className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1.5">
              <b>Event Date:</b>
              <span>{formatInvoiceDate(form.eventDate)}</span>
              <b>Venue:</b>
              <span className="leading-snug">{form.eventVenue}</span>
            </div>
          </div>
        </div>

        <div className="mt-3">
          <Rows items={form.items} header={BLUE} />
        </div>

        {totals.discount > 0 && (
          <div className="mt-1.5 grid grid-cols-[1fr_auto_5rem] gap-x-3 pr-1.5 text-right text-[9.5px] tabular-nums">
            <span />
            <span>Subtotal</span>
            <span>{rs(totals.subtotal)}</span>
            <span />
            <span>Discount</span>
            <span>- {rs(totals.discount)}</span>
          </div>
        )}
        <div className="mt-1.5 flex items-center justify-end gap-6 rounded-sm px-3 py-1.5 text-[11px] font-bold text-white" style={{ background: BLUE }}>
          <span>TOTAL</span>
          <span className="tabular-nums">{rs(totals.total)}</span>
        </div>
        <div className="mt-1.5 flex gap-2 px-2 py-1.5 text-[9px]" style={{ background: PALE }}>
          <b>Amount in Words:</b>
          <span>{numberToWords(totals.total)}</span>
        </div>
        {form.paymentStatus === "partial" && paid > 0 && (
          <div className="mt-1.5 grid grid-cols-[1fr_auto_5rem] gap-x-3 pr-1.5 text-right text-[9.5px] tabular-nums">
            <span />
            <span>Received</span>
            <span>{rs(paid)}</span>
            <span />
            <b>Balance due</b>
            <b>{rs(totals.total - paid)}</b>
          </div>
        )}

        <div className="mt-6 grid grid-cols-[1fr_auto] gap-4 text-[8px]">
          <div>
            <div className="text-[9px] font-bold">Terms &amp; Conditions</div>
            <ul className="mt-1 space-y-0.5">
              {INVOICE_TERMS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-end gap-3">
            <div className="text-[8.5px] leading-relaxed">
              <b>Bank Details</b>
              <br />
              Bank: {BANK_DETAILS.bankName}
              <br />
              A/c No: {BANK_DETAILS.accountNumber}
              <br />
              IFSC: {BANK_DETAILS.ifscCode}
            </div>
            <div className="text-center text-[8px] font-bold">
              Scan to Pay
              <img src={paymentQR} alt="Payment QR" className="mt-0.5 size-16" />
            </div>
          </div>
        </div>
        <div className="mt-2 flex flex-col items-end">
          <img src={stamp} alt="Stamp" className="h-12 w-24 object-contain" />
          <div className="text-[8px]">Authorised Signatory</div>
        </div>
      </div>
    </div>
  );
}

export function QuotationPaper({ form, number, totals, className }) {
  return (
    <div className={cn("relative mx-auto w-full overflow-hidden bg-white p-[6%] text-[10px] text-black shadow-card", className)} style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="-rotate-45 select-none text-5xl font-bold" style={{ color: "#e6e6e6" }}>
          QUOTATION
        </span>
      </div>
      <div className="relative">
        <div className="flex items-start justify-between">
          <b className="text-[11px]">Quotation</b>
          <img src={ganesha} alt="" className="size-14 object-contain" />
          <div className="text-right">
            <b>Mob</b> 7888915584
            <br />
            7986584344
          </div>
        </div>
        <div className="mt-1 text-center text-base font-bold" style={{ fontFamily: "Times New Roman, serif" }}>
          {BUSINESS.name}
        </div>
        <div className="mt-2 space-y-0.5">
          <div>
            <b>Deals in :</b> Audio / Visual For Events/Conferences/ Exhibitions/Seminars
          </div>
          <div>All Electrical Accessories Retail Trade</div>
          <div>
            <b>Address:</b> Shop No. - 3 Jarnail Enclave Zirakpur Bhabat Road Mohali -140603
          </div>
          <div>
            <b>Email ID:</b> {BUSINESS.email}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <div>
              <b>Event Date:</b> {formatInvoiceDate(form.eventDate)}
            </div>
            <div>
              <b>Event Venue:</b> {form.eventVenue}
            </div>
            <div>
              <b>Quotation No.:</b> {number}
            </div>
            <div>
              <b>Quotation Date:</b> {formatInvoiceDate(form.quotationDate ?? form.invoiceDate)}
            </div>
            {form.validUntil && (
              <div>
                <b>Valid Until:</b> {formatInvoiceDate(form.validUntil)}
              </div>
            )}
          </div>
          <div className="space-y-1.5 self-end">
            <div>M/s {form.customerName || <span className="text-ink-400">Customer name</span>}</div>
            <div className="truncate">Address: {form.customerAddress}</div>
            <div>Phone Number: {form.customerPhone}</div>
          </div>
        </div>
        <div className="mt-3 border-b border-black [&_thead_tr]:border-b [&_thead_tr]:border-black">
          <Rows items={form.items} header="transparent" headerText="#000" />
        </div>
        <div className="mt-1.5 grid grid-cols-[1fr_auto_5rem] gap-x-3 pr-1.5 text-right tabular-nums">
          {totals.discount > 0 && (
            <>
              <span />
              <span>Subtotal</span>
              <span>{totals.subtotal.toLocaleString("en-IN")}</span>
              <span />
              <span>Discount</span>
              <span>- {totals.discount.toLocaleString("en-IN")}</span>
            </>
          )}
          <span />
          <b>Total</b>
          <b>{totals.total.toLocaleString("en-IN")}</b>
        </div>
        <div className="mt-2">
          <b>Rupees in words:</b> {numberToWords(totals.total)}
        </div>
        <div className="mt-4">
          <b>Terms &amp; Conditions:</b>
          <ul className="mt-1 space-y-0.5 text-[8px]">
            {QUOTATION_TERMS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <span>E. &amp; O. E.</span>
          <img src={stamp} alt="Stamp" className="h-14 w-24 object-contain" />
        </div>
      </div>
    </div>
  );
}

export default function InvoicePreview({ kind = "invoice", form, number, totals, className }) {
  const Paper = kind === "quotation" ? QuotationPaper : InvoicePaper;
  return (
    <div className={cn("rounded-2xl bg-ink-100 p-3 sm:p-4", className)}>
      <Paper form={form} number={number} totals={totals} className="rounded-sm" />
    </div>
  );
}
