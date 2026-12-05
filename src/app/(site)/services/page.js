import ServicesView from "@/components/site/ServicesView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("services");
}

export default async function ServicesPage() {
  const [content, site] = await Promise.all([getPageContent("services"), getPageContent("site")]);
  return <ServicesView content={content} site={site} />;
}
