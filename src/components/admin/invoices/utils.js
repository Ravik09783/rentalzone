// Helpers for the invoices list and analytics. Pure functions only: no React,
// no Supabase, so they are easy to reuse and test.

export const BUSINESS_NAME = "Bhardwaj Electricals";
export const PAGE_SIZES = [10, 25, 50];
export const MIGRATION_HINT =
  "Payment tracking needs the database migration supabase/migrations/003_enquiries_and_invoice_status.sql. Run it in the Supabase SQL editor, then try again.";

export const STATUS = {
  pending: { label: "Pending", tone: "warning" },
  partial: { label: "Partial", tone: "info" },
  paid: { label: "Paid", tone: "success" },
  cancelled: { label: "Cancelled", tone: "neutral" },
};
export const STATUS_KEYS = Object.keys(STATUS);

export const SORTS = {
  newest: { label: "Newest first", column: "created_at", ascending: false },
  oldest: { label: "Oldest first", column: "created_at", ascending: true },
  amount_desc: { label: "Amount: high to low", column: "amount", ascending: false },
  amount_asc: { label: "Amount: low to high", column: "amount", ascending: true },
  event_date: { label: "Event date", column: "event_date", ascending: false },
};

/* ---------- numbers & dates (Indian formats) ---------- */

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const inrPaise = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const toNumber = (value) => {
  const n = typeof value === "number" ? value : parseFloat(value);
  return Number.isFinite(n) ? n : 0;
};

export const formatINR = (value, { paise = false } = {}) => (paise ? inrPaise : inr).format(toNumber(value));

// Short money for chart axes: 1.2L, 45K, 2.3Cr.
export const formatINRCompact = (value) => {
  const n = toNumber(value);
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}₹${trimZero(abs / 1e7)}Cr`;
  if (abs >= 1e5) return `${sign}₹${trimZero(abs / 1e5)}L`;
  if (abs >= 1e3) return `${sign}₹${trimZero(abs / 1e3)}K`;
  return `${sign}₹${Math.round(abs)}`;
};
const trimZero = (n) => (n >= 100 ? Math.round(n).toString() : n.toFixed(1).replace(/\.0$/, ""));

export const parseDate = (value) => {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

export const formatDate = (value, { long = false } = {}) => {
  const d = parseDate(value);
  if (!d) return "—";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: long ? "long" : "short", year: "numeric" });
};

export const formatDateTime = (value) => {
  const d = parseDate(value);
  if (!d) return "—";
  return d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
};

// yyyy-mm-dd in local time (for <input type="date"> and date-column filters).
export const toISODate = (date) => {
  const d = parseDate(date);
  if (!d) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const isISODate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value ?? "") && !!parseDate(value);

export const monthKey = (date) => {
  const d = parseDate(date);
  if (!d) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

export const monthLabel = (key, { withYear = true } = {}) => {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString("en-IN", withYear ? { month: "short", year: "2-digit" } : { month: "short" });
};

// Indian financial year runs 1 April to 31 March.
export const financialYearStart = (date = new Date()) => {
  const y = date.getMonth() >= 3 ? date.getFullYear() : date.getFullYear() - 1;
  return new Date(y, 3, 1);
};

export const financialYearLabel = (date = new Date()) => {
  const start = financialYearStart(date).getFullYear();
  return `FY ${start}-${String(start + 1).slice(-2)}`;
};

export const datePresets = (now = new Date()) => {
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const startOfLast = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLast = new Date(now.getFullYear(), now.getMonth(), 0);
  const ninety = new Date(now);
  ninety.setDate(ninety.getDate() - 89);
  const fyStart = financialYearStart(now);
  const fyEnd = new Date(fyStart.getFullYear() + 1, 2, 31);
  return [
    { key: "this_month", label: "This month", from: toISODate(startOfMonth), to: toISODate(endOfMonth) },
    { key: "last_month", label: "Last month", from: toISODate(startOfLast), to: toISODate(endOfLast) },
    { key: "last_90", label: "Last 90 days", from: toISODate(ninety), to: toISODate(now) },
    { key: "fy", label: financialYearLabel(now), from: toISODate(fyStart), to: toISODate(fyEnd) },
  ];
};

/* ---------- search (PostgREST .or filter) ---------- */

// Escapes a search term for use inside an ilike pattern, then quotes it the way
// PostgREST expects inside an `or=(...)` filter so commas, dots and parentheses
// in the term cannot break the query.
export const likePattern = (term) => {
  const pattern = `%${String(term).replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  return `"${pattern.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
};

export const buildSearchFilter = (rawTerm) => {
  const term = String(rawTerm ?? "")
    .trim()
    .replace(/^#\s*(?=\d)/, "");
  if (!term) return null;
  const pattern = likePattern(term);
  const parts = [
    `customer_name.ilike.${pattern}`,
    `customer_phone.ilike.${pattern}`,
    `event_venue.ilike.${pattern}`,
    `customer_address.ilike.${pattern}`,
  ];
  if (/^\d{1,12}$/.test(term)) parts.unshift(`id.eq.${Number(term)}`);
  return parts.join(",");
};

/* ---------- invoice rows ---------- */

export const safeItems = (invoice) => (Array.isArray(invoice?.items) ? invoice.items.filter(Boolean) : []);

export const itemAmount = (item) => {
  const explicit = toNumber(item?.amount);
  if (explicit) return explicit;
  return toNumber(item?.qty) * toNumber(item?.rate) * (toNumber(item?.days) || 1);
};

export const itemsTotal = (invoice) => safeItems(invoice).reduce((sum, item) => sum + itemAmount(item), 0);

export const hasPaymentColumns = (invoice) => invoice != null && "payment_status" in invoice;

export const balanceDue = (invoice) => {
  if (!hasPaymentColumns(invoice)) return 0;
  const status = invoice.payment_status;
  if (status === "paid" || status === "cancelled") return 0;
  return Math.max(0, toNumber(invoice.amount) - toNumber(invoice.amount_paid));
};

export const normaliseName = (value) =>
  String(value ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

export const titleCase = (value) =>
  String(value ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

export const whatsappText = (invoice) =>
  `Invoice #${invoice.id} for ${formatINR(invoice.amount)} — ${BUSINESS_NAME}`;

// True when Supabase/PostgREST complains that a column is not in the table.
export const isMissingColumnError = (error) => {
  if (!error) return false;
  const text = `${error.code ?? ""} ${error.message ?? ""} ${error.details ?? ""}`.toLowerCase();
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    text.includes("does not exist") ||
    text.includes("schema cache")
  );
};

