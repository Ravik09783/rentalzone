import { Card, IconBox, Reveal, Section } from "@/components/ui";
import { RichText } from "@/components/site/RichText";
import { Icon } from "@/content/icons";

// Four short reasons to rent, in a muted strip under the hero.
export default function Benefits({ title, benefits }) {
  if (!benefits?.length) return null;
  return (
    <Section tone="muted" size="sm" className="border-b border-ink-100">
      {title && (
        <h2 className="mb-8 text-2xl sm:text-3xl">
          <RichText text={title} boldClassName="text-brand-600" />
        </h2>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {benefits.map((b, i) => (
          <Reveal key={i} as="li" delay={i * 0.06}>
            <Card hover padding="sm" className="flex h-full items-start gap-4 p-5">
              <IconBox tone="brand" size="md">
                <Icon name={b.icon} />
              </IconBox>
              <div className="min-w-0">
                <h3 className="text-base">{b.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-500">{b.description}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
