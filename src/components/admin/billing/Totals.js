"use client";

import { Field, Input, Select, Textarea } from "@/components/ui";
import { cn } from "@/lib/cn";
import { PAYMENT_STATUSES, numberToWords, round2, toNumber } from "@/lib/invoice";

const money = (n) => "₹" + round2(n).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

// Subtotal → optional discount → grand total, with the amount in words.
export default function Totals({ totals, discount, onDiscount, error, idPrefix = "inv", className }) {
  return (
    <div className={cn("rounded-xl border border-ink-100 bg-ink-50/60 p-4", className)}>
      <dl className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-ink-600">Subtotal</dt>
          <dd className="font-medium tabular-nums text-ink-900">{money(totals.subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-ink-600">
            <label htmlFor={`${idPrefix}-discount`}>Discount (₹)</label>
          </dt>
          <dd className="w-32">
            <Input
              id={`${idPrefix}-discount`}
              size="sm"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={discount ?? ""}
              onChange={(e) => onDiscount(e.target.value)}
              className="text-right tabular-nums"
              placeholder="0"
              invalid={!!error}
            />
          </dd>
        </div>
        {error && (
          <p className="text-right text-xs font-medium text-red-600" role="alert">
            {error}
          </p>
        )}
        <div className="flex items-center justify-between border-t border-ink-200 pt-2">
          <dt className="font-semibold text-ink-900">Grand total</dt>
          <dd className="font-display text-xl font-bold tabular-nums text-ink-950">{money(totals.total)}</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs italic leading-snug text-ink-500">{numberToWords(totals.total)}</p>
    </div>
  );
}

// Payment status, amount received and private notes (columns from migration 003).
export function PaymentFields({ form, totals, errors = {}, onField, idPrefix = "inv", className }) {
  const partial = form.paymentStatus === "partial";
  const paid = toNumber(form.amountPaid) || 0;
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      <Field label="Payment status" htmlFor={`${idPrefix}-status`}>
        <Select id={`${idPrefix}-status`} value={form.paymentStatus} onChange={(e) => onField("paymentStatus", e.target.value)}>
          {Object.entries(PAYMENT_STATUSES).map(([value, s]) => (
            <option key={value} value={value}>
              {s.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field
        label="Amount received (₹)"
        htmlFor={`${idPrefix}-paid`}
        error={errors.amountPaid}
        help={!errors.amountPaid && partial && paid > 0 && paid < totals.total ? `Balance due ${money(totals.total - paid)}` : undefined}
      >
        <Input
          id={`${idPrefix}-paid`}
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={form.paymentStatus === "paid" ? totals.total : form.amountPaid ?? ""}
          onChange={(e) => onField("amountPaid", e.target.value)}
          disabled={!partial}
          invalid={!!errors.amountPaid}
          className="tabular-nums"
          placeholder={partial ? "0" : form.paymentStatus === "paid" ? "" : "—"}
        />
      </Field>
      <Field label="Notes (private)" htmlFor={`${idPrefix}-notes`} className="sm:col-span-2" help="Not printed on the PDF.">
        <Textarea id={`${idPrefix}-notes`} rows={2} value={form.notes} onChange={(e) => onField("notes", e.target.value)} placeholder="Deposit taken, delivery time, who to call…" />
      </Field>
    </div>
  );
}
