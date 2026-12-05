import ContactView from "@/components/site/ContactView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("contact");
}

export default async function ContactPage() {
  const [content, site] = await Promise.all([getPageContent("contact"), getPageContent("site")]);
  return <ContactView content={content} site={site} />;
}
