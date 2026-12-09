import { areaPath, localPages, servicePath } from "@/components/site/local/utils";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { getPageContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";

// Every public page: the editable pages plus each service and area landing page.
export default async function sitemap() {
  const now = new Date();
  const local = await getPageContent("local");
  const entry = (path, priority, changeFrequency = "weekly") => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority });

  const pages = Object.entries(PAGE_SCHEMAS)
    .filter(([slug]) => slug !== "site")
    .map(([slug, page]) => entry(page.path, slug === "home" ? 1 : slug === "terms" ? 0.3 : 0.8, slug === "terms" ? "yearly" : "weekly"));

  return [
    ...pages,
    ...localPages(local.services).map((p) => entry(servicePath(p.slug), 0.9)),
    ...localPages(local.areas).map((p) => entry(areaPath(p.slug), 0.9)),
  ];
}
