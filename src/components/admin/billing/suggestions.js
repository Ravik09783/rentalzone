"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { isMissingColumnError, isMissingTableError, toNumber } from "@/lib/invoice";

// Autocomplete data for the invoice form, built from past invoices.
//
// One pass over the `invoice` table (id, created_at, customer_name,
// customer_phone, customer_address, items, payment_status) gives two indexes:
//   customers: distinct name+phone, with address, how many invoices, last date
//   items:     distinct description, with count, last date, last rate, typical days
// Each entry's base score = count + recency boost (fresh invoices float up);
// a query adds a match-quality tier (prefix > word start > anywhere).
//
// Rows that are not real business are left out of both indexes: seed rows
// ("Dummy Customer 12"), test rows ("test", "demo 2"), cancelled invoices
// (when the payment_status column exists) and blank/test item descriptions.
// An invoice with a blank customer name still contributes its items.
// The owner can also hide a suggestion from the list ("×"); that list lives
// in localStorage and applies on top of the index.
//
// The index is cached in module memory and sessionStorage for 10 minutes and
// rebuilt after a save.

const CACHE_KEY = "rz.invoice-suggestions.v2";
const HIDDEN_KEY = "rz-billing-hidden-suggestions";
const TTL_MS = 10 * 60 * 1000;
const PAGE = 1000;

export const DUMMY_NAME = /^\s*dummy\b/i;
export const TEST_NAME = /^\s*(test|testing|demo|sample)\s*\d*\s*$/i;
export const isJunkName = (s) => DUMMY_NAME.test(s ?? "") || TEST_NAME.test(s ?? "");

export const normalise = (s) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
export const digitsOf = (s) => String(s ?? "").replace(/\D/g, "");
export const customerKey = (name, phone) => `${normalise(name)}|${digitsOf(phone)}`;

const DAY = 86400000;
// +5 for an invoice from today, +2.5 at a month, ~+0.4 at a year.
const recencyBoost = (lastAt) => {
  const ageDays = Math.max(0, (Date.now() - lastAt) / DAY);
  return 5 / (1 + ageDays / 30);
};

const mode = (counts) => {
  let best = "";
  let n = -1;
  for (const [k, v] of Object.entries(counts)) if (v > n) ((best = k), (n = v));
  return best;
};

export function buildIndex(rows) {
  const customers = new Map();
  const items = new Map();
  let used = 0;

  for (const row of rows) {
    const name = String(row.customer_name ?? "").replace(/\s+/g, " ").trim();
    if (isJunkName(name)) continue;
    if (row.payment_status === "cancelled") continue;
    used += 1;

    const at = new Date(row.created_at || 0).getTime() || 0;
    const phone = String(row.customer_phone ?? "").trim();
    const address = String(row.customer_address ?? "").replace(/\s+/g, " ").trim();

    if (name) {
      const key = customerKey(name, phone);
      const c = customers.get(key) || { key, name, phone, address, count: 0, lastAt: 0, lastId: null };
      c.count += 1;
      if (at >= c.lastAt) {
        c.lastAt = at;
        c.lastId = row.id;
        c.name = name;
        if (phone) c.phone = phone;
        if (address) c.address = address;
      } else {
        if (!c.phone && phone) c.phone = phone;
        if (!c.address && address) c.address = address;
      }
      customers.set(key, c);
    }

    for (const it of Array.isArray(row.items) ? row.items : []) {
      const desc = String(it?.description ?? "").replace(/\s+/g, " ").trim();
      if (!desc || isJunkName(desc)) continue;
      const key = normalise(desc);
      const e = items.get(key) || { key, description: desc, count: 0, lastAt: 0, lastRate: "", lastQty: "", daysCounts: {} };
      e.count += 1;
      const rate = toNumber(it.rate);
      const days = toNumber(it.days);
      const qty = toNumber(it.qty);
      if (!Number.isNaN(days)) e.daysCounts[days] = (e.daysCounts[days] || 0) + 1;
      if (at >= e.lastAt) {
        e.lastAt = at;
        e.description = desc;
        if (!Number.isNaN(rate)) e.lastRate = rate;
        if (!Number.isNaN(qty)) e.lastQty = qty;
      } else if (e.lastRate === "" && !Number.isNaN(rate)) e.lastRate = rate;
      items.set(key, e);
    }
  }

  const finish = (e) => ({ ...e, score: e.count + recencyBoost(e.lastAt) });
  return {
    builtAt: Date.now(),
    invoices: used,
    scanned: rows.length,
    customers: [...customers.values()].map((c) => finish({ ...c, nameKey: normalise(c.name), phoneKey: digitsOf(c.phone) })),
    items: [...items.values()].map((e) => finish({ ...e, typicalDays: mode(e.daysCounts) || "", daysCounts: undefined })),
  };
}

