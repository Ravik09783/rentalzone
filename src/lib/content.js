import "server-only";

import { cache } from "react";
import { DEFAULT_CONTENT, PAGE_SLUGS } from "@/content/defaults";
import { mergeContent } from "@/content/merge";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { fillTemplate, phoneText } from "@/components/site/local/utils";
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

// <title>, description, canonical link and social-share tags for one page.
// `path` is the page's address ("/services/led-wall-on-rent"); metadataBase in
// the root layout turns it into a full URL.
const SHARE_IMAGE = "/opengraph-image";

// {phone} in a title or description becomes the main phone number, so it shows
// in the Google result itself.
export function buildPageMetadata(site, { title, description, path, keywords, vars = {} }) {
  const fill = (text) => fillTemplate(String(text ?? ""), { phone: phoneText(site.contact?.primaryPhone), ...vars }).trim();
  const clean = fill(title);
  const fullTitle = clean ? `${clean} | ${site.businessName}` : site.businessName;
  const desc = fill(description) || undefined;
  const words = (Array.isArray(keywords) ? keywords : []).map((k) => String(k ?? "").trim()).filter(Boolean);
  return {
    title: fullTitle,
    description: desc,
    keywords: words.length ? words : undefined,
    alternates: path ? { canonical: path } : undefined,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.businessName,
      title: fullTitle,
      description: desc,
      url: path,
      // A page's openGraph replaces the root one, so the shared image
      // (src/app/opengraph-image.js) is named here explicitly.
      images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: site.businessName }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [SHARE_IMAGE] },
  };
}

// Metadata for one of the editable pages, from its SEO fields.
export async function getPageMetadata(slug) {
  const [page, site] = await Promise.all([getPageContent(slug), getPageContent("site")]);
  return buildPageMetadata(site, {
    title: page.seo?.title,
    description: page.seo?.description,
    keywords: page.seo?.keywords,
    path: PAGE_SCHEMAS[slug]?.path,
  });
}
