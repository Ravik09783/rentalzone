import jsPDF from "jspdf";
import { toast } from "react-toastify";
import { ganesha, paymentQR, stamp } from "@/lib/pdf-assets";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

// Everything about invoices and quotations that isn't UI: money maths, the
// Supabase reads/writes, and the two PDF layouts (the business's established
// designs — keep their look).

// Printed on every invoice next to the payment QR code.
export const BANK_DETAILS = {
  bankName: "Canara Bank",
  accountNumber: 3299101002851,
  ifscCode: "CNRB0003299",
};

export const BUSINESS = {
  name: "BHARDWAJ ELECTRICALS",
  tagline: "Audio / Visual Rentals   •   Events   •   Conferences   •   Exhibitions   •   Seminars",
  address: "Shop No. 3, Jarnail Enclave, Zirakpur, Mohali - 140603",
  phones: ["+91-7888915584", "+91-7986584344"],
  email: "bhardwajelectrical2023@gmail.com",
};

export const INVOICE_TERMS = [
  "1. Payment is due within 15 days from invoice date.",
  "2. Interest @18% p.a. will be charged on overdue payments.",
  "3. Goods once sold will not be taken back.",
  "4. All disputes subject to Mohali jurisdiction only.",
  "5. Rental equipment must be returned in same condition as delivered.",
  "6. Security deposit refundable after return & inspection.",
];

export const QUOTATION_TERMS = [
  "1. This quotation is valid for 30 days from the date of issue.",
  "2. The company reserves the right to cancel this quotation at any time without prior notice.",
  "3. Payment is due within 7 days from invoice date.",
  "4. Interest @18% p.a. will be charged on overdue payments.",
  "5. Goods once sold will not be taken back.",
  "6. All disputes subject to Mohali jurisdiction only.",
  "7. Rental equipment must be returned in same condition as delivered.",
  "8. Security deposit is refundable after equipment return and inspection.",
  "9. Client is responsible for any damage/loss during rental period.",
  "10. Prices inclusive of all taxes unless specified otherwise.",
  "11. Payment via NEFT/RTGS/Cheque in favor of BHARDWAJ ELECTRICALS.",
  "12. Original invoice must be produced for any service claims.",
  "13. Installation charges extra unless specifically mentioned.",
  "14. Weekend/holiday rates may apply for event support services.",
];

// Column payment_status (migration 003). Tones match <Badge tone>.
export const PAYMENT_STATUSES = {
  pending: { label: "Pending", tone: "warning" },
  partial: { label: "Partially paid", tone: "info" },
  paid: { label: "Paid", tone: "success" },
  cancelled: { label: "Cancelled", tone: "neutral" },
};

// Columns added by migration 003. Writes try them first and fall back without
// them when the migration hasn't been run yet.
export const OPTIONAL_INVOICE_COLUMNS = ["payment_status", "amount_paid", "notes"];
export const MIGRATION_HINT = "Payment status and notes were not saved: run supabase/migrations/003_enquiries_and_invoice_status.sql in the Supabase SQL Editor.";

/* =========================
   NUMBERS
========================= */
export const toNumber = (value) => {
  if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
  if (value === "" || value === null || value === undefined) return NaN;
  const n = parseFloat(String(value).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) ? n : NaN;
};

export const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

// qty × days × rate, or "" when any of them is missing.
export const itemAmount = (item) => {
  const qty = toNumber(item?.qty);
  const days = toNumber(item?.days);
  const rate = toNumber(item?.rate);
  if ([qty, days, rate].some(Number.isNaN)) return "";
  return round2(qty * days * rate);
};

export const emptyItem = () => ({ description: "", qty: "", days: "", rate: "", amount: "" });

// Recomputes amounts and keeps the stored shape stable.
export const normaliseItems = (items) =>
  (Array.isArray(items) ? items : []).map((item) => {
    const base = { ...emptyItem(), ...(item || {}) };
    return { ...base, amount: itemAmount(base) };
  });

/* =========================
   CALCULATE TOTAL
========================= */
export const calculateTotal = (invoiceItems) => {
  if (!invoiceItems || invoiceItems.length === 0) return 0;
  return round2(
    invoiceItems.reduce((total, item) => {
      const amount = itemAmount(item);
      return amount === "" ? total : total + amount;
    }, 0)
  );
};

// Subtotal, discount (clamped to the subtotal) and grand total.
export const computeTotals = (items, discount) => {
  const subtotal = calculateTotal(items);
  const d = Math.min(Math.max(toNumber(discount) || 0, 0), subtotal);
  return { subtotal, discount: round2(d), total: round2(subtotal - d) };
};

// A row stores items (→ subtotal) and amount (grand total); the discount is the gap.
export const discountFromRow = (row) => {
  if (!row) return 0;
  if (row.discount !== undefined && row.discount !== null) return toNumber(row.discount) || 0;
  const subtotal = calculateTotal(row.items || []);
  const amount = toNumber(row.amount);
  if (Number.isNaN(amount) || amount < 0) return 0;
  const gap = round2(subtotal - amount);
  return gap > 0.5 ? gap : 0;
};

