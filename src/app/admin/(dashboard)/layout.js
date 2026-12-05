import { redirect } from "next/navigation";
import { LogOut, ShieldAlert, Database } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import AdminShell from "@/components/admin/shell/AdminShell";
import { Code } from "@/components/admin/shell/SetupNotice";
import { Badge, Button } from "@/components/ui";
import { signOut } from "../actions";

export const metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

// Full-screen notice for an account that can't use the admin yet.
function NoticeScreen({ icon, title, children, email }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink-50 px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 [&_svg]:size-5" aria-hidden="true">
            {icon}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold tracking-tight text-ink-950">{title}</h1>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700">{children}</div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 pt-4 text-sm text-ink-500">
          <span className="truncate">
            Signed in as <span className="font-medium text-ink-800">{email}</span>
          </span>
          <form action={signOut}>
            <Button type="submit" variant="outline" size="sm" shape="rounded" icon={<LogOut />}>
              Sign out
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}

// How many enquiries still need a reply (0 when the table doesn't exist yet).
async function countNewEnquiries(supabase) {
  const { count, error } = await supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "new");
  return error ? 0 : count ?? 0;
}

export default async function AdminLayout({ children }) {
  const { supabase, user, isAdmin, setupError, preview } = await getAdminSession();
  if (!user) redirect("/admin/login");

  if (setupError) {
    return (
      <NoticeScreen icon={<Database />} title="Finish setting up the database" email={user.email}>
        <p>Admin access needs the tables from this project&apos;s SQL migration, which haven&apos;t been created yet.</p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Open the Supabase dashboard → SQL Editor → New query.</li>
          <li>
            Paste <Code>supabase/migrations/001_admin_and_site_content.sql</Code>, put your admin email in the last statement, and run it.
          </li>
          <li>Reload this page.</li>
        </ol>
        <p className="text-xs text-ink-500">Supabase said: {setupError}</p>
      </NoticeScreen>
    );
  }

  if (!isAdmin) {
    return (
      <NoticeScreen icon={<ShieldAlert />} title="This account isn't an admin" email={user.email}>
        <p>
          <Badge tone="warning">Read-only</Badge> To make it one, run this in the Supabase SQL Editor:
        </p>
        <pre className="overflow-x-auto rounded-xl bg-ink-950 p-4 font-mono text-xs leading-relaxed text-ink-100">
          {`insert into public.admins (user_id)\nselect id from auth.users where email = '${user.email}';`}
        </pre>
      </NoticeScreen>
    );
  }

  const newEnquiries = await countNewEnquiries(supabase);

  return (
    <AdminShell email={user.email} preview={preview} counts={{ newEnquiries }}>
      {children}
    </AdminShell>
  );
}
