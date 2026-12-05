"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PAGE_SIZES, SORTS, STATUS_KEYS, isISODate } from "./utils";

// The list's state lives in the URL (?q=&from=&to=&status=&sort=&size=&page=&tab=)
// so filters survive reloads and can be shared. Must render inside <Suspense>.
export const DEFAULTS = { q: "", from: "", to: "", status: "", sort: "newest", size: 25, page: 1, tab: "list" };

export function readFilters(params) {
  const size = Number(params.get("size"));
  const page = Number(params.get("page"));
  const sort = params.get("sort");
  const status = params.get("status") ?? "";
  const from = params.get("from") ?? "";
  const to = params.get("to") ?? "";
  return {
    q: params.get("q") ?? "",
    from: isISODate(from) ? from : "",
    to: isISODate(to) ? to : "",
    status: STATUS_KEYS.includes(status) ? status : "",
    sort: sort && SORTS[sort] ? sort : DEFAULTS.sort,
    size: PAGE_SIZES.includes(size) ? size : DEFAULTS.size,
    page: Number.isInteger(page) && page > 0 ? page : 1,
    tab: params.get("tab") === "analytics" ? "analytics" : "list",
  };
}

export default function useInvoiceFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(() => readFilters(searchParams), [searchParams]);

  const update = useCallback(
    (patch) => {
      const next = { ...readFilters(searchParams), ...patch };
      // Any change other than paging starts again from page 1.
      if (!("page" in patch)) next.page = 1;
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(next)) {
        if (value === "" || value == null || value === DEFAULTS[key]) continue;
        params.set(key, String(value));
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const reset = useCallback(() => update({ ...DEFAULTS, tab: filters.tab }), [update, filters.tab]);

  const activeCount = (filters.q ? 1 : 0) + (filters.from || filters.to ? 1 : 0) + (filters.status ? 1 : 0);

  return { filters, update, reset, activeCount };
}
