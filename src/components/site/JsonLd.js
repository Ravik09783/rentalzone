import { SITE_URL } from "@/lib/site-url";
import { jsonLdHtml, localPages, servicePath } from "./local/utils";

// Structured data for Google: who the business is, where it is, when it is
// open, which areas it serves and what it offers. The service and area pages
// point back at this record through its @id.

const DAYS = { monday: "Mo", tuesday: "Tu", wednesday: "We", thursday: "Th", friday: "Fr", saturday: "Sa", sunday: "Su" };
const DAY = "(monday|tuesday|wednesday|thursday|friday|saturday|sunday)";
const TIME = "(\\d{1,2})(?::(\\d{2}))?\\s*(am|pm)";
const HOURS_LINE = new RegExp(`^${DAY}(?:\\s*(?:-|–|to)\\s*${DAY})?\\s*:?\\s*${TIME}\\s*(?:-|–|to)\\s*${TIME}`, "i");

const to24 = (h, m, ampm) => {
  let hour = Number(h) % 12;
  if (ampm.toLowerCase() === "pm") hour += 12;
  return `${String(hour).padStart(2, "0")}:${m ?? "00"}`;
};

// "Monday - Saturday: 9:00 AM - 8:00 PM" → "Mo-Sa 09:00-20:00". Lines that
// don't read like that (e.g. "Sunday: By appointment only") are skipped.
export function openingHours(text) {
  return String(text ?? "")
    .split("\n")
    .map((line) => line.trim().match(HOURS_LINE))
    .filter(Boolean)
    .map(([, from, to, h1, m1, ap1, h2, m2, ap2]) => {
      const days = to ? `${DAYS[from.toLowerCase()]}-${DAYS[to.toLowerCase()]}` : DAYS[from.toLowerCase()];
      return `${days} ${to24(h1, m1, ap1)}-${to24(h2, m2, ap2)}`;
    });
}

// Only real profile links: "https://facebook.com" on its own is a placeholder.
const isProfileUrl = (url) => {
  try {
    const u = new URL(url);
    return /^https?:$/.test(u.protocol) && u.pathname.replace(/\/+$/, "").length > 1 && !/yourpagename/.test(url);
  } catch {
    return false;
  }
};

export default function LocalBusinessJsonLd({ site, local }) {
  const { contact = {}, social = {} } = site;
  const lines = (contact.addressLines || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const last = lines[lines.length - 1] || "";
  const postalCode = last.match(/\d{6}/)?.[0];
  // The Google Business Profile link ties the Maps listing to this website.
  const googleProfile = isProfileUrl(site.google?.profileUrl) ? site.google.profileUrl : "";
  const sameAs = [...Object.values(social).filter(isProfileUrl), googleProfile].filter(Boolean);
  const hours = openingHours(contact.hours);
  const services = localPages(local?.services);
  const areas = localPages(local?.areas);
  const phones = (contact.phones ?? []).map((p) => p?.number).filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: site.businessName,
    alternateName: site.logoAlt?.replace(/\s*logo\s*$/i, "") || undefined,
    image: new URL(site.logo, SITE_URL).href,
    logo: new URL(site.logo, SITE_URL).href,
    description: site.footer?.about || undefined,
    url: SITE_URL,
    telephone: contact.primaryPhone,
    contactPoint: phones.length
      ? phones.map((telephone) => ({ "@type": "ContactPoint", telephone, contactType: "customer service", areaServed: "IN" }))
      : undefined,
    email: contact.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: lines.slice(0, -1).join(", "),
      addressLocality: "Zirakpur",
      addressRegion: "Punjab",
      postalCode,
      addressCountry: "IN",
    },
    openingHours: hours.length ? hours : undefined,
    hasMap: googleProfile || undefined,
    areaServed: (areas.length ? areas.map((a) => a.name) : ["Chandigarh", "Mohali", "Panchkula", "Zirakpur"]).map((name) => ({
      "@type": "City",
      name,
    })),
    hasOfferCatalog: services.length
      ? {
          "@type": "OfferCatalog",
          name: "Event equipment and services on rent",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: new URL(servicePath(s.slug), SITE_URL).href },
          })),
        }
      : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(data)} />;
}
