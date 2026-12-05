import { ArrowRight, Camera, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, Section, SectionHeading, toTel, toWhatsApp } from "@/components/ui";
import { RichText } from "./RichText";
import GalleryGrid from "./gallery/GalleryGrid";
import { photoCategories, usablePhotos } from "./gallery/photos";

// The public gallery page. Server-safe: all data comes in through props, so
// the admin preview can mount it on the client as well.
export default function GalleryView({ content, site }) {
  const photos = usablePhotos(content.images);
  const categories = photoCategories(photos);
  const contact = site?.contact ?? {};
  const cta = content.cta ?? {};
  const whatsapp = contact.whatsapp ? toWhatsApp(contact.whatsapp, "Hi, I saw your gallery and would like a quote for my event.") : "";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950 text-ink-200">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <SectionHeading
            as="h1"
            size="lg"
            tone="dark"
            align="left"
            eyebrow={content.eyebrow}
            title={content.title || "Setups we have **delivered**"}
            subtitle={content.subtitle}
            className="max-w-3xl"
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {content.primaryButton?.label && (
              <Button href={content.primaryButton.href} size="lg" iconRight={<ArrowRight />} className="w-full sm:w-auto">
                {content.primaryButton.label}
              </Button>
            )}
            {content.secondaryButton?.label && (
              <Button href={content.secondaryButton.href} variant="outline-light" size="lg" className="w-full sm:w-auto">
                {content.secondaryButton.label}
              </Button>
            )}
          </div>
          {photos.length > 0 && (
            <p className="mt-8 inline-flex items-center gap-2 text-sm text-ink-300">
              <Camera className="size-4 text-brand-400" aria-hidden="true" />
              {photos.length} {photos.length === 1 ? "photo" : "photos"}
              {categories.length > 0 && (
                <>
                  <span className="text-ink-600" aria-hidden="true">
                    ·
                  </span>
                  {categories.length} {categories.length === 1 ? "event type" : "event types"}
                </>
              )}
            </p>
          )}
        </div>
      </section>

      {/* Grid */}
      <Section tone="white" size="md" id="photos">
        <GalleryGrid photos={photos} allLabel={content.allLabel} emptyText={content.emptyText} />
      </Section>

      {/* CTA band */}
      {(cta.title || cta.text || cta.button?.label) && (
        <section className="relative overflow-hidden bg-brand-600 text-brand-50">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(60%_80%_at_80%_50%,black,transparent)]" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-400/40 blur-3xl" aria-hidden="true" />
          <div className="container-x relative flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              {cta.title && (
                <h2 className="text-3xl text-white sm:text-4xl">
                  <RichText text={cta.title} boldClassName="text-brand-200" />
                </h2>
              )}
              {cta.text && <p className="mt-4 text-lg leading-relaxed text-brand-100">{cta.text}</p>}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0 lg:justify-end">
              {cta.button?.label && (
                <Button href={cta.button.href} variant="light" size="lg" iconRight={<ArrowRight />} className="w-full sm:w-auto">
                  {cta.button.label}
                </Button>
              )}
              {whatsapp && cta.whatsappLabel && (
                <Button href={whatsapp} variant="whatsapp" size="lg" icon={<FaWhatsapp />} className="w-full sm:w-auto">
                  {cta.whatsappLabel}
                </Button>
              )}
              {contact.primaryPhone && (
                <Button href={toTel(contact.primaryPhone)} variant="outline-light" size="lg" icon={<Phone />} className="w-full sm:w-auto">
                  {contact.primaryPhone}
                </Button>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
