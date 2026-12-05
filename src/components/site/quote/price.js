// Prices are free text the admin types ("₹4,500/day", "Price on request").
// These helpers pull a number out when there is one so the quote list can show
// an estimate; anything that doesn't parse is simply shown as written.

export function parsePrice(text) {
  if (!text) return null;
  const match = String(text).match(/(\d[\d,]*(?:\.\d+)?)/);
  if (!match) return null;
  const amount = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const suffix = String(text).slice(match.index + match[1].length).trim();
  return { amount, suffix };
}

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export const formatINR = (amount) => `₹${inr.format(Math.round(amount))}`;

// Splits "₹4,500/day" into its parts for display: the amount styled big, the
// "/day" suffix small. Falls back to the whole string as the amount.
export function splitPrice(text) {
  const parsed = parsePrice(text);
  if (!parsed) return { amount: String(text ?? ""), suffix: "" };
  const str = String(text);
  const idx = str.indexOf(parsed.suffix);
  const head = parsed.suffix && idx > 0 ? str.slice(0, idx) : str;
  return { amount: head.trim(), suffix: parsed.suffix };
}

// Stable id for an item in the quote list.
export const quoteItemId = (category, name) =>
  `${category ?? ""}::${name ?? ""}`.toLowerCase().replace(/\s+/g, "-");
