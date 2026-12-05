import TermsView from "@/components/site/TermsView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("terms");
}

export default async function TermsPage() {
  const [content, site] = await Promise.all([getPageContent("terms"), getPageContent("site")]);
  return <TermsView content={content} site={site} />;
}
