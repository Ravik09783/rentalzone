import { ArrowRight, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, Reveal, Section, toWhatsApp } from "@/components/ui";
import { RichText } from "@/components/site/RichText";

export default function FinalCta({ content, whatsappNumber }) {
  const whatsappHref = content.whatsappLabel ? toWhatsApp(whatsappNumber, content.whatsappMessage) : "";

  return (
    <Section tone="muted" id="quote">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-6 py-14 text-center text-white sm:px-12 lg:px-16 lg:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(70%_80%_at_50%_100%,black,transparent)]"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -left-24 -top-24 size-[360px] rounded-full bg-brand-600/30 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -right-16 size-[360px] rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              <RichText text={content.title} boldClassName="text-brand-300" />
            </h2>
            {content.subtitle && <p className="mt-5 text-lg leading-relaxed text-ink-300">{content.subtitle}</p>}

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              {content.primaryButton?.label && (
                <Button href={content.primaryButton.href} size="lg" iconRight={<ArrowRight />}>
                  {content.primaryButton.label}
                </Button>
              )}
              {content.secondaryButton?.label && (
                <Button href={content.secondaryButton.href} variant="outline-light" size="lg" icon={<Phone />}>
                  {content.secondaryButton.label}
                </Button>
              )}
              {whatsappHref && (
                <Button href={whatsappHref} variant="whatsapp" size="lg" icon={<FaWhatsapp />}>
                  {content.whatsappLabel}
                </Button>
              )}
            </div>

            {content.note && <p className="mt-7 text-sm text-ink-400">{content.note}</p>}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
