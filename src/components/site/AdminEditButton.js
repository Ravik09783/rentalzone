"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PenLine } from "lucide-react";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

// Page path -> editor slug, from the schemas ("site" has no page of its own).
const PAGE_BY_PATH = Object.fromEntries(
  Object.entries(PAGE_SCHEMAS)
    .filter(([slug]) => slug !== "site")
    .map(([slug, page]) => [page.path, slug])
);

// Shows "Edit this page" to a signed-in admin. The check runs in the browser so
// public pages stay static; visitors without a session never call Supabase.
export default function AdminEditButton() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    let cancelled = false;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session || cancelled) return;
      const { data: admin } = await supabase.rpc("is_admin");
      if (!cancelled) setIsAdmin(Boolean(admin));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const slug = PAGE_BY_PATH[pathname];
  if (!isAdmin || !slug) return null;

  // Plain <a>: the admin is a separate app shell.
  return (
    <a
      href={`/admin/pages/${slug}`}
      className="fixed bottom-20 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-white py-2 pl-3 pr-4 text-sm font-semibold text-ink-950 shadow-card-hover ring-1 ring-ink-950/10 transition hover:bg-ink-50 md:bottom-6 md:left-6"
    >
      <span className="flex size-6 items-center justify-center rounded-full bg-brand-600 text-white">
        <PenLine className="size-3.5" />
      </span>
      Edit this page
    </a>
  );
}
