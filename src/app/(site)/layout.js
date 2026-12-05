import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import FloatingContact from "@/components/site/FloatingContact";
import AdminEditButton from "@/components/site/AdminEditButton";
import LocalBusinessJsonLd from "@/components/site/JsonLd";
import QuoteProvider from "@/components/site/quote/QuoteProvider";
import { getPageContent } from "@/lib/content";

// Pages are static. Saving in the admin re-generates them straight away; this
// hourly refresh is only a safety net.
export const revalidate = 3600;

export default async function SiteLayout({ children }) {
  const [site, products] = await Promise.all([getPageContent("site"), getPageContent("products")]);

  return (
    // The quote drawer lives here so it opens from the header on every page;
    // its labels are edited on the Products page.
    <QuoteProvider site={site} labels={products.quote}>
      {/* pb-16 leaves room for the mobile contact bar. */}
      <div className="flex min-h-screen flex-col bg-ink-950 pb-16 md:pb-0">
        <Header site={site} />
        <main className="flex-1 bg-white">{children}</main>
        <Footer site={site} />
      </div>
      <FloatingContact site={site} />
      <AdminEditButton />
      <LocalBusinessJsonLd site={site} />
    </QuoteProvider>
  );
}
