import { areaPath, localPages, serviceAreaPages, serviceAreaPath, servicePath } from "@/components/site/local/utils";
import { productItems, productPath } from "@/components/site/products/items";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { getPageContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";

// Every public page: the editable pages, each service and area landing page,
// and each catalogue item's own page.
export default async function sitemap() {
  const now = new Date();
  const [local, products] = await Promise.all([getPageContent("local"), getPageContent("products")]);
  const entry = (path, priority, changeFrequency = "weekly") => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority });

  const pages = Object.entries(PAGE_SCHEMAS)
    .filter(([slug]) => slug !== "site")
    .map(([slug, page]) => entry(page.path, slug === "home" ? 1 : slug === "terms" ? 0.3 : 0.8, slug === "terms" ? "yearly" : "weekly"));

  return [
    ...pages,
    ...localPages(local.services).map((p) => entry(servicePath(p.slug), 0.9)),
    ...localPages(local.services).flatMap((s) => serviceAreaPages(s, local.areas).map((p) => entry(serviceAreaPath(s.slug, p.area), 0.9))),
    ...localPages(local.areas).map((p) => entry(areaPath(p.slug), 0.9)),
    ...productItems(products).map((item) => entry(productPath(item), 0.8)),
  ];
}
