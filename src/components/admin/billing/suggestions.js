"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { toNumber } from "@/lib/invoice";

// Autocomplete data for the invoice form, built from past invoices.
//
// One pass over the `invoice` table (id, created_at, customer_name,
// customer_phone, customer_address, items) gives two indexes:
//   customers: distinct name+phone, with address, how many invoices, last date
//   items:     distinct description, with count, last date, last rate, typical days
// Each entry's base score = count + recency boost (fresh invoices float up);
// a query adds a match-quality tier (prefix > word start > anywhere).
// The index is cached in module memory and sessionStorage for 10 minutes and
// rebuilt after a save.

const CACHE_KEY = "rz.invoice-suggestions.v1";
const TTL_MS = 10 * 60 * 1000;
const PAGE = 1000;

export const normalise = (s) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
export const digitsOf = (s) => String(s ?? "").replace(/\D/g, "");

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

  for (const row of rows) {
    const at = new Date(row.created_at || 0).getTime() || 0;
    const name = String(row.customer_name ?? "").replace(/\s+/g, " ").trim();
    const phone = String(row.customer_phone ?? "").trim();
    const address = String(row.customer_address ?? "").replace(/\s+/g, " ").trim();

    if (name) {
      const key = `${normalise(name)}|${digitsOf(phone)}`;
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
      if (!desc) continue;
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
    invoices: rows.length,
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

export function searchCustomers(index, query, limit = 8) {
  if (!index) return [];
  const q = normalise(query);
  const qd = digitsOf(query);
  const out = [];
  for (const c of index.customers) {
    let tier = 0;
    if (q) tier = Math.max(tier, matchTier(c.nameKey, q));
    if (qd.length >= 3) tier = Math.max(tier, matchTier(c.phoneKey, qd));
    if (!q && !qd) tier = 1;
    if (!tier) continue;
    out.push({ ...c, rank: tier * 1000 + c.score });
  }
  return out.sort((a, b) => b.rank - a.rank).slice(0, limit);
}

export function searchItems(index, query, limit = 8) {
  if (!index) return [];
  const q = normalise(query);
  const out = [];
  for (const e of index.items) {
    const tier = q ? matchTier(e.key, q) : 1;
    if (!tier) continue;
    out.push({ ...e, rank: tier * 1000 + e.score });
  }
  return out.sort((a, b) => b.rank - a.rank).slice(0, limit);
}

/* ─── Store (module memory + sessionStorage) ─── */

let state = { index: null, status: "idle", error: null }; // idle | loading | ready | error
const listeners = new Set();
let inflight = null;

const emit = () => listeners.forEach((l) => l());
const setState = (patch) => {
  state = { ...state, ...patch };
  emit();
};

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

async function fetchAllRows() {
  const supabase = getSupabaseBrowserClient();
  const rows = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("invoice")
      .select("id, created_at, customer_name, customer_phone, customer_address, items")
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < PAGE) break;
  }
  return rows;
}

// Loads the index (from cache when fresh). `force` rebuilds from the database.
export function loadSuggestions({ force = false } = {}) {
  if (typeof window === "undefined") return Promise.resolve(null);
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
const serverSnapshot = { index: null, status: "idle", error: null };
const getServerSnapshot = () => serverSnapshot;

// { index, status, searchCustomers(q), searchItems(q), refresh() }
export function useSuggestions() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const customers = useCallback((q, limit) => searchCustomers(snap.index, q, limit), [snap.index]);
  const items = useCallback((q, limit) => searchItems(snap.index, q, limit), [snap.index]);

  return { index: snap.index, status: snap.status, error: snap.error, searchCustomers: customers, searchItems: items, refresh: refreshSuggestions };
}
