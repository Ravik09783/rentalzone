import GalleryView from "@/components/site/GalleryView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("gallery");
}

export default async function GalleryPage() {
  const [content, site] = await Promise.all([getPageContent("gallery"), getPageContent("site")]);
  return <GalleryView content={content} site={site} />;
}