// Match quality: 3 = starts with query, 2 = a word starts with it, 1 = contains it.
const matchTier = (haystack, q) => {
  if (!q) return 1;
  if (haystack.startsWith(q)) return 3;
  if (haystack.includes(` ${q}`)) return 2;
  if (haystack.includes(q)) return 1;
  return 0;
};

export function searchCustomers(index, query, limit = 8, hidden = EMPTY_HIDDEN) {
  if (!index) return [];
  const q = normalise(query);
  const qd = digitsOf(query);
  const out = [];
  for (const c of index.customers) {
    if (hidden.customers[c.key]) continue;
    let tier = 0;
    if (q) tier = Math.max(tier, matchTier(c.nameKey, q));
    if (qd.length >= 3) tier = Math.max(tier, matchTier(c.phoneKey, qd));
    if (!q && !qd) tier = 1;
    if (!tier) continue;
    out.push({ ...c, rank: tier * 1000 + c.score });
  }
  return out.sort((a, b) => b.rank - a.rank).slice(0, limit);
}

export function searchItems(index, query, limit = 8, hidden = EMPTY_HIDDEN) {
  if (!index) return [];
  const q = normalise(query);
  const out = [];
  for (const e of index.items) {
    if (hidden.items[e.key]) continue;
    const tier = q ? matchTier(e.key, q) : 1;
    if (!tier) continue;
    out.push({ ...e, rank: tier * 1000 + e.score });
  }
  return out.sort((a, b) => b.rank - a.rank).slice(0, limit);
}

/* ─── Hidden suggestions (localStorage) ─── */

const EMPTY_HIDDEN = { customers: {}, items: {} };

const readHidden = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(HIDDEN_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return EMPTY_HIDDEN;
    return { customers: { ...(parsed.customers || {}) }, items: { ...(parsed.items || {}) } };
  } catch {
    return EMPTY_HIDDEN;
  }
};
const writeHidden = (hidden) => {
  try {
    localStorage.setItem(HIDDEN_KEY, JSON.stringify(hidden));
  } catch {
    /* ignore */
  }
};

export const hiddenCount = (hidden) => Object.keys(hidden.customers).length + Object.keys(hidden.items).length;

/* ─── Store (module memory + sessionStorage) ─── */

let state = { index: null, status: "idle", error: null, hidden: EMPTY_HIDDEN, hiddenLoaded: false }; // status: idle | loading | ready | error
const listeners = new Set();
let inflight = null;

const emit = () => listeners.forEach((l) => l());
const setState = (patch) => {
  state = { ...state, ...patch };
  emit();
};

// Hides one suggestion in this browser. kind: "customers" | "items"; key as stored on the suggestion.
export function hideSuggestion(kind, key) {
  const hidden = { ...state.hidden, [kind]: { ...state.hidden[kind], [key]: true } };
  writeHidden(hidden);
  setState({ hidden });
}

