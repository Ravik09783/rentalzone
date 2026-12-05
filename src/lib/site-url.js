// The site's public address, for sitemaps, canonical links and structured data.
// Set NEXT_PUBLIC_SITE_URL in production; Vercel's production URL is the fallback.
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || fromVercel || "http://localhost:3000").replace(/\/$/, "");
