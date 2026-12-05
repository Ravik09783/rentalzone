import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Where Supabase sends the browser after an email link (password reset) is
// clicked. Exchanges the one-time `code` for a session cookie and continues to
// `next` (same-origin paths only).
const safeNext = (value) => (typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? value : "/admin");

export async function GET(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("next"));
  const errorDescription = url.searchParams.get("error_description");

  const fail = (message) => {
    const to = new URL("/auth/forgot-password", url.origin);
    to.searchParams.set("error", message);
    return NextResponse.redirect(to);
  };

  if (errorDescription) return fail(errorDescription);
  if (!code) return fail("That link is missing its code. Please request a new one.");

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) return fail(/expired|invalid/i.test(error.message) ? "That link has expired or was already used. Please request a new one." : error.message);

  return NextResponse.redirect(new URL(next, url.origin));
}
