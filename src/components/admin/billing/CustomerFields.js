"use client";

import { Field, Input, Textarea } from "@/components/ui";
import { formatPhone } from "@/lib/enquiries";
import Autocomplete from "./Autocomplete";

const fmtDate = (ms) => (ms ? new Date(ms).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "");

export function CustomerSuggestion(c, { byPhone } = {}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="truncate font-medium">{c.name}</div>
        <div className="truncate text-xs text-ink-500">
          {c.phone && <span className={byPhone ? "font-semibold text-ink-700" : ""}>{formatPhone(c.phone)}</span>}
          {c.phone && c.address && " · "}
          {c.address}
        </div>
      </div>
      <div className="shrink-0 text-right text-[11px] leading-tight text-ink-500">
        <div>
          {c.count} invoice{c.count === 1 ? "" : "s"}
        </div>
        <div>last {fmtDate(c.lastAt)}</div>
      </div>
    </div>
  );
}

// Customer block: name and phone both autocomplete from past invoices
// (matching name or phone); picking one fills name, phone and address.
export default function CustomerFields({ form, errors = {}, onField, searchCustomers, onHideCustomer, idPrefix = "inv" }) {
  const pick = (c) => {
    onField("customerName", c.name);
    if (c.phone) onField("customerPhone", c.phone);
    if (c.address) onField("customerAddress", c.address);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Customer name" htmlFor={`${idPrefix}-name`} required error={errors.customerName} help={!errors.customerName && "Type a name or phone number — past customers appear below."}>
        <Autocomplete
          id={`${idPrefix}-name`}
          value={form.customerName}
          onChange={(v) => onField("customerName", v)}
          getSuggestions={searchCustomers}
          renderSuggestion={(c) => CustomerSuggestion(c)}
          onSelect={pick}
          onHide={onHideCustomer}
          hideLabel="Don't suggest this customer"
          invalid={!!errors.customerName}
          placeholder="M/s …"
          name="customer_name"
        />
      </Field>
      <Field label="Phone" htmlFor={`${idPrefix}-phone`} error={errors.customerPhone}>
        <Autocomplete
          id={`${idPrefix}-phone`}
          value={form.customerPhone}
          onChange={(v) => onField("customerPhone", v)}
          getSuggestions={(q, limit) => (String(q).replace(/\D/g, "").length >= 3 ? searchCustomers(q, limit) : [])}
          renderSuggestion={(c) => CustomerSuggestion(c, { byPhone: true })}
          onSelect={pick}
          onHide={onHideCustomer}
          hideLabel="Don't suggest this customer"
          openOnFocus={false}
          invalid={!!errors.customerPhone}
          inputMode="tel"
          placeholder="98xxxxxxxx"
          name="customer_phone"
        />
      </Field>
      <Field label="Address" htmlFor={`${idPrefix}-address`} className="sm:col-span-2">
        <Textarea id={`${idPrefix}-address`} rows={2} value={form.customerAddress} onChange={(e) => onField("customerAddress", e.target.value)} placeholder="Street, area, city" />
      </Field>
    </div>
  );
}

export function EventFields({ form, errors = {}, onField, idPrefix = "inv" }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Event date" htmlFor={`${idPrefix}-event-date`} error={errors.eventDate}>
        <Input id={`${idPrefix}-event-date`} type="date" value={form.eventDate ?? ""} onChange={(e) => onField("eventDate", e.target.value)} />
      </Field>
      <Field label="Event venue" htmlFor={`${idPrefix}-venue`}>
        <Input id={`${idPrefix}-venue`} value={form.eventVenue} onChange={(e) => onField("eventVenue", e.target.value)} placeholder="Hotel / hall / address" />
      </Field>
    </div>
  );
}
