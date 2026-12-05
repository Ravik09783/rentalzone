"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { PAGE_SLUGS } from "@/content/defaults";
import { getAdminSession } from "@/lib/auth";
import { ENQUIRY_STATUSES } from "@/lib/enquiries";

// Server actions are public endpoints: every one checks the session itself.
// Row-level security in Supabase enforces the same rules again on the data.

const MAX_CONTENT_BYTES = 500_000;

async function requireAdmin() {
  const { supabase, user, isAdmin, setupError } = await getAdminSession();
  if (!user) return { error: "Your session has expired. Please sign in again." };
  if (setupError) return { error: `Admin access could not be checked: ${setupError}` };
  if (!isAdmin) return { error: "This account is not an admin." };
  return { supabase, user };
}

export async function savePageContent(slug, content) {
  if (!PAGE_SLUGS.includes(slug)) return { ok: false, error: "Unknown page." };
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return { ok: false, error: "Nothing to save." };
  }
  if (JSON.stringify(content).length > MAX_CONTENT_BYTES) {
    return { ok: false, error: "This page has too much content to save. Remove some items and try again." };
  }

  const auth = await requireAdmin();
  if (auth.error) return { ok: false, error: auth.error };

  const updatedAt = new Date().toISOString();
  const { error } = await auth.supabase
    .from("site_content")
    .upsert({ slug, content, updated_at: updatedAt, updated_by: auth.user.id });
  if (error) return { ok: false, error: error.message };

  // Re-generate every public page (they share the header and footer).
  revalidatePath("/", "layout");
  return { ok: true, updatedAt };
}

export async function resetPageContent(slug) {
  if (!PAGE_SLUGS.includes(slug)) return { ok: false, error: "Unknown page." };

  const auth = await requireAdmin();
  if (auth.error) return { ok: false, error: auth.error };

  const { error } = await auth.supabase.from("site_content").delete().eq("slug", slug);
  if (error) return { ok: false, error: error.message };

  revalidatePath("/", "layout");
  return { ok: true };
}

// Enquiries ------------------------------------------------------------------------

const ENQUIRY_STATUS_KEYS = Object.keys(ENQUIRY_STATUSES);
const MAX_NOTES_LENGTH = 5000;

const parseEnquiryId = (id) => {
  const n = Number(id);
  return Number.isInteger(n) && n > 0 ? n : null;
};

// Changes an enquiry's status and/or the admin's private notes.
//   updateEnquiry(12, { status: "contacted" })
//   updateEnquiry(12, { notes: "Called, wants a quote by Friday" })
export async function updateEnquiry(id, { status, notes } = {}) {
  const enquiryId = parseEnquiryId(id);
  if (!enquiryId) return { ok: false, error: "Unknown enquiry." };

  const patch = {};
  if (status !== undefined) {
    if (!ENQUIRY_STATUS_KEYS.includes(status)) return { ok: false, error: "Unknown status." };
    patch.status = status;
  }
  if (notes !== undefined) {
    if (notes !== null && typeof notes !== "string") return { ok: false, error: "Notes must be text." };
    const trimmed = (notes ?? "").trim();
    if (trimmed.length > MAX_NOTES_LENGTH) return { ok: false, error: "Notes are too long (5000 characters max)." };
    patch.notes = trimmed || null;
  }
  if (Object.keys(patch).length === 0) return { ok: false, error: "Nothing to change." };

  const auth = await requireAdmin();
  if (auth.error) return { ok: false, error: auth.error };

  const updatedAt = new Date().toISOString();
  const { data, error } = await auth.supabase
    .from("enquiries")
    .update({ ...patch, updated_at: updatedAt, updated_by: auth.user.id })
    .eq("id", enquiryId)
    .select("id, status, notes, updated_at")
    .maybeSingle();
  if (error) return { ok: false, error: error.message };
  if (!data) return { ok: false, error: "This enquiry no longer exists." };

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { ok: true, enquiry: data };
}

// Removes an enquiry for good (spam, duplicates).
export async function deleteEnquiry(id) {
  const enquiryId = parseEnquiryId(id);
  if (!enquiryId) return { ok: false, error: "Unknown enquiry." };

  const auth = await requireAdmin();
  if (auth.error) return { ok: false, error: auth.error };

  const { error } = await auth.supabase.from("enquiries").delete().eq("id", enquiryId);
  if (error) return { ok: false, error: error.message };

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { ok: true };
}

export async function signOut() {
  const { supabase } = await getAdminSession();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
