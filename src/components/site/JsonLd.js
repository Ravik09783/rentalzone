import { SITE_URL } from "@/lib/site-url";

// Structured data for Google: who the business is, where, and how to reach it.
export default function LocalBusinessJsonLd({ site }) {
  const { contact, social } = site;
  const lines = (contact.addressLines || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const last = lines[lines.length - 1] || "";
  const postalCode = last.match(/\d{6}/)?.[0];
  const sameAs = Object.values(social || {}).filter((u) => /^https?:\/\//.test(u) && !/yourpagename/.test(u));

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.businessName,
    image: new URL(site.logo, SITE_URL).href,
    url: SITE_URL,
    telephone: contact.primaryPhone,
    email: contact.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: lines.slice(0, -1).join(", "),
      addressLocality: "Zirakpur",
      addressRegion: "Punjab",
      postalCode,
      addressCountry: "IN",
    },
    areaServed: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur"],
    sameAs: sameAs.length ? sameAs : undefined,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
