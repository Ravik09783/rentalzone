import AuthScreen, { AuthLink } from "@/components/admin/shell/AuthScreen";
import ForgotPasswordForm from "./ForgotPasswordForm";

export const metadata = { title: "Forgot password" };

export default async function ForgotPasswordPage({ searchParams }) {
  const params = await searchParams;
  const initialError = typeof params.error === "string" ? params.error.slice(0, 200) : "";

  return (
    <AuthScreen
      title="Forgot your password?"
      description="Enter your email and we'll send a link to choose a new one."
      footer={<AuthLink href="/admin/login">Back to sign in</AuthLink>}
    >
      <ForgotPasswordForm initialError={initialError} />
    </AuthScreen>
  );
}