/* =========================
   NUMBER TO WORDS (INR)
========================= */
export const numberToWords = (num) => {
  num = Math.round(Number(num) || 0);
  if (num === 0) return "Zero Rupees Only";

  const units = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
  const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "Ten", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  const convertLessThanThousand = (n) => {
    if (n === 0) return "";
    if (n < 10) return units[n];
    if (n < 20) return teens[n - 10];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " " + units[n % 10] : "");
    return units[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + convertLessThanThousand(n % 100) : "");
  };

  const convert = (n) => {
    let result = "";
    const crore = Math.floor(n / 10000000);
    n %= 10000000;
    const lakh = Math.floor(n / 100000);
    n %= 100000;
    const thousand = Math.floor(n / 1000);
    n %= 1000;

    if (crore) result += convertLessThanThousand(crore) + " Crore ";
    if (lakh) result += convertLessThanThousand(lakh) + " Lakh ";
    if (thousand) result += convertLessThanThousand(thousand) + " Thousand ";
    if (n) result += convertLessThanThousand(n);
    return result.trim();
  };

  return convert(num) + " Rupees Only";
};

/* =========================
   DATES
========================= */
export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// "YYYY-MM-DD" (or anything Date parses) → "05 December 2026".
export const formatInvoiceDate = (dateInput) => {
  if (!dateInput) return "";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(dateInput)) ? new Date(`${dateInput}T00:00:00`) : new Date(dateInput);
  if (isNaN(date)) return "Invalid Date";
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
};

export const formatMoney = (n) => "Rs. " + round2(n).toLocaleString("en-IN");

/* =========================
   FORM ⇄ ROW
========================= */
export const emptyInvoiceForm = () => ({
  id: null,
  invoiceDate: todayISO(),
  eventDate: todayISO(),
  eventVenue: "",
  customerName: "",
  customerPhone: "",
  customerAddress: "",
  items: [emptyItem()],
  discount: "",
  paymentStatus: "pending",
  amountPaid: "",
  notes: "",
});

export const invoiceRowToForm = (row) => ({
  id: row.id,
  invoiceDate: row.invoice_date || todayISO(),
  eventDate: row.event_date || "",
  eventVenue: row.event_venue ?? "",
  customerName: row.customer_name ?? "",
  customerPhone: row.customer_phone ?? "",
  customerAddress: row.customer_address ?? "",
  items: normaliseItems(row.items?.length ? row.items : [emptyItem()]),
  discount: discountFromRow(row) || "",
  paymentStatus: row.payment_status || "pending",
  amountPaid: row.amount_paid ? String(row.amount_paid) : "",
  notes: row.notes ?? "",
});

// Drops empty rows and trims descriptions. A described row whose rate was left
// empty is billed at ₹0 (complimentary items are common), so it never blocks a save.
export const cleanItems = (items) =>
  normaliseItems(
    normaliseItems(items)
      .filter((it) => String(it.description).trim() || it.amount !== "")
      .map((it) => {
        const description = String(it.description).trim();
        const rateMissing = String(it.rate ?? "").trim() === "";
        return { ...it, description, rate: description && rateMissing ? "0" : it.rate };
      })
  );

export const invoiceFormToRow = (form, { withOptional = true } = {}) => {
  const items = cleanItems(form.items);
  const { total } = computeTotals(items, form.discount);
  const row = {
    invoice_date: form.invoiceDate || todayISO(),
    event_date: form.eventDate || null,
    event_venue: form.eventVenue?.trim() ?? "",
    customer_name: form.customerName?.trim() ?? "",
    customer_phone: form.customerPhone?.trim() ?? "",
    customer_address: form.customerAddress?.trim() ?? "",
    items,
    amount: total,
    updated_at: new Date().toISOString(),
  };
  if (withOptional) {
    const status = PAYMENT_STATUSES[form.paymentStatus] ? form.paymentStatus : "pending";
    row.payment_status = status;
    row.amount_paid = status === "paid" ? total : round2(Math.min(toNumber(form.amountPaid) || 0, total));
    row.notes = form.notes?.trim() || null;
  }
  return row;
};

// "₹4,500/day", "Rs 1200", "from ₹800" → 4500, 1200, 800. NaN when nothing numeric.
export const parsePrice = (text) => {
  const m = String(text ?? "").replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : NaN;
};

// An enquiries row → invoice form. Items [{name, category, price, qty, days}].
export const enquiryToForm = (enquiry) => {
  const base = emptyInvoiceForm();
  const items = (Array.isArray(enquiry.items) ? enquiry.items : []).map((it) => {
    const rate = parsePrice(it.price);
    return {
      description: String(it.name ?? it.description ?? "").trim(),
      qty: it.qty ? String(it.qty) : "1",
      days: it.days ? String(it.days) : "1",
      rate: Number.isNaN(rate) ? "" : String(rate),
      amount: "",
    };
  });
  const venueBits = [enquiry.venue, enquiry.event_type].filter(Boolean);
  return {
    ...base,
    eventDate: enquiry.event_date || base.eventDate,
    eventVenue: venueBits[0] ?? "",
    customerName: enquiry.name ?? "",
    customerPhone: enquiry.phone ?? "",
    items: normaliseItems(items.length ? items : [emptyItem()]),
    notes: [enquiry.event_type && `Event: ${enquiry.event_type}`, enquiry.message].filter(Boolean).join("\n"),
  };
};

