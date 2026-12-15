import Link from "next/link";
import { ArrowRight, Check, IndianRupee, MapPin, Phone, Plus, Truck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, Card, Reveal, Section, SectionHeading, toTel, toWhatsApp } from "@/components/ui";
import { SITE_URL } from "@/lib/site-url";
import { RichText } from "../RichText";
import DarkHero from "../services/DarkHero";
import PageCta from "../services/PageCta";
import FaqCall, { answerWithPhone } from "../FaqCall";
import Breadcrumbs, { breadcrumbJsonLd } from "./Breadcrumbs";
import {
  areaPath,
  fillTemplate,
  jsonLdHtml,
  localPages,
  paragraphs,
  phoneText,
  serviceAreaPages,
  serviceAreaPath,
  serviceInAreaHref,
  servicePath,
} from "./utils";

// One landing page: a service (kind "service", /services/<slug>) or an area
// served (kind "area", /areas/<slug>). Built to answer one search, e.g.
// "LED wall on rent in Mohali": the heading says it, the text explains it,
// and the links lead to the matching areas or services.

function LinkCard({ href, title, text, label }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200"
    >
      <span className="font-display text-base font-semibold text-ink-950">{title}</span>
      {text && <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{text}</span>}
      {label && (
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-600">
          {label}
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      )}
    </Link>
  );
}

