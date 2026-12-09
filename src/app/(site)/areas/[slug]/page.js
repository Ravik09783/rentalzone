import { notFound } from "next/navigation";
import LocalPageView from "@/components/site/local/LocalPageView";
import { findLocalPage, localPages } from "@/components/site/local/utils";
import { buildPageMetadata, getPageContent } from "@/lib/content";

// One area landing page; its text is edited under "Service & area pages"
// in the admin. Pages added there later render on first visit.

export async function generateStaticParams() {
  const local = await getPageContent("local");
  return localPages(local.areas).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [local, site] = await Promise.all([getPageContent("local"), getPageContent("site")]);
  const page = findLocalPage(local.areas, slug);
  if (!page) return {};
  return buildPageMetadata(site, {
    title: page.seoTitle || page.name,
    description: page.seoDescription || page.intro,
    keywords: page.keywords,
    path: `/areas/${page.slug}`,
  });
}

export default async function AreaLandingPage({ params }) {
  const { slug } = await params;
  const [local, site] = await Promise.all([getPageContent("local"), getPageContent("site")]);
  const page = findLocalPage(local.areas, slug);
  if (!page) notFound();
  return <LocalPageView kind="area" page={page} local={local} site={site} />;
}
