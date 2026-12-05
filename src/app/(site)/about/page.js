import AboutView from "@/components/site/AboutView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("about");
}

export default async function AboutPage() {
  const [content, site] = await Promise.all([getPageContent("about"), getPageContent("site")]);
  return <AboutView content={content} site={site} />;
}
