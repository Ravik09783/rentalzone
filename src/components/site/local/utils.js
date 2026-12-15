// Helpers for the service (/services/<slug>) and area (/areas/<slug>) landing
// pages, whose content lives in the "local" CMS page (src/content/pages/local.js).

export const cleanSlug = (slug) =>
  String(slug ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// The pages of one list that can be shown: a name and a usable web address,
// first one wins when two share an address.
export function localPages(list) {
  const seen = new Set();
  return (Array.isArray(list) ? list : [])
    .map((page) => ({ ...page, slug: cleanSlug(page?.slug) }))
    .filter((page) => {
      if (!page.slug || !String(page.name ?? "").trim() || seen.has(page.slug)) return false;
      seen.add(page.slug);
      return true;
    });
}

export const findLocalPage = (list, slug) => localPages(list).find((page) => page.slug === cleanSlug(slug));

export const servicePath = (slug) => `/services/${slug}`;
export const areaPath = (slug) => `/areas/${slug}`;
export const serviceAreaPath = (serviceSlug, areaSlug) => `/services/${serviceSlug}/${areaSlug}`;

// A service's city pages ("Projector on rent in Mohali") whose area page
// exists, each with that area page attached.
export function serviceAreaPages(service, areas) {
  const bySlug = new Map(localPages(areas).map((a) => [a.slug, a]));
  const seen = new Set();
  return (Array.isArray(service?.areaPages) ? service.areaPages : [])
    .map((p) => ({ ...p, area: cleanSlug(p?.area) }))
    .filter((p) => {
      if (!p.area || !bySlug.has(p.area) || seen.has(p.area)) return false;
      seen.add(p.area);
      return true;
    })
    .map((p) => ({ ...p, areaPage: bySlug.get(p.area) }));
}

// Where "<service> in <area>" links to: the service's own city page when it
// has one, otherwise the area page.
export const serviceInAreaHref = (service, areaSlug, areas) =>
  serviceAreaPages(service, areas).some((p) => p.area === areaSlug) ? serviceAreaPath(service.slug, areaSlug) : areaPath(areaSlug);

// "What you can rent in {area}" → "What you can rent in Mohali".
export const fillTemplate = (template, vars) =>
  String(template ?? "").replace(/\{(\w+)\}/g, (match, key) => (vars[key] !== undefined ? vars[key] : match));

// "+91 79865 84344" → "79865 84344": how the number reads in text and in
// Google snippets ({phone} in titles, descriptions and answers).
export const phoneText = (phone) => String(phone ?? "").replace(/^\+?91[\s-]*/, "").trim();

// Body text: one paragraph per line, empty lines dropped.
export const paragraphs = (text) =>
  String(text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

// Safe inline JSON-LD (no "</script>" breaking out of the tag).
export const jsonLdHtml = (data) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
