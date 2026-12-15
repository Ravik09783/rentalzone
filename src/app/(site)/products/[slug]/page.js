import { notFound } from "next/navigation";
import ProductItemView from "@/components/site/products/ProductItemView";
import { findProduct, productItems, productPath, productVars } from "@/components/site/products/items";
import { phoneText } from "@/components/site/local/utils";
import { buildPageMetadata, getPageContent } from "@/lib/content";

// One catalogue item's own page. Items are edited on the Products page in the
// admin; items added there later render on first visit.

export async function generateStaticParams() {
  const products = await getPageContent("products");
  return productItems(products).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [products, site] = await Promise.all([getPageContent("products"), getPageContent("site")]);
  const item = findProduct(products, slug);
  if (!item) return {};
  const labels = products.itemPage ?? {};
  return buildPageMetadata(site, {
    title: labels.seoTitle || item.name,
    description: labels.seoDescription || item.description,
    keywords: [`${item.name} on rent`, `${item.name} on rent in Chandigarh`, `${item.name} on rent in Mohali`, `${item.name} kiraye par`],
    path: productPath(item),
    vars: productVars(item, phoneText(site.contact?.primaryPhone)),
  });
}

export default async function ProductItemPage({ params }) {
  const { slug } = await params;
  const [products, local, site] = await Promise.all([getPageContent("products"), getPageContent("local"), getPageContent("site")]);
  const item = findProduct(products, slug);
  if (!item) notFound();
  return <ProductItemView item={item} content={products} local={local} site={site} />;
}
