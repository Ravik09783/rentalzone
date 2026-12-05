"use client";

import { useState } from "react";
import { MailCheck, Send } from "lucide-react";
import { Button, Field, Input } from "@/components/ui";
import { friendlyAuthError } from "@/components/admin/LoginForm";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ForgotPasswordForm({ initialError = "" }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(initialError);
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const address = email.trim();
    const { error: resetError } = await getSupabaseBrowserClient().auth.resetPasswordForEmail(address, {
      redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
    });
    setBusy(false);
    if (resetError) {
      setError(friendlyAuthError(resetError));
      return;
    }
    setSentTo(address);
  };

  if (sentTo) {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
        <div className="flex items-start gap-3">
          <MailCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold">Check your inbox</p>
            <p>
              If <span className="font-medium">{sentTo}</span> has an admin account, a reset link is on its way. It works once and expires in about an hour.
            </p>
            <p className="text-xs text-emerald-800/80">Nothing arrived? Check spam, or try again in a minute.</p>
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" shape="rounded" className="mt-4" onClick={() => setSentTo("")}>
          Send again
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Email" htmlFor="email" help="The address you sign in with.">
        <Input id="email" type="email" autoComplete="username" inputMode="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" invalid={Boolean(error)} />
      </Field>
      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <Button type="submit" block shape="rounded" loading={busy} iconRight={<Send />}>
        {busy ? "Sending…" : "Send reset link"}
      </Button>
    </form>
  );
}
