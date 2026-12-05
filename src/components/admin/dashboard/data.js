import "server-only";

import { monthKey, recentMonthKeys, monthLabel, toNumber } from "@/components/admin/shell/format";

// Everything the dashboard shows, computed from the signed-in client in one
// round of parallel queries. Each part degrades on its own: a missing table or
// column (migration 003 not run yet) is reported, never thrown.

export const isMissingRelation = (error) =>
  Boolean(error) && (error.code === "42P01" || error.code === "PGRST205" || /relation .* does not exist|could not find the table/i.test(error.message ?? ""));

export const isMissingColumn = (error, column) =>
  Boolean(error) && (error.code === "42703" || error.code === "PGRST204" || new RegExp(`column .*${column}|${column}.* column`, "i").test(error.message ?? ""));

const MONTHS = 6;

export async function loadDashboard(supabase) {
  const months = recentMonthKeys(MONTHS);
  const [startYear, startMonth] = months[0].split("-").map(Number);
  // A day of slack so the Indian month boundary is never cut off.
  const since = new Date(Date.UTC(startYear, startMonth - 1, 1) - 24 * 3600 * 1000).toISOString();

  const [periodRes, recentRes, pendingRes, enquiriesRes, newCountRes, contentRes] = await Promise.all([
    supabase.from("invoice").select("id, amount, created_at, invoice_date").gte("created_at", since),
    supabase.from("invoice").select("*").order("created_at", { ascending: false }).limit(5),
    supabase.from("invoice").select("amount, amount_paid").in("payment_status", ["pending", "partial"]),
    supabase.from("enquiries").select("*").order("created_at", { ascending: false }).limit(5),
    supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("site_content").select("slug, updated_at"),
  ]);

  // Revenue by month.
  const byMonth = Object.fromEntries(months.map((key) => [key, { key, label: monthLabel(key), longLabel: monthLabel(key, { long: true }), total: 0, count: 0 }]));
  for (const inv of periodRes.data ?? []) {
    const key = monthKey(inv.created_at);
    if (key && byMonth[key]) {
      byMonth[key].total += toNumber(inv.amount);
      byMonth[key].count += 1;
    }
  }
  const revenue = months.map((key) => byMonth[key]);
  const thisMonth = revenue[revenue.length - 1];
  const lastMonth = revenue[revenue.length - 2];

  // Pending payments (needs migration 003).
  let pending = { available: true, total: 0, count: 0 };
  if (pendingRes.error) {
    pending = {
      available: false,
      total: 0,
      count: 0,
      needsMigration: isMissingColumn(pendingRes.error, "payment_status") || isMissingColumn(pendingRes.error, "amount_paid"),
      error: pendingRes.error.message,
    };
  } else {
    for (const row of pendingRes.data ?? []) {
      const due = toNumber(row.amount) - toNumber(row.amount_paid);
      if (due > 0) {
        pending.total += due;
        pending.count += 1;
      }
    }
  }

  const enquiriesMissing = isMissingRelation(enquiriesRes.error);

  return {
    months,
    revenue,
    thisMonth,
    lastMonth,
    invoicesError: periodRes.error?.message ?? recentRes.error?.message ?? null,
    recentInvoices: recentRes.data ?? [],
    pending,
    enquiries: {
      missing: enquiriesMissing,
      error: enquiriesRes.error?.message ?? null,
      recent: enquiriesRes.data ?? [],
      newCount: newCountRes.error ? null : newCountRes.count ?? 0,
    },
    pages: {
      error: contentRes.error?.message ?? null,
      customised: contentRes.data?.length ?? 0,
      savedAt: Object.fromEntries((contentRes.data ?? []).map((r) => [r.slug, r.updated_at])),
    },
  };
}
