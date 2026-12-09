import { SITE_URL } from "@/lib/site-url";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/admin/", "/auth/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
