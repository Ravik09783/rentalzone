import { getAdminSession } from "@/lib/auth";
import { ENQUIRY_STATUSES } from "@/lib/enquiries";
import AdminPage, { PageHeader } from "@/components/admin/shell/AdminPage";
import SetupNotice, { Code, ErrorNotice } from "@/components/admin/shell/SetupNotice";
import { isMissingRelation } from "@/components/admin/dashboard/data";
import EnquiriesView from "@/components/admin/enquiries/EnquiriesView";

export const metadata = { title: "Enquiries" };

const LIMIT = 200;

// PostgREST `or()` filters are comma-separated: keep the search term plain.
const sanitiseSearch = (q) => String(q ?? "").replace(/[,()%\\]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);

export default async function EnquiriesPage({ searchParams }) {
  const params = await searchParams;
  const status = typeof params.status === "string" && ENQUIRY_STATUSES[params.status] ? params.status : "all";
  const query = sanitiseSearch(typeof params.q === "string" ? params.q : "");
  const selectedId = Number.isInteger(Number(params.id)) && Number(params.id) > 0 ? Number(params.id) : null;

  const { supabase } = await getAdminSession();

  let list = supabase.from("enquiries").select("*").order("created_at", { ascending: false }).limit(LIMIT);
  if (status !== "all") list = list.eq("status", status);
  if (query) {
    const term = `%${query}%`;
    list = list.or(`name.ilike.${term},phone.ilike.${term},venue.ilike.${term},message.ilike.${term},email.ilike.${term}`);
  }

  const [listRes, countsRes] = await Promise.all([list, supabase.from("enquiries").select("status")]);

  const counts = { all: 0 };
  for (const key of Object.keys(ENQUIRY_STATUSES)) counts[key] = 0;
  for (const row of countsRes.data ?? []) {
    counts.all += 1;
    if (row.status in counts) counts[row.status] += 1;
  }

  const missing = isMissingRelation(listRes.error) || isMissingRelation(countsRes.error);

  return (
    <AdminPage>
      <PageHeader
        title="Enquiries"
        description="Messages and quote requests from the website. Call or WhatsApp straight from here, then mark each one as you go."
      />

      {missing ? (
        <SetupNotice title="Enquiries aren't set up yet" migration="003_enquiries_and_invoice_status.sql" detail={listRes.error?.message ?? countsRes.error?.message}>
          <p>
            The <code className="font-mono">enquiries</code> table doesn&apos;t exist in this database. Run{" "}
            <Code>supabase/migrations/003_enquiries_and_invoice_status.sql</Code>{" "}
            in the Supabase SQL Editor (after 001). Until then the contact and quote forms on the website fall back to WhatsApp.
          </p>
        </SetupNotice>
      ) : listRes.error ? (
        <ErrorNotice title="Enquiries couldn't be loaded">
          <p>{listRes.error.message}</p>
        </ErrorNotice>
      ) : (
        <EnquiriesView
          key={`${status}|${query}|${selectedId ?? ""}`}
          enquiries={listRes.data ?? []}
          status={status}
          query={query}
          counts={counts}
          selectedId={selectedId}
          truncated={(listRes.data?.length ?? 0) >= LIMIT}
        />
      )}
    </AdminPage>
  );
}
