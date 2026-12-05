import { ArrowRight } from "lucide-react";
import { Button, IconBox, Reveal, Section, SectionHeading } from "@/components/ui";
import { Icon } from "@/content/icons";

export default function HowItWorks({ content }) {
  const steps = content?.steps ?? [];
  if (steps.length === 0) return null;

  return (
    <Section tone="muted" id="how-it-works">
      <SectionHeading eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} />

      <div className="relative mt-14">
        {/* The dotted line that joins the steps on wide screens. */}
        <div
          className="pointer-events-none absolute inset-x-[12.5%] top-8 hidden border-t-2 border-dashed border-ink-200 lg:block"
          aria-hidden="true"
        />
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <Reveal key={i} as="li" delay={i * 0.1} className="relative flex flex-col items-center text-center">
              <div className="relative">
                <IconBox tone="brand-solid" size="xl" className="ring-8 ring-ink-50">
                  <Icon name={step.icon} />
                </IconBox>
                <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-ink-950 font-display text-xs font-bold text-white ring-4 ring-ink-50">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-ink-950">{step.title}</h3>
              {step.text && <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-500">{step.text}</p>}
            </Reveal>
          ))}
        </ol>
      </div>

      {content.button?.label && (
        <div className="mt-14 text-center">
          <Button href={content.button.href} size="lg" iconRight={<ArrowRight />}>
            {content.button.label}
          </Button>
        </div>
      )}
    </Section>
  );
}
