import { ArrowRight, Check, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, Card, IconBox, Reveal, Section, SectionHeading, toTel, toWhatsApp } from "@/components/ui";
import { Icon } from "@/content/icons";
import { RichText } from "./RichText";
import DarkHero from "./services/DarkHero";
import PageCta from "./services/PageCta";
import ServiceCard from "./services/ServiceCard";
import { slugify } from "./services/slugify";

// Bento rhythm for the service cards on large screens (repeats every six).
const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];
const WIDE = new Set([0, 3]);

const anchorId = (service, i) => `service-${slugify(service.title, String(i + 1))}`;

export default function ServicesView({ content, site }) {
  const { title, subtitle, hero = {}, items = [], enquireButton, events, why, included, cta } = content;
  const contact = site?.contact ?? {};
  const whatsappHref = cta?.whatsappLabel && contact.whatsapp ? toWhatsApp(contact.whatsapp, cta.whatsappMessage) : "";
  const callHref = cta?.callLabel && contact.primaryPhone ? toTel(contact.primaryPhone) : "";

  return (
    <>
      <DarkHero
        eyebrow={hero.eyebrow}
        title={title}
        subtitle={subtitle}
        aside={
          items.length > 0 && (
            <Reveal delay={0.15}>
              <Card tone="dark" padding="sm" className="sm:p-5">
                {hero.jumpTitle && (
                  <p className="px-2 pb-3 pt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{hero.jumpTitle}</p>
                )}
                <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                  {items.map((service, i) => (
                    <li key={i}>
                      <a
                        href={`#${anchorId(service, i)}`}
                        className="group flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium text-ink-200 transition hover:bg-white/10 hover:text-white"
                      >
                        <IconBox tone="light" size="sm">
                          <Icon name={service.icon} />
                        </IconBox>
                        <span className="flex-1">{service.title}</span>
                        <ArrowRight className="size-4 text-ink-500 transition group-hover:translate-x-0.5 group-hover:text-brand-300" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          )
        }
      >
        {(hero.primaryButton?.label || hero.secondaryButton?.label) && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {hero.primaryButton?.label && (
              <Button href={hero.primaryButton.href} size="lg" iconRight={<ArrowRight />} className="w-full sm:w-auto">
                {hero.primaryButton.label}
              </Button>
            )}
            {hero.secondaryButton?.label && (
              <Button href={hero.secondaryButton.href} variant="outline-light" size="lg" icon={<Phone />} className="w-full sm:w-auto">
                {hero.secondaryButton.label}
              </Button>
            )}
          </div>
        )}
        {hero.trustLine && (
          <p className="mt-6 text-sm text-ink-400">
            <RichText text={hero.trustLine} boldClassName="font-semibold text-white" />
          </p>
        )}
      </DarkHero>

      {/* Service cards */}
      {items.length > 0 && (
        <Section tone="white" id="services">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {items.map((service, i) => (
              <Reveal key={i} delay={(i % 3) * 0.06} className={SPANS[i % SPANS.length]}>
                <ServiceCard
                  service={service}
                  index={i}
                  id={anchorId(service, i)}
                  wide={WIDE.has(i % SPANS.length)}
                  enquireButton={enquireButton}
                />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Events we serve */}
      {events && (
        <Section tone="muted" id="events">
          <SectionHeading eyebrow={events.eyebrow} title={events.title} subtitle={events.subtitle} />
          {events.items?.length > 0 && (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.items.map((item, i) => (
                <Reveal key={i} as="li" delay={(i % 3) * 0.06}>
                  <Card hover className="h-full">
                    <div className="flex items-start gap-4">
                      <IconBox tone="brand" size="md">
                        <Icon name={item.icon} />
                      </IconBox>
                      <div>
                        <h3 className="text-lg">{item.title}</h3>
                        {item.text && <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.text}</p>}
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </ul>
          )}
        </Section>
      )}

      {/* What's included in every rental */}
      {included && (
        <Section tone="white" id="included">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading align="left" eyebrow={included.eyebrow} title={included.title} subtitle={included.subtitle} />
              {included.footnote && <p className="mt-6 text-sm text-ink-400">{included.footnote}</p>}
            </div>
            {included.items?.length > 0 && (
              <Reveal className="lg:col-span-7">
                {/* 1px gap on an ink-100 background draws the hairlines between cells for any item count. */}
                <Card padding="none" className="bg-ink-100">
                  <ul className="grid gap-px sm:grid-cols-2">
                    {included.items.filter(Boolean).map((item, i) => (
                      <li key={i} className="flex items-start gap-3 bg-white px-6 py-5 text-ink-800">
                        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                          <Check className="size-3.5" strokeWidth={3} />
                        </span>
                        <span className="font-medium leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {/* Why us */}
      {why && (
        <Section tone="dark" id="why" className="overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(60%_60%_at_50%_100%,black,transparent)]"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading align="left" tone="dark" eyebrow={why.eyebrow} title={why.title} subtitle={why.subtitle} className="lg:max-w-2xl" />
              {why.button?.label && (
                <span className="shrink-0">
                  <Button href={why.button.href} variant="light" size="lg" iconRight={<ArrowRight />} className="w-full sm:w-auto">
                    {why.button.label}
                  </Button>
                </span>
              )}
            </div>
            {why.features?.length > 0 && (
              <ul className="mt-12 grid gap-6 md:grid-cols-3">
                {why.features.map((feature, i) => (
                  <Reveal key={i} as="li" delay={i * 0.08}>
                    <Card tone="dark" padding="lg" className="h-full">
                      <IconBox tone="brand-solid" size="md">
                        <Icon name={feature.icon} />
                      </IconBox>
                      <h3 className="mt-6 text-xl">{feature.title}</h3>
                      {feature.description && <p className="mt-2 leading-relaxed text-ink-300">{feature.description}</p>}
                    </Card>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </Section>
      )}

      {cta && (
        <PageCta
          title={cta.title}
          subtitle={cta.subtitle}
          buttons={[
            { ...cta.button, variant: "light", icon: <ArrowRight /> },
            { label: cta.whatsappLabel, href: whatsappHref, variant: "whatsapp", icon: <FaWhatsapp /> },
            { label: cta.callLabel, href: callHref, variant: "outline-light", icon: <Phone /> },
          ]}
        />
      )}

    </>
  );
}
