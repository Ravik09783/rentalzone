import HomeView from "@/components/site/HomeView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("home");
}

export default async function HomePage() {
  const [content, site] = await Promise.all([getPageContent("home"), getPageContent("site")]);
  return <HomeView content={content} site={site} />;
}
