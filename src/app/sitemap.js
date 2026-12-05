import { PAGE_SCHEMAS } from "@/content/schemas";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap() {
  const now = new Date();
  return Object.entries(PAGE_SCHEMAS)
    .filter(([slug]) => slug !== "site")
    .map(([slug, page]) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: slug === "home" ? 1 : 0.8,
    }));
}
