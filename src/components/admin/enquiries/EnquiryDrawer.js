"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Phone, Mail, MapPin, Calendar, X, Trash2, FilePlus2, Save, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, Field, Select, Textarea, buttonClasses, toTel, toWhatsApp } from "@/components/ui";
import { cn } from "@/lib/cn";
import { ENQUIRY_STATUSES, formatPhone } from "@/lib/enquiries";
import { updateEnquiry, deleteEnquiry } from "@/app/admin/actions";
import { formatDateOnly, formatDateTime, formatINR, initials, toNumber } from "@/components/admin/shell/format";
import { SourceBadge, StatusBadge, normaliseItems, greeting } from "./enquiry-utils";

// Indian mobile numbers are stored as typed; WhatsApp needs the country code.
const whatsAppNumber = (phone) => {
  const digits = String(phone ?? "").replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
};

function Detail({ icon: Icon, label, children }) {
  if (!children) return null;
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 size-4 shrink-0 text-ink-400" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">{label}</p>
        <div className="text-sm text-ink-900">{children}</div>
      </div>
    </div>
  );
}

function DrawerBody({ enquiry, onClose }) {
  const router = useRouter();
  const [status, setStatus] = useState(enquiry.status ?? "new");
  const [notes, setNotes] = useState(enquiry.notes ?? "");
  const [saving, startSaving] = useTransition();
  const [deleting, startDeleting] = useTransition();
  const dirty = status !== (enquiry.status ?? "new") || notes.trim() !== (enquiry.notes ?? "").trim();
  const items = normaliseItems(enquiry.items);
  const itemsTotal = items.reduce((sum, it) => sum + toNumber(it.price) * (toNumber(it.qty) || 1) * (toNumber(it.days) || 1), 0);

  const save = () =>
    startSaving(async () => {
      const result = await updateEnquiry(enquiry.id, { status, notes });
      if (result.ok) {
        toast.success("Enquiry updated.");
        router.refresh();
      } else {
        toast.error(`Not saved: ${result.error}`, { autoClose: 8000 });
      }
    });

  const remove = () => {
    if (!window.confirm(`Delete the enquiry from ${enquiry.name || "this customer"}? This can't be undone.`)) return;
    startDeleting(async () => {
      const result = await deleteEnquiry(enquiry.id);
      if (result.ok) {
        toast.success("Enquiry deleted.");
        onClose();
        router.refresh();
      } else {
        toast.error(`Not deleted: ${result.error}`, { autoClose: 8000 });
      }
    });
  };

  return (
    <>
      <header className="flex items-start gap-3 border-b border-ink-100 px-5 py-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink-950 text-sm font-bold text-white">{initials(enquiry.name)}</span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-bold text-ink-950">{enquiry.name || "Unnamed"}</h2>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-500">
            <span>#{enquiry.id}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDateTime(enquiry.created_at)}</span>
            <SourceBadge source={enquiry.source} />
            <StatusBadge status={enquiry.status} />
          </p>
        </div>
        <button type="button" onClick={onClose} className="-mr-2 flex size-9 shrink-0 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 hover:text-ink-900" aria-label="Close">
          <X className="size-5" aria-hidden="true" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {/* Primary actions */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Button href={toTel(enquiry.phone)} variant="dark" size="sm" shape="rounded" icon={<Phone />}>
            Call
          </Button>
          <Button href={toWhatsApp(whatsAppNumber(enquiry.phone), greeting(enquiry))} variant="whatsapp" size="sm" shape="rounded" icon={<FaWhatsapp />}>
            WhatsApp
          </Button>
          <Button href={enquiry.email ? `mailto:${enquiry.email}` : undefined} variant="outline" size="sm" shape="rounded" icon={<Mail />} disabled={!enquiry.email} className={cn(!enquiry.email && "pointer-events-none opacity-50")}>
            Email
          </Button>
          <Link href={`/admin/billing?enquiry=${enquiry.id}`} className={buttonClasses({ variant: "primary", size: "sm", shape: "rounded" })}>
            <FilePlus2 className="size-4" aria-hidden="true" /> Invoice
          </Link>
        </div>

        {/* Facts */}
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <Detail icon={Phone} label="Phone">
            <a href={toTel(enquiry.phone)} className="tabular-nums hover:text-brand-600">
              {formatPhone(enquiry.phone)}
            </a>
          </Detail>
          <Detail icon={Mail} label="Email">
            {enquiry.email && (
              <a href={`mailto:${enquiry.email}`} className="break-all hover:text-brand-600">
                {enquiry.email}
              </a>
            )}
          </Detail>
          <Detail icon={Calendar} label="Event">
            {(enquiry.event_type || enquiry.event_date) && (
              <>
                {enquiry.event_type}
                {enquiry.event_type && enquiry.event_date ? " · " : ""}
                {enquiry.event_date ? formatDateOnly(enquiry.event_date) : ""}
              </>
            )}
          </Detail>
          <Detail icon={MapPin} label="Venue">
            {enquiry.venue}
          </Detail>
        </dl>

        {/* Message */}
        <section className="mt-5">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">Message</h3>
          {enquiry.message ? (
            <p className="mt-1.5 whitespace-pre-wrap rounded-xl bg-ink-50 p-3 text-sm leading-relaxed text-ink-800">{enquiry.message}</p>
          ) : (
            <p className="mt-1.5 text-sm text-ink-400">No message.</p>
          )}
        </section>

        {/* Items */}
        {items.length > 0 && (
          <section className="mt-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">
              Equipment requested ({items.length})
            </h3>
            <div className="mt-1.5 overflow-hidden rounded-xl border border-ink-100">
              <table className="w-full text-sm">
                <thead className="bg-ink-50 text-left text-[11px] uppercase tracking-[0.1em] text-ink-500">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Item</th>
                    <th className="px-3 py-2 text-right font-semibold">Qty</th>
                    <th className="px-3 py-2 text-right font-semibold">Days</th>
                    <th className="px-3 py-2 text-right font-semibold">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {items.map((it, i) => (
                    <tr key={`${it.id ?? it.name ?? "item"}-${i}`}>
                      <td className="px-3 py-2">
                        <span className="block font-medium text-ink-900">{it.name ?? "Item"}</span>
                        {it.category && <span className="block text-xs text-ink-500">{it.category}</span>}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">{it.qty ?? 1}</td>
                      <td className="px-3 py-2 text-right tabular-nums">{it.days ?? 1}</td>
                      <td className="px-3 py-2 text-right tabular-nums">{it.price != null && it.price !== "" ? formatINR(it.price) : "—"}</td>
                    </tr>
                  ))}
                </tbody>
                {itemsTotal > 0 && (
                  <tfoot className="bg-ink-50 text-sm font-semibold text-ink-900">
                    <tr>
                      <td className="px-3 py-2" colSpan={3}>
                        Indicative total
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">{formatINR(itemsTotal)}</td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </section>
        )}

        {/* Status + notes */}
        <section className="mt-6 rounded-2xl border border-ink-100 bg-ink-50/60 p-4">
          <div className="grid gap-4 sm:grid-cols-[12rem_1fr]">
            <Field label="Status" htmlFor="enquiry-status">
              <Select id="enquiry-status" size="sm" value={status} onChange={(e) => setStatus(e.target.value)}>
                {Object.entries(ENQUIRY_STATUSES).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Private notes" htmlFor="enquiry-notes" help="Only admins see these.">
              <Textarea id="enquiry-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Called, wants a quote by Friday…" maxLength={5000} />
            </Field>
          </div>
          {enquiry.updated_at && enquiry.updated_at !== enquiry.created_at && (
            <p className="mt-2 flex items-center gap-1 text-[11px] text-ink-500">
              <Clock className="size-3" aria-hidden="true" /> Updated {formatDateTime(enquiry.updated_at)}
            </p>
          )}
        </section>
      </div>

      <footer className="flex items-center justify-between gap-2 border-t border-ink-100 px-5 py-3">
        <Button type="button" variant="ghost" size="sm" shape="rounded" icon={<Trash2 />} onClick={remove} loading={deleting} className="text-red-600 hover:bg-red-50 hover:text-red-700">
          Delete
        </Button>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" shape="rounded" onClick={onClose}>
            Close
          </Button>
          <Button type="button" size="sm" shape="rounded" icon={<Save />} onClick={save} loading={saving} disabled={!dirty}>
            Save
          </Button>
        </div>
      </footer>
    </>
  );
}

// Slide-over on desktop, full-height sheet on phones. `enquiry` null = closed.
export default function EnquiryDrawer({ enquiry, onClose }) {
  const open = Boolean(enquiry);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, onClose]);

  return (
    <div className={cn("fixed inset-0 z-50", open ? "" : "pointer-events-none")} aria-hidden={!open}>
      <div className={cn("absolute inset-0 bg-ink-950/50 transition-opacity duration-200", open ? "opacity-100" : "opacity-0")} onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={enquiry ? `Enquiry from ${enquiry.name || "unnamed"}` : "Enquiry"}
        className={cn(
          "absolute inset-y-0 right-0 flex w-full flex-col bg-white shadow-2xl transition-transform duration-200 sm:w-[32rem] sm:max-w-[92vw] lg:w-[36rem]",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {enquiry && <DrawerBody key={enquiry.id} enquiry={enquiry} onClose={onClose} />}
      </aside>
    </div>
  );
}