function Chips({ items, icon: ChipIcon, linked = false }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <li key={i}>
          {linked ? (
            <Link
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-sm font-medium text-ink-800 transition hover:border-brand-300 hover:text-brand-700"
            >
              {ChipIcon && <ChipIcon className="size-3.5 text-brand-600" aria-hidden="true" />}
              {item.label}
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-sm font-medium text-ink-800">
              {ChipIcon && <ChipIcon className="size-3.5 text-brand-600" aria-hidden="true" />}
              {item}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

// kind: "service", "area", or "service-area" (a service's city page, e.g.
// projector on rent in Mohali; then `city` is { slug, name } of the area).
export default function LocalPageView({ kind, page, city, local, site }) {
  const labels = local?.labels ?? {};
  const contact = site?.contact ?? {};
  const isCity = kind === "service-area" && Boolean(city);
  const isService = kind === "service" || isCity;
  const services = localPages(local?.services);
  const areas = localPages(local?.areas);
  const path = isCity ? serviceAreaPath(page.slug, city.slug) : isService ? servicePath(page.slug) : areaPath(page.slug);
  const vars = { area: isCity ? city.name : page.name, name: page.name, phone: phoneText(contact.primaryPhone) };

  const highlights = (page.highlights ?? []).filter(Boolean);
  const sections = (page.sections ?? []).filter((s) => s?.heading || s?.body);
  const faqs = (page.faqs ?? [])
    .filter((f) => f?.question)
    .map((f) => ({ question: fillTemplate(f.question, vars), answer: fillTemplate(f.answer, vars) }));
  const localities = (page.localities ?? []).filter(Boolean);

  const callHref = contact.primaryPhone ? toTel(contact.primaryPhone) : "";
  const whatsappHref = contact.whatsapp ? toWhatsApp(contact.whatsapp, fillTemplate(labels.whatsappMessage, vars)) : "";
  const quote = labels.quoteButton;

  const crumbs = [
    { label: labels.breadcrumbHome || "Home", href: "/" },
    isService
      ? { label: labels.breadcrumbServices || "Services", href: "/services" }
      : { label: labels.breadcrumbAreas || "Areas", href: "/areas" },
    ...(isCity ? [{ label: page.name, href: servicePath(page.slug) }, { label: city.name }] : [{ label: page.name }]),
  ];

  const toUrl = (href) => new URL(href, SITE_URL).href;
  const jsonLd = [
    breadcrumbJsonLd(crumbs, toUrl, toUrl(path)),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: isCity ? `${page.name} in ${city.name}` : isService ? page.name : `Event equipment rental in ${page.name}`,
      description: fillTemplate(page.seoDescription || page.intro, vars),
      url: new URL(path, SITE_URL).href,
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: isCity
        ? { "@type": "City", name: city.name }
        : isService
          ? areas.map((a) => ({ "@type": "City", name: a.name }))
          : { "@type": "City", name: page.name },
    },
    faqs.length > 0 && {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: answerWithPhone(f.answer, contact.primaryPhone) },
      })),
    },
  ].filter(Boolean);

  const others = services.filter((s) => !(isService && s.slug === page.slug));
  const otherAreas = areas.filter((a) => !(!isService && a.slug === page.slug));

  return (
    <>
      <Breadcrumbs items={crumbs} />

      <DarkHero
        eyebrow={page.eyebrow}
        title={page.title || page.name}
        subtitle={fillTemplate(page.intro, vars)}
        aside={
          highlights.length > 0 && (
            <Reveal delay={0.1}>
              <Card tone="dark" padding="lg">
                {labels.highlightsTitle && (
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{labels.highlightsTitle}</p>
                )}
                <ul className="mt-4 space-y-3">
                  {highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink-100">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          )
        }
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {callHref && labels.callLabel && (
            <Button href={callHref} size="lg" icon={<Phone />} className="w-full sm:w-auto">
              {labels.callLabel}
            </Button>
          )}
          {whatsappHref && labels.whatsappLabel && (
            <Button href={whatsappHref} variant="whatsapp" size="lg" icon={<FaWhatsapp />} className="w-full sm:w-auto">
              {labels.whatsappLabel}
            </Button>
          )}
          {quote?.label && quote?.href && (
            <Button href={quote.href} variant="outline-light" size="lg" iconRight={<ArrowRight />} className="w-full sm:w-auto">
              {quote.label}
            </Button>
          )}
        </div>
        {(page.priceNote || page.deliveryNote) && (
          <p className="mt-6 flex items-start gap-2 text-sm text-ink-300">
            {isService ? (
              <IndianRupee className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
            ) : (
              <Truck className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
            )}
            {isService ? page.priceNote : page.deliveryNote}
          </p>
        )}
      </DarkHero>

      {(sections.length > 0 || localities.length > 0) && (
        <Section tone="white">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <article className="lg:col-span-8">
              {sections.map((s, i) => (
                <Reveal key={i} as="section" y={12} className="border-b border-ink-100 py-8 first:pt-0 last:border-b-0">
                  {s.heading && <h2 className="text-2xl sm:text-3xl">{s.heading}</h2>}
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-ink-600">
                    {paragraphs(s.body).map((line, j) => (
                      <p key={j}>
                        <RichText text={line} boldClassName="font-semibold text-ink-950" />
                      </p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </article>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                {!isService && localities.length > 0 && (
                  <Card tone="muted" padding="lg">
                    <h2 className="text-lg">{fillTemplate(labels.localitiesTitle, vars)}</h2>
                    <div className="mt-4">
                      <Chips items={localities} icon={MapPin} />
                    </div>
                    {page.deliveryNote && <p className="mt-4 text-sm leading-relaxed text-ink-500">{page.deliveryNote}</p>}
                  </Card>
                )}
                {isService && page.priceNote && (
                  <Card tone="muted" padding="lg">
                    {labels.priceTitle && <h2 className="text-lg">{labels.priceTitle}</h2>}
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{page.priceNote}</p>
                    {labels.pricesLink?.label && labels.pricesLink?.href && (
                      <Button href={labels.pricesLink.href} variant="soft" size="sm" iconRight={<ArrowRight />} className="mt-4">
                        {labels.pricesLink.label}
                      </Button>
                    )}
                  </Card>
                )}
                <Card padding="lg">
                  <p className="font-display text-lg font-semibold text-ink-950">{labels.ctaTitle}</p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {callHref && labels.callLabel && (
                      <Button href={callHref} variant="dark" icon={<Phone />} block>
                        {contact.primaryPhone}
                      </Button>
                    )}
                    {whatsappHref && labels.whatsappLabel && (
                      <Button href={whatsappHref} variant="whatsapp" icon={<FaWhatsapp />} block>
                        {labels.whatsappLabel}
                      </Button>
                    )}
                  </div>
                </Card>
              </div>
            </aside>
          </div>
        </Section>
      )}

      {/* Cross-links: services in this area, or areas for this service. */}
      <Section tone="muted">
        {isService ? (
          <>
            {areas.length > 0 && (
              <div>
                <SectionHeading title={labels.serviceAreasTitle} align="left" />
                <div className="mt-6">
                  <Chips
                    items={areas
                      .filter((a) => a.slug !== city?.slug)
                      .map((a) => ({ label: `${page.name} in ${a.name}`, href: serviceInAreaHref(page, a.slug, local?.areas) }))}
                    icon={MapPin}
                    linked
                  />
                </div>
              </div>
            )}
            {others.length > 0 && (
              <div className="mt-14">
                <SectionHeading title={labels.relatedTitle} align="left" />
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {others.map((s) => (
                    <LinkCard key={s.slug} href={servicePath(s.slug)} title={s.name} text={s.intro} label={labels.viewLabel} />
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {services.length > 0 && (
              <div>
                <SectionHeading title={fillTemplate(labels.areaServicesTitle, vars)} align="left" />
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((s) => (
                    <LinkCard
                      key={s.slug}
                      href={serviceAreaPages(s, local?.areas).some((p) => p.area === page.slug) ? serviceAreaPath(s.slug, page.slug) : servicePath(s.slug)}
                      title={s.name}
                      text={s.intro}
                      label={labels.viewLabel}
                    />
                  ))}
                </div>
              </div>
            )}
            {otherAreas.length > 0 && (
              <div className="mt-14">
                <SectionHeading title={labels.otherAreasTitle} align="left" />
                <div className="mt-6">
                  <Chips items={otherAreas.map((a) => ({ label: a.name, href: areaPath(a.slug) }))} icon={MapPin} linked />
                </div>
              </div>
            )}
          </>
        )}
      </Section>

      {faqs.length > 0 && (
        <Section tone="white">
          <SectionHeading title={labels.faqTitle} align="left" />
          <div className="mt-8 max-w-3xl divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
            {faqs.map((f, i) => (
              <details key={i} name="local-faq" className="group" open={i === 0 || undefined}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-ink-950 transition hover:bg-ink-50/70 sm:px-6 [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-500 transition-all duration-300 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white"
                    aria-hidden="true"
                  >
                    <Plus className="size-4" />
                  </span>
                </summary>
                {f.answer && <p className="px-5 pb-4 text-base leading-relaxed text-ink-600 sm:px-6">{f.answer}</p>}
                <FaqCall contact={contact} />
              </details>
            ))}
          </div>
        </Section>
      )}

      <PageCta
        title={labels.ctaTitle}
        subtitle={labels.ctaText}
        buttons={[
          { label: labels.callLabel, href: callHref, icon: <Phone /> },
          { label: labels.whatsappLabel, href: whatsappHref, icon: <FaWhatsapp /> },
          { label: quote?.label, href: quote?.href },
        ]}
      />

      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(data)} />
      ))}
    </>
  );
}