// Forgets every hidden suggestion. Returns how many were hidden.
export function clearHiddenSuggestions() {
  const n = hiddenCount(state.hidden);
  writeHidden(EMPTY_HIDDEN);
  setState({ hidden: EMPTY_HIDDEN });
  return n;
}

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.builtAt || Date.now() - parsed.builtAt > TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
};
const writeCache = (index) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(index));
  } catch {
    /* quota or private mode: memory cache still works */
  }
};

const BASE_COLUMNS = "id, created_at, customer_name, customer_phone, customer_address, items";

async function fetchTable(table, extraColumn) {
  const supabase = getSupabaseBrowserClient();
  const rows = [];
  let columns = extraColumn ? `${BASE_COLUMNS}, ${extraColumn}` : BASE_COLUMNS;
  for (let from = 0; ; from += PAGE) {
    let { data, error } = await supabase.from(table).select(columns).order("id", { ascending: true }).range(from, from + PAGE - 1);
    // The extra column arrives with a later migration; before that, read without it.
    if (error && from === 0 && extraColumn && isMissingColumnError(error)) {
      columns = BASE_COLUMNS;
      ({ data, error } = await supabase.from(table).select(columns).order("id", { ascending: true }).range(from, from + PAGE - 1));
    }
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < PAGE) break;
  }
  return rows;
}

// Invoices plus saved quotations (the quotation table may not exist yet).
async function fetchAllRows() {
  const invoices = await fetchTable("invoice", "payment_status");
  let quotations = [];
  try {
    quotations = await fetchTable("quotation", "status");
  } catch (error) {
    if (!isMissingTableError(error)) console.warn("Suggestions: quotations not included", error);
  }
  return invoices.concat(quotations.filter((q) => q.status !== "rejected").map((q) => ({ ...q, id: `q${q.id}` })));
}

// Loads the index (from cache when fresh). `force` rebuilds from the database.
export function loadSuggestions({ force = false } = {}) {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!state.hiddenLoaded) setState({ hidden: readHidden(), hiddenLoaded: true });
  if (!force) {
    if (state.index && Date.now() - state.index.builtAt < TTL_MS) return Promise.resolve(state.index);
    const cached = readCache();
    if (cached) {
      setState({ index: cached, status: "ready", error: null });
      return Promise.resolve(cached);
    }
  }
  if (inflight) return inflight;
  setState({ status: "loading", error: null });
  inflight = fetchAllRows()
    .then((rows) => {
      const index = buildIndex(rows);
      writeCache(index);
      setState({ index, status: "ready", error: null });
      return index;
    })
    .catch((error) => {
      console.error("Could not build invoice suggestions", error);
      setState({ status: "error", error });
      return state.index;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

// Call after saving an invoice so the new customer/items show up.
export function refreshSuggestions() {
  try {
    sessionStorage.removeItem(CACHE_KEY);
  } catch {
    /* ignore */
  }
  return loadSuggestions({ force: true });
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = () => state;
const serverSnapshot = { index: null, status: "idle", error: null, hidden: EMPTY_HIDDEN, hiddenLoaded: false };
const getServerSnapshot = () => serverSnapshot;

// { index, status, hidden, hiddenCount, searchCustomers(q), searchItems(q),
//   hideCustomer(c), hideItem(e), clearHidden(), refresh() }
export function useSuggestions() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const { index, hidden } = snap;
  const customers = useCallback((q, limit) => searchCustomers(index, q, limit, hidden), [index, hidden]);
  const items = useCallback((q, limit) => searchItems(index, q, limit, hidden), [index, hidden]);

  return {
    index,
    status: snap.status,
    error: snap.error,
    hidden,
    hiddenCount: hiddenCount(hidden),
    searchCustomers: customers,
    searchItems: items,
    hideCustomer: (c) => hideSuggestion("customers", c.key),
    hideItem: (e) => hideSuggestion("items", e.key),
    clearHidden: clearHiddenSuggestions,
    refresh: refreshSuggestions,
  };
}
