import { LinkIcon } from "lucide-react";
import AuthScreen, { AuthLink } from "@/components/admin/shell/AuthScreen";
import { Button } from "@/components/ui";
import { getAdminSession } from "@/lib/auth";
import ResetPasswordForm from "./ResetPasswordForm";

export const metadata = { title: "Choose a new password" };

export default async function ResetPasswordPage() {
  // The callback route has already exchanged the email link for a session.
  const { user } = await getAdminSession();

  if (!user) {
    return (
      <AuthScreen
        title="This link isn't valid any more"
        description="Reset links work once and expire after about an hour."
        footer={<AuthLink href="/admin/login">Back to sign in</AuthLink>}
      >
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <LinkIcon className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden="true" />
          <p>Request a new link and open it in this browser within the hour.</p>
        </div>
        <Button href="/auth/forgot-password" block shape="rounded" className="mt-5">
          Request a new link
        </Button>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen
      title="Choose a new password"
      description={
        <>
          For <span className="font-medium text-ink-800">{user.email}</span>. You&apos;ll be signed in straight after.
        </>
      }
      footer={<AuthLink href="/admin/login">Back to sign in</AuthLink>}
    >
      <ResetPasswordForm />
    </AuthScreen>
  );
}
