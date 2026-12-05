import ProductsView from "@/components/site/ProductsView";
import { getPageContent, getPageMetadata } from "@/lib/content";

export function generateMetadata() {
  return getPageMetadata("products");
}

export default async function ProductsPage() {
  const [content, site] = await Promise.all([getPageContent("products"), getPageContent("site")]);
  return <ProductsView content={content} site={site} />;
}