/* =========================
   VALIDATION
========================= */
export const validateInvoiceForm = (form) => {
  const errors = {};
  if (!form.customerName?.trim()) errors.customerName = "Enter the customer's name.";
  if (form.customerPhone && String(form.customerPhone).replace(/\D/g, "").length < 10) errors.customerPhone = "Phone looks too short.";
  if (!form.invoiceDate) errors.invoiceDate = "Pick the invoice date.";
  const items = cleanItems(form.items);
  if (!items.length) errors.items = "Add at least one item.";
  else {
    // A rate of ₹0 is allowed on purpose (free / complimentary items), and an
    // empty rate counts as ₹0 (see cleanItems); qty and days must be more than zero.
    const bad = items.findIndex(
      (it) => !it.description || !(toNumber(it.qty) > 0) || !(toNumber(it.days) > 0) || !(toNumber(it.rate) >= 0)
    );
    if (bad !== -1) errors.items = `Item ${bad + 1} needs a description, qty and days (an empty rate is billed as ₹0).`;
  }
  const { subtotal, total } = computeTotals(items, form.discount);
  if (toNumber(form.discount) > subtotal) errors.discount = "Discount can't exceed the subtotal.";
  if (form.paymentStatus === "partial") {
    const paid = toNumber(form.amountPaid);
    if (Number.isNaN(paid) || paid <= 0) errors.amountPaid = "Enter the amount received.";
    else if (paid >= total) errors.amountPaid = "That's the full amount — mark it paid.";
  }
  return errors;
};

/* =========================
   SUPABASE
========================= */
const supabase = () => getSupabaseBrowserClient();

// True when PostgREST rejects a column that doesn't exist yet (migration not run).
export const isMissingColumnError = (error) =>
  !!error &&
  (error.code === "PGRST204" ||
    error.code === "42703" ||
    /column .* does not exist|could not find the .* column|schema cache/i.test(error.message || ""));

// Next invoice number: the newest invoice's id + 1. Null if it can't be loaded.
export const fetchNextInvoiceNumber = async () => {
  const { data, error } = await supabase().from("invoice").select("id").order("id", { ascending: false }).limit(1);
  if (error) {
    console.error("Error fetching latest invoice:", error);
    return null;
  }
  return (data?.[0]?.id ?? 0) + 1;
};

export const fetchInvoiceById = async (id) => {
  const { data, error } = await supabase().from("invoice").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
};

export const fetchLatestInvoice = async () => {
  const { data, error } = await supabase().from("invoice").select("*").order("id", { ascending: false }).limit(1);
  if (error) throw error;
  return data?.[0] ?? null;
};

export const fetchEnquiryById = async (id) => {
  const { data, error } = await supabase().from("enquiries").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
};

// Inserts (no id) or updates (id) an invoice. Tries the migration-003 columns
// first; if the database doesn't have them yet it retries without them and
// reports `fallback: true` so the UI can show the hint.
export const saveInvoice = async (form) => {
  const attempt = async (withOptional) => {
    const row = invoiceFormToRow(form, { withOptional });
    const q = supabase().from("invoice");
    if (form.id) return q.update(row).eq("id", form.id).select().single();
    return q.insert({ ...row, created_at: new Date().toISOString() }).select().single();
  };
  let { data, error } = await attempt(true);
  let fallback = false;
  if (error && isMissingColumnError(error)) {
    fallback = true;
    ({ data, error } = await attempt(false));
  }
  if (error) throw error;
  return { row: data, fallback };
};

/* ============================================================
   GENERATE PDF  —  pixel-perfect professional layout
   generatePDF({ items, eventDate, eventVenue, invoiceNo, invoiceDate,
     customerName, customerAddress, customerPhone, discount, paymentStatus,
     amountPaid, save = true }) → jsPDF document (or null when nothing to print)
   ============================================================ */
