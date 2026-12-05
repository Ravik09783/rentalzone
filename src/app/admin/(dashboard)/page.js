import Link from "next/link";
import { ReceiptText, Wallet, Inbox, FileText, Plus } from "lucide-react";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { getAdminSession } from "@/lib/auth";
import { buttonClasses, Card } from "@/components/ui";
import AdminPage, { PageHeader, SectionTitle } from "@/components/admin/shell/AdminPage";
import KpiCard from "@/components/admin/shell/KpiCard";
import { formatINR, formatINRCompact, formatDateTime } from "@/components/admin/shell/format";
import { loadDashboard } from "@/components/admin/dashboard/data";
import RevenueChart from "@/components/admin/dashboard/RevenueChart";
import RecentInvoices from "@/components/admin/dashboard/RecentInvoices";
import RecentEnquiries from "@/components/admin/dashboard/RecentEnquiries";
import QuickActions from "@/components/admin/dashboard/QuickActions";

export const metadata = { title: "Dashboard" };

const greetingFor = () => {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()));
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
};

const MIGRATION_003 = "supabase/migrations/003_enquiries_and_invoice_status.sql";

const pctChange = (now, before) => (before > 0 ? (now - before) / before : now > 0 ? 1 : 0);

export default async function AdminDashboard() {
  const { supabase } = await getAdminSession();
  const d = await loadDashboard(supabase);
  const totalPages = Object.keys(PAGE_SCHEMAS).length;
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

  return (
    <AdminPage>
      <PageHeader
        eyebrow={today}
        title={greetingFor()}
        description="Here's how Rental Zone is doing. Figures are in Indian time."
        actions={
          <Link href="/admin/billing" className={buttonClasses({ size: "sm", shape: "rounded" })}>
            <Plus className="size-4" aria-hidden="true" /> New invoice
          </Link>
        }
      />

      {/* KPIs */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={<ReceiptText />}
          tone="brand"
          label="Invoices this month"
          value={d.invoicesError ? "—" : formatINRCompact(d.thisMonth.total)}
          sub={d.invoicesError ? "Couldn't load invoices" : `${d.thisMonth.count} invoice${d.thisMonth.count === 1 ? "" : "s"} · ${formatINR(d.thisMonth.total)}`}
          delta={d.invoicesError ? null : pctChange(d.thisMonth.total, d.lastMonth.total)}
          deltaLabel={`${d.lastMonth.label} (${formatINRCompact(d.lastMonth.total)})`}
          href="/admin/invoices"
        />
        <KpiCard
          icon={<Wallet />}
          tone={!d.pending.available ? "neutral" : d.pending.total > 0 ? "warning" : "success"}
          label="Pending payments"
          value={d.pending.available ? formatINRCompact(d.pending.total) : "—"}
          sub={
            d.pending.available
              ? d.pending.count
                ? `${d.pending.count} invoice${d.pending.count === 1 ? "" : "s"} not fully paid`
                : "Everything is settled"
              : d.pending.needsMigration
                ? "Run migration 003 to track payments"
                : "Couldn't load invoices"
          }
          hint={!d.pending.available && d.pending.needsMigration ? MIGRATION_003 : undefined}
          href="/admin/invoices"
        />
        <KpiCard
          icon={<Inbox />}
          tone={d.enquiries.missing ? "neutral" : d.enquiries.newCount ? "brand" : "info"}
          label="New enquiries"
          value={d.enquiries.missing || d.enquiries.newCount == null ? "—" : String(d.enquiries.newCount)}
          sub={d.enquiries.missing ? "Run migration 003 to collect enquiries" : d.enquiries.newCount ? "Waiting for a reply" : "All caught up"}
          hint={d.enquiries.missing ? MIGRATION_003 : undefined}
          href="/admin/enquiries"
        />
        <KpiCard
          icon={<FileText />}
          tone="neutral"
          label="Pages customised"
          value={d.pages.error ? "—" : `${d.pages.customised}/${totalPages}`}
          sub={d.pages.error ? "Couldn't load page content" : d.pages.customised ? "Saved in the editor" : "All pages show the original text"}
          href="/admin/pages"
        />
      </div>

      {/* Chart + quick actions */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="revenue-title">
          <SectionTitle title={<span id="revenue-title">Invoiced, last 6 months</span>} action={<span className="text-xs text-ink-500">{formatINR(d.revenue.reduce((s, m) => s + m.total, 0))} in total</span>} />
          <Card padding="sm" className="overflow-visible sm:p-5">
            <RevenueChart data={d.revenue} />
          </Card>
        </section>
        <section aria-labelledby="quick-actions">
          <SectionTitle title={<span id="quick-actions">Quick actions</span>} />
          <QuickActions />
          <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-4 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Website pages</p>
            <ul className="mt-2 divide-y divide-ink-100 text-sm">
              {Object.entries(PAGE_SCHEMAS)
                .slice(0, 4)
                .map(([slug, page]) => (
                  <li key={slug} className="flex items-center justify-between gap-3 py-1.5">
                    <Link href={`/admin/pages/${slug}`} className="font-medium text-ink-900 hover:text-brand-600">
                      {page.label}
                    </Link>
                    <span className="truncate text-xs text-ink-500">{d.pages.savedAt[slug] ? `Saved ${formatDateTime(d.pages.savedAt[slug])}` : "Original"}</span>
                  </li>
                ))}
            </ul>
            <Link href="/admin/pages" className="mt-2 inline-block text-xs font-semibold text-brand-600 hover:underline">
              All {totalPages} pages →
            </Link>
          </div>
        </section>
      </div>

      {/* Recent activity */}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <RecentInvoices invoices={d.recentInvoices} error={d.invoicesError} />
        <RecentEnquiries enquiries={d.enquiries.recent} tableMissing={d.enquiries.missing} error={d.enquiries.error} />
      </div>
    </AdminPage>
  );
}
