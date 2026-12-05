import { ArrowRight, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, Section, toWhatsApp } from "@/components/ui";

// Closing band: call, WhatsApp and quote.
export default function FinalCta({ cta, site }) {
  const whatsapp = cta.whatsappLabel && site?.contact?.whatsapp ? toWhatsApp(site.contact.whatsapp) : "";
  const isTel = /^tel:/i.test(cta.secondaryButton?.href ?? "");
  return (
    <Section tone="dark" className="overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_70%)]" aria-hidden="true" />
      <div className="absolute left-1/2 top-0 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl text-center">
        {cta.eyebrow && (
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {cta.eyebrow}
            <span className="h-px w-6 bg-current" aria-hidden="true" />
          </p>
        )}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl">{cta.title}</h2>
        {cta.subtitle && <p className="mt-4 text-lg leading-relaxed text-ink-300">{cta.subtitle}</p>}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          {cta.primaryButton?.label && (
            <Button href={cta.primaryButton.href} size="lg" iconRight={<ArrowRight />}>
              {cta.primaryButton.label}
            </Button>
          )}
          {cta.secondaryButton?.label && (
            <Button href={cta.secondaryButton.href} variant="outline-light" size="lg" icon={isTel ? <Phone /> : undefined}>
              {cta.secondaryButton.label}
            </Button>
          )}
          {whatsapp && (
            <Button href={whatsapp} variant="whatsapp" size="lg" icon={<FaWhatsapp />}>
              {cta.whatsappLabel}
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
