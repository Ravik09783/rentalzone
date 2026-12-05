"use client";

import { useCallback, useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { SORTS, buildSearchFilter, financialYearStart, isMissingColumnError, toISODate } from "./utils";

// Data access for the invoices list. Everything goes through the signed-in
// browser client; RLS decides what the admin may read or change.

const BATCH = 1000;

// Walks a query in pages of 1000 (PostgREST's default max) until it runs dry.
export async function fetchAll(makeQuery, pageSize = BATCH) {
  const rows = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await makeQuery().range(from, from + pageSize - 1);
    if (error) throw error;
    rows.push(...(data ?? []));
    if (!data || data.length < pageSize) break;
  }
  return rows;
}

// Builds the filtered list query (without paging) from the URL filters.
export function applyFilters(query, filters, hasStatus) {
  let q = query;
  const search = buildSearchFilter(filters.q);
  if (search) q = q.or(search);
  if (filters.from) q = q.gte("invoice_date", filters.from);
  if (filters.to) q = q.lte("invoice_date", filters.to);
  if (hasStatus && filters.status) q = q.eq("payment_status", filters.status);
  return q;
}

export function applySort(query, sortKey) {
  const sort = SORTS[sortKey] ?? SORTS.newest;
  let q = query.order(sort.column, { ascending: sort.ascending, nullsFirst: false });
  if (sort.column !== "id") q = q.order("id", { ascending: sort.ascending });
  return q;
}

// Generic "fetch when the key changes" hook. `loading` is derived from whether
// the loaded key matches the requested one, so nothing is set inside the effect.
export function useQuery(key, fetcher, enabled = true) {
  const [state, setState] = useState({ key: null, data: null, error: null });
  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;
    fetcher().then(
      (data) => {
        if (!cancelled) setState({ key, data, error: null });
      },
      (error) => {
        if (!cancelled) setState({ key, data: null, error });
      }
    );
    return () => {
      cancelled = true;
    };
  }, [key, fetcher, enabled]);
  const patch = useCallback((fn) => setState((s) => ({ ...s, data: fn(s.data) })), []);
  return { data: state.data, error: state.error, loading: enabled && state.key !== key, patch };
}

// Does the invoice table have payment_status / amount_paid / notes yet
// (migration 003)? null = unknown, true/false once probed.
export function usePaymentColumns() {
  const fetcher = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("invoice").select("payment_status").limit(1);
    if (!error) return true;
    if (isMissingColumnError(error)) return false;
    throw error;
  }, []);
  const { data } = useQuery("payment-columns", fetcher);
  return data; // null while probing
}

export function useInvoiceList(filters, hasStatus, version) {
  const key = JSON.stringify([filters, hasStatus, version]);
  const fetcher = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    const from = (filters.page - 1) * filters.size;
    let q = applyFilters(supabase.from("invoice").select("*", { count: "exact" }), filters, hasStatus);
    q = applySort(q, filters.sort).range(from, from + filters.size - 1);
    const { data, error, count } = await q;
    if (error) throw error;
    return { rows: data ?? [], count: count ?? 0 };
  }, [filters, hasStatus]);
  return useQuery(key, fetcher, hasStatus !== null);
}

export function useKpis(hasStatus, version) {
  const fetcher = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    const now = new Date();
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const since = toISODate(new Date(Math.min(financialYearStart(now), lastMonthStart)));
    const columns = hasStatus ? "id, invoice_date, amount, payment_status" : "id, invoice_date, amount";
    const recent = await fetchAll(() =>
      supabase.from("invoice").select(columns).gte("invoice_date", since).order("id", { ascending: true })
    );
    let outstanding = null;
    if (hasStatus) {
      outstanding = await fetchAll(() =>
        supabase
          .from("invoice")
          .select("id, amount, amount_paid, payment_status")
          .in("payment_status", ["pending", "partial"])
          .order("id", { ascending: true })
      );
    }
    return { recent, outstanding, now: now.toISOString() };
  }, [hasStatus]);
  return useQuery(`kpis:${hasStatus}:${version}`, fetcher, hasStatus !== null);
}

export function useAnalyticsRows(enabled, version) {
  const fetcher = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    return fetchAll(() =>
      supabase
        .from("invoice")
        .select("id, created_at, invoice_date, amount, customer_name, items")
        .order("id", { ascending: true })
    );
  }, []);
  return useQuery(`analytics:${version}`, fetcher, enabled);
}

// Export: every row matching the current filter, in batches of 1000.
export async function fetchAllFiltered(filters, hasStatus) {
  const supabase = getSupabaseBrowserClient();
  return fetchAll(() => applySort(applyFilters(supabase.from("invoice").select("*"), filters, hasStatus), filters.sort));
}

export async function updatePayment(id, { payment_status, amount_paid }) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("invoice")
    .update({ payment_status, amount_paid, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}
