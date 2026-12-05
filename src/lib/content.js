import "server-only";

import { cache } from "react";
import { DEFAULT_CONTENT, PAGE_SLUGS } from "@/content/defaults";
import { mergeContent } from "@/content/merge";
import { createSupabasePublicClient } from "@/lib/supabase/server";

// Loads one page's content: the admin's saved copy merged over the defaults.
// Falls back to the defaults when nothing is saved yet, the table does not exist
// yet, or Supabase cannot be reached, so the public site never breaks.
export const getPageContent = cache(async (slug) => {
  if (!PAGE_SLUGS.includes(slug)) throw new Error(`Unknown page: ${slug}`);
  const defaults = DEFAULT_CONTENT[slug];

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("site_content")
      .select("content")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.warn(`[content] using defaults for "${slug}": ${error.message}`);
      return defaults;
    }
    return mergeContent(defaults, data?.content);
  } catch (error) {
    console.warn(`[content] using defaults for "${slug}": ${error.message}`);
    return defaults;
  }
});

// Builds a page's <title> and description from its SEO fields.
export async function getPageMetadata(slug) {
  const [page, site] = await Promise.all([getPageContent(slug), getPageContent("site")]);
  const title = page.seo?.title?.trim();
  return {
    title: title ? `${title} | ${site.businessName}` : site.businessName,
    description: page.seo?.description || undefined,
  };
}
