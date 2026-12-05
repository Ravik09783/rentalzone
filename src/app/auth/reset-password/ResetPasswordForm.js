"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { KeyRound } from "lucide-react";
import { Button, Field } from "@/components/ui";
import { PasswordInput, friendlyAuthError } from "@/components/admin/LoginForm";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const MIN_LENGTH = 8;

export default function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const mismatch = confirm.length > 0 && confirm !== password;
  const tooShort = password.length > 0 && password.length < MIN_LENGTH;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < MIN_LENGTH) return setError(`Use at least ${MIN_LENGTH} characters.`);
    if (password !== confirm) return setError("The two passwords don't match.");
    setBusy(true);
    setError("");
    const { error: updateError } = await getSupabaseBrowserClient().auth.updateUser({ password });
    if (updateError) {
      setError(
        /same password/i.test(updateError.message)
          ? "That's your current password. Choose a different one."
          : /session|not authenticated|missing/i.test(updateError.message)
            ? "Your reset link has expired. Please request a new one."
            : friendlyAuthError(updateError)
      );
      setBusy(false);
      return;
    }
    toast.success("Password changed. You're signed in.");
    router.replace("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="New password" htmlFor="password" help={`At least ${MIN_LENGTH} characters.`} error={tooShort ? `Use at least ${MIN_LENGTH} characters.` : undefined}>
        <PasswordInput id="password" autoComplete="new-password" required autoFocus minLength={MIN_LENGTH} value={password} onChange={(e) => setPassword(e.target.value)} invalid={tooShort} />
      </Field>
      <Field label="Confirm new password" htmlFor="confirm" error={mismatch ? "The two passwords don't match." : undefined}>
        <PasswordInput id="confirm" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} invalid={mismatch} />
      </Field>
      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <Button type="submit" block shape="rounded" loading={busy} iconRight={<KeyRound />} disabled={mismatch || tooShort}>
        {busy ? "Saving…" : "Set new password"}
      </Button>
    </form>
  );
}