export const generatePDF = async (options) => {
  const {
    items: rawItems = [],
    eventDate,
    eventVenue = "",
    invoiceNo,
    invoiceDate,
    customerName = "",
    customerAddress = "",
    customerPhone = "",
    discount = 0,
    paymentStatus,
    amountPaid,
    save = true,
    bank = BANK_DETAILS,
  } = options || {};

  const invoiceItems = cleanItems(rawItems);
  const totals = computeTotals(invoiceItems, discount);
  if (invoiceItems.length === 0 || totals.subtotal === 0) {
    toast.error("Add items with a valid price before making the PDF.", { autoClose: 2500 });
    return null;
  }

  const doc = new jsPDF({ unit: "mm", format: "a4" });

  /* ── Page geometry ── */
  const PW = doc.internal.pageSize.getWidth(); // 210
  const PH = doc.internal.pageSize.getHeight(); // 297
  const ML = 14; // margin left
  const MR = 196; // margin right
  const CW = MR - ML; // content width = 182

  /* ── Colour palette ── */
  const DARK = [0, 0, 0];
  const MID = [0, 0, 0];
  const ACCENT = [30, 64, 175]; // deep blue (headers/badges only)
  const LIGHT = [240, 244, 255]; // very pale blue fill
  const GOLD = [212, 175, 55];

  /* ── Helpers ── */
  const setColor = ([r, g, b]) => doc.setTextColor(r, g, b);
  const setDraw = ([r, g, b]) => doc.setDrawColor(r, g, b);
  const setFill = ([r, g, b]) => doc.setFillColor(r, g, b);
  const bold = (sz) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(sz);
  };
  const normal = (sz) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(sz);
  };

  let y = 8;

  /* ── Top solid accent band ── */
  setFill(ACCENT);
  doc.rect(ML, y, CW, 2.5, "F");
  y += 2.5;
  setDraw(GOLD);
  doc.setLineWidth(0.4);
  doc.line(ML, y, MR, y);
  y += 5;

  /* ── LOGO (centred) ── */
  const LOGO_W = 32;
  const LOGO_H = 32;
  doc.addImage(ganesha, "JPEG", (PW - LOGO_W) / 2, y, LOGO_W, LOGO_H);
  y += LOGO_H + 4;

  /* ── Company name ── */
  setColor(ACCENT);
  bold(17);
  doc.text(BUSINESS.name, PW / 2, y, { align: "center" });
  y += 2;
  setDraw(GOLD);
  doc.setLineWidth(0.5);
  doc.line(PW / 2 - 44, y, PW / 2 + 44, y);
  y += 5;

  /* ── Tagline ── */
  setColor(DARK);
  normal(8);
  doc.text(BUSINESS.tagline, PW / 2, y, { align: "center" });
  y += 6;

  /* ── Contact info bar ── */
  const BAR_H = 9;
  setFill(LIGHT);
  doc.roundedRect(ML, y, CW, BAR_H, 2, 2, "F");
  setFill(ACCENT);
  doc.roundedRect(ML, y, 3, BAR_H, 1, 1, "F");
  const barTextY = y + 5.8;
  normal(7.5);
  setColor(DARK);
  doc.text("Address:", ML + 5, barTextY);
  doc.text(BUSINESS.address, ML + 15, barTextY);
  setDraw([180, 190, 220]);
  doc.setLineWidth(0.2);
  doc.line(PW / 2 - 2, y + 2, PW / 2 - 2, y + BAR_H - 2);
  doc.text(`${BUSINESS.phones.join("  |  ")}  |  ${BUSINESS.email}`, PW / 2 + 1, barTextY);
  y += BAR_H + 2;

  /* ── Bottom accent band ── */
  setDraw(GOLD);
  doc.setLineWidth(0.4);
  doc.line(ML, y, MR, y);
  y += 1;
  setFill(ACCENT);
  doc.rect(ML, y, CW, 2.5, "F");
  y += 5;

  /* ── INVOICE badge + meta ── */
  const BADGE_Y = y;
  setFill(ACCENT);
  doc.roundedRect(ML, BADGE_Y, 34, 8, 1.5, 1.5, "F");
  setColor([255, 255, 255]);
  bold(9);
  doc.text("INVOICE", ML + 17, BADGE_Y + 5.5, { align: "center" });

  // Payment status pill next to the badge (only for the new column values).
  if (paymentStatus && paymentStatus !== "pending" && PAYMENT_STATUSES[paymentStatus]) {
    const label = PAYMENT_STATUSES[paymentStatus].label.toUpperCase();
    const tone = { paid: [22, 128, 61], partial: [180, 83, 9], cancelled: [100, 100, 100] }[paymentStatus] || MID;
    bold(7.5);
    const w = doc.getTextWidth(label) + 6;
    setDraw(tone);
    doc.setLineWidth(0.4);
    doc.roundedRect(ML + 38, BADGE_Y + 1, w, 6, 1.5, 1.5, "S");
    setColor(tone);
    doc.text(label, ML + 38 + w / 2, BADGE_Y + 5.1, { align: "center" });
  }

  const metaX1 = 118;
  const metaX2 = 152;
  bold(8.5);
  setColor(MID);
  doc.text("Invoice No.:", metaX1, BADGE_Y + 3);
  setColor(DARK);
  doc.text(String(invoiceNo ?? ""), metaX2, BADGE_Y + 3);
  setColor(MID);
  doc.text("Invoice Date:", metaX1, BADGE_Y + 8);
  normal(8.5);
  setColor(DARK);
  doc.text(formatInvoiceDate(invoiceDate), metaX2, BADGE_Y + 8);
  y = BADGE_Y + 13;

  /* ── BILLED TO + EVENT DETAILS ── */
  const BOX_TOP = y;
  const BOX_H = 36;
  const COL_MID = ML + CW / 2 + 2;
  setFill(LIGHT);
  doc.roundedRect(ML, BOX_TOP, CW / 2 - 1, BOX_H, 1.5, 1.5, "F");
  doc.roundedRect(COL_MID, BOX_TOP, CW / 2 - 1, BOX_H, 1.5, 1.5, "F");

  let bx = ML + 3;
  let by = BOX_TOP + 5;
  setColor(ACCENT);
  bold(7.5);
  doc.text("BILLED TO", bx, by);
  by += 5;
  setColor(DARK);
  bold(9);
  doc.text(String(customerName), bx, by);
  by += 5;
  setColor(MID);
  normal(8);
  const addrLines = doc.splitTextToSize(String(customerAddress), CW / 2 - 8).slice(0, 3);
  doc.text(addrLines, bx, by);
  by += addrLines.length * 4.5 + 1;
  doc.text("Mob: " + customerPhone, bx, by);

  let rx = COL_MID + 3;
  let ry = BOX_TOP + 5;
  setColor(ACCENT);
  bold(7.5);
  doc.text("EVENT DETAILS", rx, ry);
  ry += 5;
  bold(8.5);
  setColor(MID);
  doc.text("Event Date:", rx, ry);
  normal(8.5);
  setColor(DARK);
  doc.text(formatInvoiceDate(eventDate), rx + 25, ry);
  ry += 5.5;
  bold(8.5);
  setColor(MID);
  doc.text("Venue:", rx, ry);
  normal(8.5);
  setColor(DARK);
  doc.text(doc.splitTextToSize(String(eventVenue), CW / 2 - 30).slice(0, 4), rx + 13, ry);

  y = BOX_TOP + BOX_H + 6;

  /* ── ITEMS TABLE ── */
  const COL = {
    sno: { x: ML, w: 10 },
    desc: { x: ML + 10, w: 68 },
    days: { x: ML + 78, w: 18 },
    qty: { x: ML + 96, w: 18 },
    rate: { x: ML + 114, w: 24 },
    amt: { x: ML + 138, w: 44 },
  };
  const ROW_H = 7;
  const HEAD_H = 8;
  const headers = [
    { label: "S.No", x: COL.sno.x + COL.sno.w / 2, align: "center" },
    { label: "Description", x: COL.desc.x + 2, align: "left" },
    { label: "Days", x: COL.days.x + COL.days.w / 2, align: "center" },
    { label: "Qty", x: COL.qty.x + COL.qty.w / 2, align: "center" },
    { label: "Rate (Rs.)", x: COL.rate.x + COL.rate.w / 2, align: "center" },
    { label: "Amount (Rs.)", x: MR - 2, align: "right" },
  ];
  const drawHeader = () => {
    setFill(ACCENT);
    doc.rect(ML, y, CW, HEAD_H, "F");
    setColor([255, 255, 255]);
    bold(8.5);
    headers.forEach(({ label, x, align }) => doc.text(label, x, y + 5.5, { align }));
    y += HEAD_H;
  };
  drawHeader();

  invoiceItems.forEach((item, i) => {
    if (y + ROW_H > PH - 75) {
      doc.addPage();
      y = 15;
      drawHeader();
    }
    if (i % 2 === 0) {
      setFill(LIGHT);
      doc.rect(ML, y, CW, ROW_H, "F");
    }
    setColor(DARK);
    normal(8.5);
    doc.text(String(i + 1), COL.sno.x + COL.sno.w / 2, y + 5, { align: "center" });
    const descText = doc.splitTextToSize(String(item.description), COL.desc.w - 2);
    doc.text(descText[0] ?? "", COL.desc.x + 2, y + 5);
    doc.text(String(item.days), COL.days.x + COL.days.w / 2, y + 5, { align: "center" });
    doc.text(String(item.qty), COL.qty.x + COL.qty.w / 2, y + 5, { align: "center" });
    doc.text(toNumber(item.rate).toLocaleString("en-IN"), COL.rate.x + COL.rate.w - 1, y + 5, { align: "right" });
    doc.text(toNumber(item.amount).toLocaleString("en-IN"), MR - 2, y + 5, { align: "right" });
    y += ROW_H;
  });

  y += 2;
  const footerNeeded = totals.discount > 0 ? 36 : 25;
  if (y + footerNeeded > PH - 75) {
    doc.addPage();
    y = 15;
  }

  /* ── Subtotal / discount (only when a discount is given) ── */
  if (totals.discount > 0) {
    normal(8.5);
    setColor(DARK);
    doc.text("Subtotal", COL.rate.x + COL.rate.w - 1, y + 4.5, { align: "right" });
    doc.text(formatMoney(totals.subtotal), MR - 3, y + 4.5, { align: "right" });
    y += 6;
    doc.text("Discount", COL.rate.x + COL.rate.w - 1, y + 4.5, { align: "right" });
    doc.text("- " + formatMoney(totals.discount), MR - 3, y + 4.5, { align: "right" });
    y += 7;
  }

  /* ── TOTAL ROW ── */
  setFill(ACCENT);
  doc.rect(ML, y, CW, 9, "F");
  setColor([255, 255, 255]);
  bold(10);
  doc.text("TOTAL", COL.rate.x + COL.rate.w - 1, y + 6.5, { align: "right" });
  // "Rs." rather than "₹": jsPDF's built-in fonts have no rupee glyph.
  doc.text(formatMoney(totals.total), MR - 3, y + 6.5, { align: "right" });
  y += 13;

  /* ── Amount in words ── */
  setFill(LIGHT);
  doc.rect(ML, y, CW, 8, "F");
  setColor(MID);
  bold(7.5);
  doc.text("Amount in Words:", ML + 3, y + 5);
  setColor(DARK);
  normal(8);
  doc.text(numberToWords(totals.total), ML + 42, y + 5);
  y += 12;

  /* ── Paid / balance (partial payments) ── */
  if (paymentStatus === "partial" && toNumber(amountPaid) > 0) {
    normal(8.5);
    setColor(DARK);
    doc.text("Received", COL.rate.x + COL.rate.w - 1, y + 1, { align: "right" });
    doc.text(formatMoney(amountPaid), MR - 3, y + 1, { align: "right" });
    bold(8.5);
    doc.text("Balance due", COL.rate.x + COL.rate.w - 1, y + 6, { align: "right" });
    doc.text(formatMoney(totals.total - toNumber(amountPaid)), MR - 3, y + 6, { align: "right" });
    y += 10;
  }

  /* ── TERMS + QR + BANK + STAMP (pinned to the bottom) ── */
  const FOOTER_TOP = PH - 70;
  let ty = FOOTER_TOP + 5;
  setColor(DARK);
  bold(8);
  doc.text("Terms & Conditions", ML, ty);
  ty += 5;
  normal(7);
  INVOICE_TERMS.forEach((t) => {
    doc.text(t, ML, ty);
    ty += 4.2;
  });

  const QR_W = 28;
  const QR_H = 28;
  const QR_X = MR - QR_W;
  const STAMP_H = 22;
  const QR_Y = PH - STAMP_H - QR_H - 8;
  setColor(DARK);
  bold(7);
  doc.text("Scan to Pay", QR_X + QR_W / 2, QR_Y - 2, { align: "center" });
  doc.addImage(paymentQR, "JPEG", QR_X, QR_Y, QR_W, QR_H);

  const BD_X = MR - QR_W - 58;
  let bdY = QR_Y + 5;
  bold(7.5);
  doc.text("Bank Details", BD_X, bdY);
  bdY += 5;
  normal(7.5);
  doc.text("Bank:   " + bank.bankName, BD_X, bdY);
  bdY += 4.5;
  doc.text("A/c No: " + bank.accountNumber, BD_X, bdY);
  bdY += 4.5;
  doc.text("IFSC:   " + bank.ifscCode, BD_X, bdY);

  const STAMP_W = 42;
  const STAMP_X = MR - STAMP_W;
  const STAMP_Y = PH - STAMP_H - 5;
  doc.addImage(stamp, "JPEG", STAMP_X, STAMP_Y, STAMP_W, STAMP_H);
  normal(7);
  doc.text("Authorised Signatory", STAMP_X + STAMP_W / 2, PH - 4, { align: "center" });

  /* ── Page border on every page ── */
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    setDraw(ACCENT);
    doc.setLineWidth(0.5);
    doc.rect(8, 5, PW - 16, PH - 10);
  }

  if (save) doc.save(`invoice_${invoiceNo ?? "draft"}.pdf`);
  return doc;
};

