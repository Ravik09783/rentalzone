import { notFound } from "next/navigation";
import LocalPageView from "@/components/site/local/LocalPageView";
import { cleanSlug, findLocalPage, localPages, serviceAreaPages, serviceAreaPath } from "@/components/site/local/utils";
import { buildPageMetadata, getPageContent } from "@/lib/content";

// A service's city page, e.g. /services/projector-on-rent/mohali. Only the
// cities listed under the service's "City pages" in the admin exist.

async function load(slug, area) {
  const local = await getPageContent("local");
  const service = findLocalPage(local.services, slug);
  const cityPage = service && serviceAreaPages(service, local.areas).find((p) => p.area === cleanSlug(area));
  return { local, service, cityPage };
}

export async function generateStaticParams() {
  const local = await getPageContent("local");
  return localPages(local.services).flatMap((service) =>
    serviceAreaPages(service, local.areas).map((p) => ({ slug: service.slug, area: p.area }))
  );
}

export async function generateMetadata({ params }) {
  const { slug, area } = await params;
  const [{ service, cityPage }, site] = await Promise.all([load(slug, area), getPageContent("site")]);
  if (!cityPage) return {};
  return buildPageMetadata(site, {
    title: cityPage.seoTitle || `${service.name} in ${cityPage.areaPage.name}`,
    description: cityPage.seoDescription || cityPage.intro,
    keywords: cityPage.keywords,
    path: serviceAreaPath(service.slug, cityPage.area),
    vars: { area: cityPage.areaPage.name, name: service.name },
  });
}

export default async function ServiceAreaPage({ params }) {
  const { slug, area } = await params;
  const [{ local, service, cityPage }, site] = await Promise.all([load(slug, area), getPageContent("site")]);
  if (!cityPage) notFound();

  // The city's own text over the service's shared parts (price, key points).
  const page = {
    ...service,
    title: cityPage.title || service.title,
    intro: cityPage.intro || service.intro,
    seoDescription: cityPage.seoDescription || service.seoDescription,
    sections: cityPage.sections?.length ? cityPage.sections : service.sections,
    faqs: [...(cityPage.faqs ?? []), ...(service.faqs ?? []).slice(0, 3)],
  };
  return <LocalPageView kind="service-area" page={page} city={{ slug: cityPage.area, name: cityPage.areaPage.name }} local={local} site={site} />;
}
