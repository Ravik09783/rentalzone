import Link from "next/link";
import { ArrowRight, Check, MapPin, Phone, Plus, Truck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Badge, Button, Card, Section, SectionHeading, toTel, toWhatsApp } from "@/components/ui";
import { SITE_URL } from "@/lib/site-url";
import ItemThumb from "@/components/site/quote/ItemThumb";
import { parsePrice, splitPrice } from "@/components/site/quote/price";
import { RichText } from "../RichText";
import Breadcrumbs, { breadcrumbJsonLd } from "../local/Breadcrumbs";
import { areaPath, fillTemplate, jsonLdHtml, localPages, paragraphs, phoneText } from "../local/utils";
import FaqCall, { answerWithPhone } from "../FaqCall";
import PageCta from "../services/PageCta";
import ItemQuoteButton from "./ItemQuoteButton";
import { productItems, productPath, productVars } from "./items";

// One catalogue item's own page (/products/<slug>): price, what's included,
// how renting works, delivery areas and questions, with the phone number
// in the main button. Made to answer searches like "projector on rent in
// Chandigarh" with a page about exactly that item.
export default function ProductItemView({ item, content, local, site }) {
  const labels = content?.itemPage ?? {};
  const contact = site?.contact ?? {};
  const category = item.category ?? {};
  const vars = productVars(item, phoneText(contact.primaryPhone));
  const fill = (text) => fillTemplate(text, vars);

  const price = splitPrice(item.price);
  const hasPrice = Boolean(parsePrice(item.price));
  const features = (item.features ?? []).filter(Boolean);
  const details = paragraphs(item.details);
  const steps = (labels.steps ?? []).filter(Boolean);
  const faqs = (labels.faqs ?? [])
    .filter((f) => f?.question)
    .map((f) => ({ question: fill(f.question), answer: fill(f.answer) }));
  const related = productItems(content).filter((p) => p.category === category && p.slug !== item.slug);
  const areas = localPages(local?.areas);

  const callHref = contact.primaryPhone ? toTel(contact.primaryPhone) : "";
  const whatsappHref = contact.whatsapp ? toWhatsApp(contact.whatsapp, fill(labels.whatsappMessage)) : "";
  const guide = category.guide;

  const path = productPath(item);
  const toUrl = (href) => new URL(href, SITE_URL).href;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: labels.breadcrumbLabel || "Equipment", href: "/products" },
    { label: item.name },
  ];

  const jsonLd = [
    breadcrumbJsonLd(crumbs, toUrl, toUrl(path)),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: item.name,
      description: [item.description, ...details]
        .map((s) => String(s ?? "").trim())
        .filter(Boolean)
        .map((s) => (/[.!?]$/.test(s) ? s : `${s}.`))
        .join(" "),
      image: toUrl(item.image || "/opengraph-image"),
      category: category.name || undefined,
      url: toUrl(path),
      offers: hasPrice
        ? {
            "@type": "Offer",
            url: toUrl(path),
            price: parsePrice(item.price).amount,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: parsePrice(item.price).amount,
              priceCurrency: "INR",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" },
            },
            seller: { "@id": `${SITE_URL}/#business` },
            areaServed: areas.map((a) => ({ "@type": "City", name: a.name })),
          }
        : undefined,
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

  return (
    <>
      <Breadcrumbs items={crumbs} />

      {/* Hero: photo, name, price and the ways to book. */}
      <Section tone="dark" className="overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -top-32 right-[-10%] size-[420px] rounded-full bg-brand-600/25 blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 lg:aspect-[4/3]">
              <ItemThumb image={item.image} alt={item.name} icon={category.icon} gradient={category.gradient} iconClassName="text-7xl" loading="eager" />
              {item.popular && content.popularLabel && (
                <Badge tone="brand" className="absolute left-4 top-4 bg-white shadow-card" dot>
                  {content.popularLabel}
                </Badge>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            {category.name && (
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
                <span className="h-px w-6 bg-current" aria-hidden="true" />
                {category.name}
              </p>
            )}
            <h1 className="text-3xl text-white sm:text-4xl lg:text-5xl">
              <RichText text={fill(labels.title) || item.name} boldClassName="text-brand-300" />
            </h1>
            {item.description && <p className="mt-4 text-lg leading-relaxed text-ink-300">{item.description}</p>}

            {item.price && (
              <div className="mt-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tracking-tight text-white">{price.amount}</span>
                  {price.suffix && <span className="text-base font-medium text-ink-300">{price.suffix}</span>}
                </div>
                {hasPrice && labels.priceNote && <p className="mt-1 text-sm text-ink-400">{labels.priceNote}</p>}
              </div>
            )}

            {features.length > 0 && (
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-100">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {callHref && (
                <Button href={callHref} size="lg" icon={<Phone />} className="w-full sm:w-auto">
                  {fill(labels.callLabel) || contact.primaryPhone}
                </Button>
              )}
              {whatsappHref && labels.whatsappLabel && (
                <Button href={whatsappHref} variant="whatsapp" size="lg" icon={<FaWhatsapp />} className="w-full sm:w-auto">
                  {labels.whatsappLabel}
                </Button>
              )}
              {content.addToQuoteLabel && (
                <ItemQuoteButton item={item} category={category} addLabel={content.addToQuoteLabel} inQuoteLabel={content.inQuoteLabel} />
              )}
            </div>
            {guide?.label && guide?.href && (
              <Link href={guide.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-white">
                {guide.label}
                <ArrowRight className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </Section>

      {/* More about it, how renting works, delivery. */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {details.length > 0 && (
              <div className="space-y-4 text-base leading-relaxed text-ink-600">
                {details.map((line, i) => (
                  <p key={i}>
                    <RichText text={line} boldClassName="font-semibold text-ink-950" />
                  </p>
                ))}
              </div>
            )}
            {steps.length > 0 && (
              <div className={details.length > 0 ? "mt-12" : ""}>
                <h2 className="text-2xl sm:text-3xl">{labels.stepsTitle}</h2>
                <ol className="mt-6 space-y-4">
                  {steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 font-display text-sm font-semibold text-brand-700">
                        {i + 1}
                      </span>
                      <span className="pt-1 text-base leading-relaxed text-ink-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5">
            <Card tone="muted" padding="lg">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Truck className="size-5" />
                </span>
                <h2 className="text-lg">{labels.deliveryTitle}</h2>
              </div>
              {labels.deliveryText && <p className="mt-4 text-sm leading-relaxed text-ink-600">{labels.deliveryText}</p>}
              {areas.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {areas.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={areaPath(a.slug)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-800 transition hover:border-brand-300 hover:text-brand-700"
                      >
                        <MapPin className="size-3.5 text-brand-600" aria-hidden="true" />
                        {a.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {callHref && (
                <Button href={callHref} variant="dark" icon={<Phone />} block className="mt-6">
                  {fill(labels.callLabel) || contact.primaryPhone}
                </Button>
              )}
            </Card>
          </aside>
        </div>
      </Section>

      {faqs.length > 0 && (
        <Section tone="muted">
          <SectionHeading title={fill(labels.faqTitle)} align="left" />
          <div className="mt-8 max-w-3xl divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
            {faqs.map((f, i) => (
              <details key={i} name="item-faq" className="group" open={i === 0 || undefined}>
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

      {related.length > 0 && (
        <Section tone="white">
          <SectionHeading title={fill(labels.relatedTitle)} align="left" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={productPath(p)}
                className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200"
              >
                <span className="font-display text-base font-semibold text-ink-950">{p.name}</span>
                {p.description && <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{p.description}</span>}
                <span className="mt-auto flex items-center justify-between pt-4">
                  <span className="font-display text-lg font-bold text-ink-950">{p.price}</span>
                  <ArrowRight className="size-4 text-brand-600 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <PageCta
        title={local?.labels?.ctaTitle}
        subtitle={local?.labels?.ctaText}
        buttons={[
          { label: fill(labels.callLabel), href: callHref, icon: <Phone /> },
          { label: labels.whatsappLabel, href: whatsappHref, icon: <FaWhatsapp /> },
          { label: "All equipment & prices", href: "/products" },
        ]}
      />

      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(data)} />
      ))}
    </>
  );
}
