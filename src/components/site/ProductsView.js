import ProductsHero from "./products/ProductsHero";
import Benefits from "./products/Benefits";
import Catalogue from "./products/Catalogue";
import Testimonials from "./products/Testimonials";
import FinalCta from "./products/FinalCta";

// The products page. Takes plain content objects only, so it renders on the
// server for visitors and in the browser for the admin's live preview.
export default function ProductsView({ content, site }) {
  const categories = content.categories ?? [];
  const itemCount = categories.reduce((n, c) => n + (c.items?.length ?? 0), 0);

  return (
    <>
      <ProductsHero hero={content.hero} itemCount={itemCount} categoryCount={categories.length} />
      <Benefits title={content.benefitsTitle} benefits={content.benefits} />
      <Catalogue content={content} site={site} />
      <Testimonials
        eyebrow={content.testimonialsEyebrow}
        title={content.testimonialsTitle}
        subtitle={content.testimonialsSubtitle}
        testimonials={content.testimonials}
      />
      <FinalCta cta={content.finalCta} site={site} />
    </>
  );
}
