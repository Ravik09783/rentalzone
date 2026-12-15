import Hero from "./home/Hero";
import Benefits from "./home/Benefits";
import Categories from "./home/Categories";
import HowItWorks from "./home/HowItWorks";
import WhyChooseUs from "./home/WhyChooseUs";
import Testimonials from "./home/Testimonials";
import StatsBand from "./home/StatsBand";
import Faq from "./home/Faq";
import FinalCta from "./home/FinalCta";

// The home page. Pure function of its props so the admin's live preview can
// mount it on the client: `content` is the home page content, `site` the
// site-wide settings (contact details).
export default function HomeView({ content, site }) {
  const why = content.whyChooseUs ?? {};
  return (
    <>
      <Hero hero={content.hero ?? {}} categories={content.categories ?? []} />
      <Benefits benefits={content.benefits} />
      <Categories heading={content.categoriesSection} categories={content.categories} buttons={content.categoryButtons} />
      <HowItWorks content={content.howItWorks} />
      <WhyChooseUs content={why} />
      <Testimonials title={why.testimonialsTitle} subtitle={why.testimonialsSubtitle} testimonials={why.testimonials} />
      <StatsBand eyebrow={why.statsEyebrow} title={why.statsTitle} stats={why.stats} />
      <Faq content={content.faq} contact={site?.contact} />
      <FinalCta content={content.finalCta ?? {}} whatsappNumber={site?.contact?.whatsapp} />
    </>
  );
}
