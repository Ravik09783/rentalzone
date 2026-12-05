import Link from "next/link";
import { ExternalLink, Pencil, Clock } from "lucide-react";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { getAdminSession } from "@/lib/auth";
import { Badge, buttonClasses } from "@/components/ui";
import AdminPage, { PageHeader } from "@/components/admin/shell/AdminPage";
import SetupNotice from "@/components/admin/shell/SetupNotice";
import { formatDateTime } from "@/components/admin/shell/format";

export const metadata = { title: "Pages" };

export default async function PagesIndex() {
  const { supabase } = await getAdminSession();
  const { data: rows, error } = await supabase.from("site_content").select("slug, updated_at");
  const savedAt = Object.fromEntries((rows ?? []).map((r) => [r.slug, r.updated_at]));

  return (
    <AdminPage>
      <PageHeader title="Website pages" description="Pick a page to change its text, pictures, prices and links. Saved changes go live within seconds." />

      {error && (
        <SetupNotice title="Page content couldn't be loaded" migration="001_admin_and_site_content.sql" detail={error.message} className="mb-6" />
      )}

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Object.entries(PAGE_SCHEMAS).map(([slug, page]) => {
          const saved = savedAt[slug];
          return (
            <li key={slug} className="flex flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-card transition hover:shadow-card-hover">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-semibold text-ink-950">{page.label}</h2>
                <Badge tone={saved ? "success" : "neutral"}>{saved ? "Customised" : "Original"}</Badge>
              </div>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-500">{page.description}</p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-500">
                <Clock className="size-3.5" aria-hidden="true" />
                {saved ? `Last saved ${formatDateTime(saved)}` : "Showing the original content"}
              </p>
              <div className="mt-4 flex gap-2">
                <Link href={`/admin/pages/${slug}`} className={buttonClasses({ size: "sm", shape: "rounded", variant: "dark" })}>
                  <Pencil className="size-4" aria-hidden="true" /> Edit
                </Link>
                {/* Plain link: the public site is a separate app shell. */}
                <a href={page.path} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "sm", shape: "rounded", variant: "outline" })}>
                  View <ExternalLink className="size-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </AdminPage>
  );
}
