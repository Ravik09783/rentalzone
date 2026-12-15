import Header from "@/components/site/Header";
import TopBar from "@/components/site/TopBar";
import Footer from "@/components/site/Footer";
import FloatingContact from "@/components/site/FloatingContact";
import AdminEditButton from "@/components/site/AdminEditButton";
import LocalBusinessJsonLd from "@/components/site/JsonLd";
import QuoteProvider from "@/components/site/quote/QuoteProvider";
import { getPageContent } from "@/lib/content";

// Pages are static. Saving in the admin re-generates them straight away; this
// hourly refresh is only a safety net.
export const revalidate = 3600;

// Search Console "HTML tag" codes from Site settings: one per line, either the
// code itself or the whole <meta …> line.
const verificationCodes = (raw) =>
  String(raw ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .map((line) => line.match(/content=["']([^"']+)["']/)?.[1] ?? line.replace(/^google-site-verification\s*[=:]\s*/i, ""))
    .filter((code) => /^[\w-]{20,}$/.test(code));

export async function generateMetadata() {
  const site = await getPageContent("site");
  const codes = verificationCodes(site.search?.googleVerification);
  return codes.length ? { verification: { google: codes } } : {};
}

export default async function SiteLayout({ children }) {
  const [site, products, local] = await Promise.all([getPageContent("site"), getPageContent("products"), getPageContent("local")]);

  return (
    // The quote drawer lives here so it opens from the header on every page;
    // its labels are edited on the Products page.
    <QuoteProvider site={site} labels={products.quote}>
      {/* pb-16 leaves room for the mobile contact bar. */}
      <div className="flex min-h-screen flex-col bg-ink-950 pb-16 md:pb-0">
        <TopBar site={site} />
        <Header site={site} />
        <main className="flex-1 bg-white">{children}</main>
        <Footer site={site} local={local} />
      </div>
      <FloatingContact site={site} />
      <AdminEditButton />
      <LocalBusinessJsonLd site={site} local={local} />
    </QuoteProvider>
  );
}