// Downloads the PDF for an invoice row from the database.
export const downloadInvoicePdf = (invoice) =>
  generatePDF({
    items: invoice.items || [],
    eventDate: invoice.event_date,
    eventVenue: invoice.event_venue ?? "",
    invoiceNo: invoice.id,
    invoiceDate: invoice.invoice_date,
    customerName: invoice.customer_name ?? "",
    customerAddress: invoice.customer_address ?? "",
    customerPhone: invoice.customer_phone ?? "",
    discount: discountFromRow(invoice),
    paymentStatus: invoice.payment_status,
    amountPaid: invoice.amount_paid,
  });

/* ============================================================
   QUOTATION PDF — the established quotation layout
   ============================================================ */
export const generateQuotationPDF = (options) => {
  const {
    items: rawItems = [],
    eventDate = "",
    eventVenue = "",
    quotationNo = "",
    quotationDate = "",
    validUntil = "",
    customerName = "",
    customerAddress = "",
    customerPhone = "",
    discount = 0,
    save = true,
  } = options || {};

  const items = cleanItems(rawItems);
  const totals = computeTotals(items, discount);
  if (items.length === 0 || totals.subtotal === 0) {
    toast.error("Add items with a valid price before making the PDF.", { autoClose: 2500 });
    return null;
  }

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const addWatermark = () => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(50);
    doc.setTextColor(230, 230, 230);
    doc.text("QUOTATION", pageWidth / 2, pageHeight / 2, { angle: 45, align: "center" });
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
  };
  addWatermark();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Quotation", 14, 15);

  const pxToMm = 0.264583;
  const imgSize = 80 * pxToMm;
  doc.addImage(ganesha, "JPEG", (pageWidth - imgSize) / 2, 5, imgSize, imgSize);

  doc.setFontSize(10);
  doc.text("Mob", 160, 15);
  doc.setFont("helvetica", "normal");
  doc.text("7888915584", 170, 15);
  doc.text("7986584344", 170, 20);

  doc.setFont("times", "bold");
  doc.setFontSize(20);
  doc.text(BUSINESS.name, 61, 35);

  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Deals in :", 14, 42);
  doc.setFont("helvetica", "normal");
  doc.text("Audio / Visual For Events/Conferences/ Exhibitions/Seminars", 35, 42);
  doc.text("All Electrical Accessories Retail Trade", 14, 47);

  doc.setFont("helvetica", "bold");
  doc.text("Address:", 14, 52);
  doc.setFont("helvetica", "normal");
  doc.text("Shop No. - 3 Jarnail Enclave Zirakpur Bhabat Road Mohali -140603", 35, 52);

  let yPos = 57;
  doc.setFont("helvetica", "bold");
  doc.text("Email ID:", 14, yPos);
  doc.setFont("helvetica", "normal");
  doc.text(BUSINESS.email, 35, yPos);
  yPos += 8;

  doc.setFont("helvetica", "bold");
  doc.text("Event Date:", 14, yPos);
  doc.setFont("helvetica", "normal");
  doc.text(formatInvoiceDate(eventDate) || "", 35, yPos);
  yPos += 8;

  doc.setFont("helvetica", "bold");
  doc.text("Event Venue:  ", 14, yPos);
  doc.setFont("helvetica", "normal");
  doc.text(doc.splitTextToSize(String(eventVenue), 55)[0] ?? "", 38, yPos);
  yPos += 10;

  doc.setFont("helvetica", "bold");
  doc.text("Quotation No.:", 14, yPos);
  doc.setFont("helvetica", "normal");
  doc.text(String(quotationNo), 40, yPos);
  yPos += 8;

  doc.setFont("helvetica", "bold");
  doc.text("Quotation Date:", 14, yPos);
  doc.setFont("helvetica", "normal");
  doc.text(formatInvoiceDate(quotationDate) || "", 40, yPos);
  yPos += 8;
  if (validUntil) {
    doc.setFont("helvetica", "bold");
    doc.text("Valid Until:", 14, yPos);
    doc.setFont("helvetica", "normal");
    doc.text(formatInvoiceDate(validUntil) || "", 40, yPos);
    yPos += 8;
  }

  doc.text(`M/s ${customerName}`, 100, yPos - 16 - (validUntil ? 8 : 0));
  doc.text(doc.splitTextToSize(`Address: ${customerAddress}`, 95)[0] ?? "", 100, yPos - 8 - (validUntil ? 8 : 0));
  doc.text(`Phone Number: ${customerPhone}`, 100, yPos - (validUntil ? 8 : 0));
  yPos += 10;

  const drawTableHeader = () => {
    doc.setFont("helvetica", "bold");
    doc.text("S.No.", 14, yPos);
    doc.text("DESCRIPTION", 30, yPos);
    doc.text("Days", 100, yPos);
    doc.text("Qty.", 120, yPos);
    doc.text("Rate", 140, yPos);
    doc.text("Amount", 170, yPos);
    yPos += 3;
    doc.line(14, yPos, 190, yPos);
    yPos += 5;
  };
  drawTableHeader();

  items.forEach((item, index) => {
    if (yPos > 260) {
      doc.addPage();
      addWatermark();
      yPos = 20;
      drawTableHeader();
    }
    doc.setFont("helvetica", "normal");
    doc.text(String(index + 1), 14, yPos);
    doc.text(doc.splitTextToSize(String(item.description), 66)[0] ?? "", 30, yPos);
    doc.text(String(item.days), 100, yPos);
    doc.text(String(item.qty), 120, yPos);
    doc.text(toNumber(item.rate).toLocaleString("en-IN"), 140, yPos);
    doc.text(toNumber(item.amount).toLocaleString("en-IN"), 170, yPos);
    yPos += 7;
  });

  doc.setFont("helvetica", "bold");
  doc.line(14, yPos, 190, yPos);
  yPos += 7;
  if (totals.discount > 0) {
    doc.setFont("helvetica", "normal");
    doc.text("Subtotal", 140, yPos);
    doc.text(totals.subtotal.toLocaleString("en-IN"), 170, yPos);
    yPos += 6;
    doc.text("Discount", 140, yPos);
    doc.text("- " + totals.discount.toLocaleString("en-IN"), 170, yPos);
    yPos += 7;
    doc.setFont("helvetica", "bold");
  }
  doc.text("Total", 140, yPos);
  doc.text(totals.total.toLocaleString("en-IN"), 170, yPos);
  yPos += 10;

  doc.text(`Rupees in words: ${numberToWords(totals.total)}`, 14, yPos);
  yPos += 15;

  doc.setFont("helvetica", "bold");
  doc.text("Terms & Conditions:", 14, yPos);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  QUOTATION_TERMS.forEach((term) => {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
      addWatermark();
      doc.setFontSize(8);
    }
    doc.text(term, 16, (yPos += 6));
  });

  doc.setFontSize(10);
  doc.text("E. & O. E.", 14, pageHeight - 20);
  doc.addImage(stamp, "JPEG", pageWidth - 50, pageHeight - 40, 50, 30);

  if (save) doc.save(`quotation_${quotationNo || "draft"}.pdf`);
  return doc;
};

