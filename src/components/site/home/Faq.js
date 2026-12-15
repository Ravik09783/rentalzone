import { Phone, Plus } from "lucide-react";
import { Button, Card, IconBox, Reveal, Section, SectionHeading } from "@/components/ui";
import FaqCall, { answerWithPhone } from "../FaqCall";

// Accessible accordion built on <details>/<summary>: works without JavaScript,
// and the shared `name` keeps one answer open at a time.
export default function Faq({ content, contact }) {
  const items = (content?.items ?? []).filter((item) => item.question);
  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: answerWithPhone(item.answer, contact?.primaryPhone) },
    })),
  };

  return (
    <Section tone="white" id="faq">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} align="left" />
          {(content.contactTitle || content.contactButton?.label) && (
            <Card tone="muted" className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start">
              <IconBox tone="brand-solid" size="md">
                <Phone />
              </IconBox>
              <div className="flex-1">
                {content.contactTitle && <h3 className="text-lg font-semibold text-ink-950">{content.contactTitle}</h3>}
                {content.contactText && <p className="mt-1 text-sm leading-relaxed text-ink-500">{content.contactText}</p>}
              </div>
              {content.contactButton?.label && (
                <Button href={content.contactButton.href} variant="dark" icon={<Phone />} className="w-full sm:w-auto">
                  {content.contactButton.label}
                </Button>
              )}
            </Card>
          )}
        </div>

        <Reveal className="lg:col-span-7">
          <div className="divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
            {items.map((item, i) => (
              <details key={i} name="home-faq" className="group" open={i === 0 || undefined}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-ink-950 transition hover:bg-ink-50/70 sm:px-6 [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-500 transition-all duration-300 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white"
                    aria-hidden="true"
                  >
                    <Plus className="size-4" />
                  </span>
                </summary>
                {item.answer && <p className="px-5 pb-4 text-base leading-relaxed text-ink-600 sm:px-6">{item.answer}</p>}
                <FaqCall contact={contact} />
              </details>
            ))}
          </div>
        </Reveal>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </Section>
  );
}
