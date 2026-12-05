import { ArrowRight, Check } from "lucide-react";
import { Badge, Button, Card, IconBox, Reveal, Section, SectionHeading, SmartLink } from "@/components/ui";
import { Icon } from "@/content/icons";
import CategoryImage from "./CategoryImage";

export default function Categories({ heading = {}, categories = [], buttons = {} }) {
  if (categories.length === 0) return null;
  const primary = buttons.primary ?? {};
  const secondary = buttons.secondary ?? {};

  return (
    <Section tone="white" id="equipment">
      <SectionHeading eyebrow={heading.eyebrow} title={heading.title} subtitle={heading.subtitle} />

      <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {categories.map((category, i) => (
          <Reveal key={i} as="li" delay={(i % 4) * 0.07} className="flex">
            <Card hover padding="none" className="group flex w-full flex-col">
              <SmartLink href={primary.href} className="relative block aspect-[4/3] overflow-hidden bg-ink-100" aria-label={`${category.name}: ${primary.label ?? ""}`.trim()}>
                <CategoryImage
                  src={category.image}
                  alt={category.name}
                  icon={category.icon}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                {category.badge && (
                  <Badge tone="dark" className="absolute left-4 top-4 shadow-card">
                    {category.badge}
                  </Badge>
                )}
                <IconBox tone="white" size="sm" className="absolute bottom-4 right-4">
                  <Icon name={category.icon} />
                </IconBox>
              </SmartLink>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-ink-950">{category.name}</h3>
                {category.pricing && <p className="mt-1 text-sm font-semibold text-brand-600">{category.pricing}</p>}

                {category.highlights?.length > 0 && (
                  <ul className="mt-5 space-y-2.5">
                    {category.highlights.map((line, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm leading-snug text-ink-600">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto grid gap-2 pt-6">
                  {primary.label && (
                    <Button href={primary.href} variant="dark" block iconRight={<ArrowRight />}>
                      {primary.label}
                    </Button>
                  )}
                  {secondary.label && (
                    <Button href={secondary.href} variant="ghost" block>
                      {secondary.label}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