/* ============================================================
   QUOTATIONS (table public.quotation, migration 004)
   ============================================================ */
export const QUOTATION_STATUSES = {
  draft: { label: "Draft", tone: "neutral" },
  sent: { label: "Sent", tone: "info" },
  accepted: { label: "Accepted", tone: "success" },
  rejected: { label: "Rejected", tone: "danger" },
  converted: { label: "Converted to invoice", tone: "brand" },
};

export const QUOTATION_MIGRATION_HINT =
  "Saved quotations need the quotation table: run supabase/migrations/004_quotations.sql in the Supabase SQL Editor. Downloading the PDF still works.";

// True when the table itself is missing (migration not run).
export const isMissingTableError = (error) =>
  !!error && (error.code === "42P01" || error.code === "PGRST205" || /relation .* does not exist|could not find the table/i.test(error.message || ""));

const addDays = (iso, days) => {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(String(iso)) ? new Date(`${iso}T00:00:00`) : new Date(iso);
  if (isNaN(d)) return "";
  d.setDate(d.getDate() + days);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const emptyQuotationForm = () => {
  const today = todayISO();
  return {
    id: null,
    quotationDate: today,
    validUntil: addDays(today, 30),
    eventDate: today,
    eventVenue: "",
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    items: [emptyItem()],
    discount: "",
    notes: "",
    status: "draft",
    invoiceId: null,
  };
};

export const quotationRowToForm = (row) => ({
  id: row.id,
  quotationDate: row.quotation_date || todayISO(),
  validUntil: row.valid_until || "",
  eventDate: row.event_date || "",
  eventVenue: row.event_venue ?? "",
  customerName: row.customer_name ?? "",
  customerPhone: row.customer_phone ?? "",
  customerAddress: row.customer_address ?? "",
  items: normaliseItems(row.items?.length ? row.items : [emptyItem()]),
  discount: discountFromRow(row) || "",
  notes: row.notes ?? "",
  status: QUOTATION_STATUSES[row.status] ? row.status : "draft",
  invoiceId: row.invoice_id ?? null,
});

export const quotationFormToRow = (form) => {
  const items = cleanItems(form.items);
  const { total } = computeTotals(items, form.discount);
  return {
    quotation_date: form.quotationDate || todayISO(),
    valid_until: form.validUntil || null,
    event_date: form.eventDate || null,
    event_venue: form.eventVenue?.trim() ?? "",
    customer_name: form.customerName?.trim() ?? "",
    customer_phone: form.customerPhone?.trim() ?? "",
    customer_address: form.customerAddress?.trim() ?? "",
    items,
    amount: total,
    notes: form.notes?.trim() || null,
    status: QUOTATION_STATUSES[form.status] ? form.status : "draft",
    updated_at: new Date().toISOString(),
  };
};

// Quotation form → invoice form (for "Convert to invoice").
export const quotationToInvoiceForm = (form) => ({
  ...emptyInvoiceForm(),
  eventDate: form.eventDate || todayISO(),
  eventVenue: form.eventVenue ?? "",
  customerName: form.customerName ?? "",
  customerPhone: form.customerPhone ?? "",
  customerAddress: form.customerAddress ?? "",
  items: normaliseItems(form.items),
  discount: form.discount ?? "",
  notes: [form.id ? `From quotation #${form.id}` : "From a quotation", form.notes].filter(Boolean).join("\n"),
});

export const validateQuotationForm = (form) => {
  const errors = validateInvoiceForm({ ...form, invoiceDate: form.quotationDate, paymentStatus: "pending" });
  if (errors.invoiceDate) {
    errors.quotationDate = "Pick the quotation date.";
    delete errors.invoiceDate;
  }
  if (form.validUntil && form.quotationDate && form.validUntil < form.quotationDate) errors.validUntil = "Valid-until can't be before the quotation date.";
  return errors;
};

export const fetchNextQuotationNumber = async () => {
  const { data, error } = await supabase().from("quotation").select("id").order("id", { ascending: false }).limit(1);
  if (error) throw error;
  return (data?.[0]?.id ?? 0) + 1;
};

export const fetchQuotationById = async (id) => {
  const { data, error } = await supabase().from("quotation").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
};

// Latest quotations, optionally filtered by number, name or phone.
export const fetchRecentQuotations = async ({ search = "", limit = 20 } = {}) => {
  let q = supabase()
    .from("quotation")
    .select("id, created_at, quotation_date, valid_until, customer_name, customer_phone, amount, status, invoice_id, items, event_date, event_venue, customer_address, notes")
    .order("id", { ascending: false })
    .limit(limit);
  const s = String(search).trim();
  if (s) {
    const safe = s.replace(/[,()]/g, " ");
    q = /^\d+$/.test(s) ? q.or(`id.eq.${s},customer_phone.ilike.%${safe}%`) : q.or(`customer_name.ilike.%${safe}%,customer_phone.ilike.%${safe}%`);
  }
  const { data, error } = await q;
  if (error) throw error;
  return data || [];
};

export const saveQuotation = async (form) => {
  const row = quotationFormToRow(form);
  const q = supabase().from("quotation");
  const { data, error } = form.id
    ? await q.update(row).eq("id", form.id).select().single()
    : await q.insert({ ...row, created_at: new Date().toISOString() }).select().single();
  if (error) throw error;
  return data;
};

// After the converted invoice is saved: link it and mark the quotation converted.
export const markQuotationConverted = async (quotationId, invoiceId) => {
  const { error } = await supabase()
    .from("quotation")
    .update({ status: "converted", invoice_id: invoiceId, updated_at: new Date().toISOString() })
    .eq("id", quotationId);
  if (error) throw error;
};
