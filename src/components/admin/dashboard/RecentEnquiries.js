import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";
import { EmptyState, buttonClasses } from "@/components/ui";
import { SectionTitle } from "@/components/admin/shell/AdminPage";
import SetupNotice from "@/components/admin/shell/SetupNotice";
import { formatDateOnly, timeAgo } from "@/components/admin/shell/format";
import { formatPhone } from "@/lib/enquiries";
import { SourceBadge, StatusBadge, summariseItems } from "@/components/admin/enquiries/enquiry-utils";

export default function RecentEnquiries({ enquiries, tableMissing, error }) {
  return (
    <section aria-labelledby="recent-enquiries" className="flex h-full flex-col">
      <SectionTitle
        title={<span id="recent-enquiries">Recent enquiries</span>}
        action={
          <Link href="/admin/enquiries" className={buttonClasses({ variant: "ghost", size: "xs", shape: "rounded" })}>
            All enquiries <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      />
      {tableMissing ? (
        <SetupNotice title="Enquiries aren't set up yet" migration="003_enquiries_and_invoice_status.sql" detail={error} />
      ) : error ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">Enquiries couldn&apos;t be loaded: {error}</p>
      ) : enquiries.length === 0 ? (
        <EmptyState icon={<Inbox />} title="No enquiries yet" description="Messages and quote requests from the website will appear here." className="flex-1 bg-white py-10" />
      ) : (
        <ul className="flex-1 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
          {enquiries.map((e) => {
            const items = summariseItems(e.items);
            return (
              <li key={e.id}>
                <Link href={`/admin/enquiries?id=${e.id}`} className="block px-4 py-3 transition-colors hover:bg-ink-50/70">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink-950">{e.name || "Unnamed"}</p>
                      <p className="truncate text-xs text-ink-500">
                        {formatPhone(e.phone)}
                        {e.event_type ? ` · ${e.event_type}` : ""}
                        {e.event_date ? ` · ${formatDateOnly(e.event_date)}` : ""}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <StatusBadge status={e.status} />
                      <span className="text-[11px] text-ink-400">{timeAgo(e.created_at)}</span>
                    </div>
                  </div>
                  {(items || e.message) && (
                    <p className="mt-1.5 line-clamp-1 text-xs text-ink-600">
                      {items ? <span className="font-medium text-ink-700">{items}</span> : null}
                      {items && e.message ? " · " : ""}
                      {e.message}
                    </p>
                  )}
                  <div className="mt-1.5">
                    <SourceBadge source={e.source} />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
