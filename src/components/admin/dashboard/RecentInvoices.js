import Link from "next/link";
import { ArrowRight, ReceiptText } from "lucide-react";
import { Badge, EmptyState, buttonClasses } from "@/components/ui";
import DataTable, { Th, Td, rowClasses } from "@/components/admin/shell/DataTable";
import { SectionTitle } from "@/components/admin/shell/AdminPage";
import { formatDateOnly, formatINR, initials, toNumber } from "@/components/admin/shell/format";

const PAYMENT_TONES = { paid: "success", partial: "warning", pending: "danger", cancelled: "neutral" };

export function PaymentBadge({ invoice }) {
  const status = invoice.payment_status;
  if (!status) return null;
  const due = toNumber(invoice.amount) - toNumber(invoice.amount_paid);
  const label = status === "partial" && due > 0 ? `${formatINR(due)} due` : status[0].toUpperCase() + status.slice(1);
  return <Badge tone={PAYMENT_TONES[status] ?? "neutral"}>{label}</Badge>;
}

export default function RecentInvoices({ invoices, error }) {
  return (
    <section aria-labelledby="recent-invoices">
      <SectionTitle
        title={<span id="recent-invoices">Recent invoices</span>}
        action={
          <Link href="/admin/invoices" className={buttonClasses({ variant: "ghost", size: "xs", shape: "rounded" })}>
            All invoices <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      />
      {error ? (
        <p className="break-words rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">Invoices couldn&apos;t be loaded: {error}</p>
      ) : invoices.length === 0 ? (
        <EmptyState
          icon={<ReceiptText />}
          title="No invoices yet"
          description="Your latest invoices will show up here."
          action={
            <Link href="/admin/billing" className={buttonClasses({ size: "sm", shape: "rounded" })}>
              New invoice
            </Link>
          }
          className="bg-white py-10"
        />
      ) : (
        <DataTable>
          <thead>
            <tr>
              <Th>Customer</Th>
              <Th className="hidden md:table-cell">Event</Th>
              <Th align="right">Amount</Th>
              <Th className="hidden sm:table-cell">Status</Th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className={rowClasses}>
                <Td>
                  <Link href={`/admin/billing?invoice=${inv.id}`} className="group flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink-100 text-xs font-bold text-ink-700">{initials(inv.customer_name)}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-ink-950 group-hover:text-brand-600">{inv.customer_name || "Unnamed customer"}</span>
                      <span className="block text-xs text-ink-500">
                        #{inv.id} · {formatDateOnly(inv.invoice_date || inv.created_at)}
                      </span>
                    </span>
                  </Link>
                </Td>
                <Td className="hidden max-w-[16rem] md:table-cell">
                  <span className="block truncate">{inv.event_venue || "—"}</span>
                  <span className="block text-xs text-ink-500">{inv.event_date ? formatDateOnly(inv.event_date) : ""}</span>
                </Td>
                <Td align="right" className="font-semibold text-ink-950">
                  {formatINR(inv.amount)}
                </Td>
                <Td className="hidden sm:table-cell">
                  <PaymentBadge invoice={inv} />
                </Td>
              </tr>
            ))}
          </tbody>
        </DataTable>
      )}
    </section>
  );
}
