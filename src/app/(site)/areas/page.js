import LocalHubView from "@/components/site/local/LocalHubView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("local");
}

export default async function AreasPage() {
  const [content, site] = await Promise.all([getPageContent("local"), getPageContent("site")]);
  return <LocalHubView content={content} site={site} />;
}
