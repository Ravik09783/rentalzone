import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import AuthScreen from "@/components/admin/shell/AuthScreen";
import { getAdminSession } from "@/lib/auth";

export const metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const { isAdmin } = await getAdminSession();
  if (isAdmin) redirect("/admin");

  return (
    <AuthScreen title="Sign in" description="Rental Zone website, enquiries and billing.">
      <LoginForm />
    </AuthScreen>
  );
}
