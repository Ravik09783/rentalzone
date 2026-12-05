import "server-only";

import { cache } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Local preview of the admin without an account: `ADMIN_DEV_PREVIEW=1 npm run dev`.
// Only honoured by the development server; production builds ignore it. Writes
// still go through Supabase's row-level security, so nothing can be changed.
export const ADMIN_DEV_PREVIEW = process.env.NODE_ENV === "development" && process.env.ADMIN_DEV_PREVIEW === "1";

// Who is signed in, and are they an admin? (public.admins, via is_admin()).
// setupError is set when the database migration hasn't been run yet.
export const getAdminSession = cache(async () => {
  const supabase = await createSupabaseServerClient();

  if (ADMIN_DEV_PREVIEW) {
    return {
      supabase,
      user: { id: "00000000-0000-0000-0000-000000000000", email: "preview@localhost" },
      isAdmin: true,
      setupError: null,
      preview: true,
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, isAdmin: false, setupError: null, preview: false };

  const { data, error } = await supabase.rpc("is_admin");
  return { supabase, user, isAdmin: data === true, setupError: error?.message ?? null, preview: false };
});
