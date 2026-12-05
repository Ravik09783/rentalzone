"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, ClipboardList, Send, Trash2, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Badge, Button, Field, Input, Textarea, toWhatsApp } from "@/components/ui";
import { submitEnquiry } from "@/app/(site)/actions";
import { buildWhatsAppMessage } from "@/lib/enquiries";
import { useQuote } from "./QuoteProvider";
import { formatINR, parsePrice } from "./price";
import ItemThumb from "./ItemThumb";
import Stepper from "./Stepper";

const EMPTY_FORM = { name: "", phone: "", event_date: "", venue: "", message: "", website: "" };

// Right-hand panel with the quote list and the request form. Mounted once by
// QuoteProvider; full width on phones, 28rem on larger screens.
export default function QuoteDrawer({ site, labels }) {
  const { items, isOpen, close, remove, update, clear } = useQuote();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ state: "idle" }); // idle | sending | error | success
  const closeRef = useRef(null);

  // Escape closes; the page behind doesn't scroll while the drawer is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previous;
    };
  }, [isOpen, close]);

  const whatsappNumber = site?.contact?.whatsapp;
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const payload = {
    source: "quote",
    ...form,
    items: items.map((it) => ({ name: it.name, category: it.category, price: it.price, qty: it.qty, days: it.days })),
  };
  const whatsappHref = whatsappNumber ? toWhatsApp(whatsappNumber, buildWhatsAppMessage(payload)) : "";

  // Estimate: only items whose price parses are added up.
  let estimate = 0;
  let priced = 0;
  for (const it of items) {
    const p = parsePrice(it.price);
    if (p) {
      estimate += p.amount * it.qty * it.days;
      priced += 1;
    }
  }

  const validate = () => {
    if (form.name.trim().length < 2) return "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 10) return "Please enter a valid phone number.";
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setStatus({ state: "error", error: problem, validation: true });
      return;
    }
    setStatus({ state: "sending" });
    try {
      const result = await submitEnquiry(payload);
      if (result?.ok) {
        clear();
        setForm(EMPTY_FORM);
        setStatus({ state: "success" });
      } else {
        setStatus({ state: "error", error: result?.error || "We couldn't save your request right now." });
      }
    } catch {
      setStatus({ state: "error", error: "We couldn't reach the server. Please try again or use WhatsApp." });
    }
  };

  const dismiss = () => {
    close();
    if (status.state === "success") setStatus({ state: "idle" });
  };

  const sending = status.state === "sending";
  const hasItems = items.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]" role="presentation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
            onClick={dismiss}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38, mass: 0.9 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white text-ink-800 shadow-[0_0_80px_-10px_rgb(9_12_31/0.6)]"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-ink-100 px-5 py-4 sm:px-6">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <ClipboardList className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id="quote-drawer-title" className="truncate text-lg">
                  {labels.title}
                </h2>
                {hasItems && (
                  <p className="text-xs text-ink-500">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </p>
                )}
              </div>
              {hasItems && status.state !== "success" && (
                <button type="button" onClick={clear} className="hidden text-xs font-semibold text-ink-500 hover:text-brand-600 sm:block">
                  {labels.clearLabel}
                </button>
              )}
              <button
                ref={closeRef}
                type="button"
                onClick={dismiss}
                aria-label="Close"
                className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink-500 transition hover:bg-ink-100 hover:text-ink-950"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
              {status.state === "success" ? (
                <SuccessState labels={labels} onClose={dismiss} />
              ) : !hasItems ? (
                <EmptyList labels={labels} onClose={close} />
              ) : (
                <>
                  <ul className="space-y-3">
                    {items.map((it) => (
                      <QuoteLine key={it.id} item={it} labels={labels} onRemove={() => remove(it.id)} onUpdate={(patch) => update(it.id, patch)} />
                    ))}
                  </ul>

                  {priced > 0 && (
                    <div className="mt-5 rounded-2xl bg-ink-50 p-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-ink-700">{labels.subtotalLabel}</span>
                        <span className="font-display text-2xl font-bold text-ink-950">{formatINR(estimate)}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                        {labels.estimateNote}
                        {priced < items.length && ` ${labels.unpricedNote}`}
                      </p>
                    </div>
                  )}

                  <form id="quote-form" onSubmit={onSubmit} className="mt-7" noValidate>
                    <h3 className="text-base">{labels.formTitle}</h3>
                    <div className="mt-4 grid gap-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={labels.nameLabel} htmlFor="quote-name" required>
                          <Input id="quote-name" name="name" autoComplete="name" value={form.name} onChange={set("name")} required />
                        </Field>
                        <Field label={labels.phoneLabel} htmlFor="quote-phone" required>
                          <Input id="quote-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} required />
                        </Field>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={labels.dateLabel} htmlFor="quote-date">
                          <Input id="quote-date" name="event_date" type="date" value={form.event_date} onChange={set("event_date")} />
                        </Field>
                        <Field label={labels.venueLabel} htmlFor="quote-venue">
                          <Input id="quote-venue" name="venue" autoComplete="off" value={form.venue} onChange={set("venue")} />
                        </Field>
                      </div>
                      <Field label={labels.messageLabel} htmlFor="quote-message">
                        <Textarea id="quote-message" name="message" rows={3} value={form.message} onChange={set("message")} />
                      </Field>
                      {/* Honeypot: real visitors never see or fill this. */}
                      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
                        <label>
                          Website
                          <input name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                        </label>
                      </div>
                    </div>

                    {status.state === "error" && (
                      <div role="alert" className="mt-4 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-800">
                        <p className="flex items-start gap-2 font-medium">
                          <AlertCircle className="mt-0.5 size-4 shrink-0" />
                          {status.error}
                        </p>
                        {!status.validation && whatsappHref && (
                          <>
                            <p className="mt-2 text-red-700/80">{labels.errorFallbackText}</p>
                            <Button href={whatsappHref} variant="whatsapp" size="md" block icon={<FaWhatsapp />} className="mt-3">
                              {labels.whatsappLabel}
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer actions */}
            {hasItems && status.state !== "success" && (
              <div className="border-t border-ink-100 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
                <div className="grid gap-2.5">
                  <Button type="submit" form="quote-form" size="lg" block loading={sending} iconRight={<Send />}>
                    {labels.submitLabel}
                  </Button>
                  {whatsappHref && !(status.state === "error" && !status.validation) && (
                    <Button href={whatsappHref} variant="whatsapp" size="lg" block icon={<FaWhatsapp />}>
                      {labels.whatsappLabel}
                    </Button>
                  )}
                </div>
                <button type="button" onClick={clear} className="mt-3 w-full text-center text-xs font-semibold text-ink-500 hover:text-brand-600 sm:hidden">
                  {labels.clearLabel}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function QuoteLine({ item, labels, onRemove, onUpdate }) {
  const parsed = parsePrice(item.price);
  const lineTotal = parsed ? parsed.amount * item.qty * item.days : null;
  return (
    <li className="rounded-2xl border border-ink-100 bg-white p-3 shadow-card">
      <div className="flex gap-3">
        <div className="size-16 shrink-0 overflow-hidden rounded-xl">
          <ItemThumb image={item.image} alt={item.name} icon={item.icon} gradient={item.gradient} iconClassName="text-xl" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink-950">{item.name}</p>
              {item.category && <p className="truncate text-xs text-ink-500">{item.category}</p>}
            </div>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${item.name}`}
              className="-mr-1 -mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-ink-400 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
          <p className="mt-1 text-sm text-ink-700">
            {parsed ? (
              <>
                <span className="font-semibold text-ink-950">{formatINR(parsed.amount)}</span>
                <span className="text-ink-500">{labels.perDayLabel}</span>
              </>
            ) : (
              <span className="font-medium">{item.price}</span>
            )}
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-3">
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
            {labels.qtyLabel}
            <Stepper size="sm" value={item.qty} min={1} max={999} label={`${labels.qtyLabel} of ${item.name}`} onChange={(qty) => onUpdate({ qty })} />
          </label>
          <label className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
            {labels.daysLabel}
            <Stepper size="sm" value={item.days} min={1} max={365} label={`${labels.daysLabel} for ${item.name}`} onChange={(days) => onUpdate({ days })} />
          </label>
        </div>
        {lineTotal !== null && <span className="font-display text-sm font-bold tabular-nums text-ink-950">{formatINR(lineTotal)}</span>}
      </div>
    </li>
  );
}

function EmptyList({ labels, onClose }) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-10 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-ink-50 text-ink-400">
        <ClipboardList className="size-7" />
      </div>
      <h3 className="mt-5 text-lg">{labels.emptyTitle}</h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-500">{labels.emptyText}</p>
      <Button href="/products#equipment" size="md" className="mt-6" iconRight={<ArrowRight />} onClick={onClose}>
        {labels.browseLabel}
      </Button>
    </div>
  );
}

function SuccessState({ labels, onClose }) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-10 text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="flex size-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
      >
        <CheckCircle2 className="size-10" />
      </motion.div>
      <Badge tone="success" className="mt-6">
        Sent
      </Badge>
      <h3 className="mt-3 text-xl">{labels.successTitle}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-500">{labels.successText}</p>
      <Button variant="dark" size="md" className="mt-7" onClick={onClose}>
        Close
      </Button>
    </div>
  );
}