/* ---------- CSV ---------- */

const csvCell = (value) => {
  const text = value == null ? "" : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export const invoicesToCsv = (rows, { withStatus = false } = {}) => {
  const header = [
    "Invoice #",
    "Invoice date",
    "Event date",
    "Customer",
    "Phone",
    "Address",
    "Venue",
    "Amount (INR)",
    ...(withStatus ? ["Payment status", "Amount paid (INR)", "Balance (INR)", "Notes"] : []),
    "Items",
    "Created at",
  ];
  const lines = rows.map((row) => {
    const items = safeItems(row)
      .map((it) => `${it?.description ?? ""} × ${toNumber(it?.qty)} × ${toNumber(it?.days)}d @ ${toNumber(it?.rate)}`)
      .join("; ");
    return [
      row.id,
      formatDate(row.invoice_date),
      formatDate(row.event_date),
      row.customer_name,
      row.customer_phone,
      row.customer_address,
      row.event_venue,
      toNumber(row.amount),
      ...(withStatus
        ? [STATUS[row.payment_status]?.label ?? row.payment_status ?? "", toNumber(row.amount_paid), balanceDue(row), row.notes]
        : []),
      items,
      formatDateTime(row.created_at),
    ]
      .map(csvCell)
      .join(",");
  });
  return "﻿" + [header.map(csvCell).join(","), ...lines].join("\r\n");
};

export const downloadTextFile = (filename, text, type = "text/csv;charset=utf-8") => {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

/* ---------- analytics (client-side over a light fetch) ---------- */

export const computeAnalytics = (rows, now = new Date()) => {
  const months = [];
  for (let i = 11; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(monthKey(d));
  }
  const monthly = new Map(months.map((k) => [k, { key: k, revenue: 0, count: 0 }]));
  const customers = new Map();
  const items = new Map();
  let total = 0;

  for (const row of rows) {
    const amount = toNumber(row.amount);
    total += amount;
    const key = monthKey(row.invoice_date ?? row.created_at);
    if (key && monthly.has(key)) {
      const m = monthly.get(key);
      m.revenue += amount;
      m.count += 1;
    }
    const nameKey = normaliseName(row.customer_name) || "unknown";
    const c = customers.get(nameKey) ?? { name: titleCase(row.customer_name) || "Unknown", revenue: 0, count: 0 };
    c.revenue += amount;
    c.count += 1;
    customers.set(nameKey, c);

    // Frequency = number of invoices that include the item; qty and revenue
    // add up across every line.
    const seen = new Set();
    for (const it of safeItems(row)) {
      const descKey = normaliseName(it?.description);
      if (!descKey) continue;
      const entry = items.get(descKey) ?? { name: titleCase(it.description), count: 0, qty: 0, revenue: 0 };
      if (!seen.has(descKey)) {
        seen.add(descKey);
        entry.count += 1;
      }
      entry.qty += toNumber(it?.qty);
      entry.revenue += itemAmount(it);
      items.set(descKey, entry);
    }
  }

  return {
    total,
    count: rows.length,
    average: rows.length ? total / rows.length : 0,
    monthly: months.map((k) => ({ ...monthly.get(k), label: monthLabel(k) })),
    topCustomers: [...customers.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 10),
    topItems: [...items.values()].sort((a, b) => b.count - a.count || b.revenue - a.revenue).slice(0, 10),
  };
};
