// The publishable key is meant to be public: what each visitor may read or write
// is enforced by row-level security in Supabase (see supabase/migrations).
//
// NEXT_PUBLIC_* variables win when set. The fallbacks are the live project, so the
// site still works if Vercel has no variables (its old REACT_APP_SUPABASE_* ones
// point at the deleted project and are ignored by Next.js).
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://twuwrifewoyfvxksnysh.supabase.co";

export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_Gt7VLMPbpV4zAk5hnkFSJQ_G4aLPGGo";

// Public storage bucket for images the admin uploads.
export const MEDIA_BUCKET = "site-media";
