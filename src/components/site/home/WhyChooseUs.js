import { IconBox, Reveal, Section, SectionHeading } from "@/components/ui";
import { Icon } from "@/content/icons";

export default function WhyChooseUs({ content }) {
  const features = content?.features ?? [];
  const title = [content.titlePrefix, content.titleHighlight && `**${content.titleHighlight}**`].filter(Boolean).join(" ");

  return (
    <Section tone="white" id="why-us">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={content.eyebrow} title={title} subtitle={content.subtitle} align="left" className="lg:sticky lg:top-28" />
        </div>

        {features.length > 0 && (
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {features.map((feature, i) => (
              <Reveal key={i} as="li" delay={(i % 2) * 0.07} y={16}>
                <div className="flex h-full gap-4 rounded-2xl border border-ink-100 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card">
                  <IconBox tone="brand" size="md">
                    <Icon name={feature.icon} />
                  </IconBox>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-ink-950">{feature.title}</h3>
                    {feature.description && <p className="mt-1 text-sm leading-relaxed text-ink-500">{feature.description}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
