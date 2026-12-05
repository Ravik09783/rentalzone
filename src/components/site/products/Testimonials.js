import { Quote } from "lucide-react";
import { Card, Reveal, Section, SectionHeading } from "@/components/ui";

const initials = (name) =>
  String(name ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

export default function Testimonials({ eyebrow, title, subtitle, testimonials }) {
  if (!testimonials?.length) return null;
  return (
    <Section tone="muted">
      <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} as="li" delay={i * 0.08} className="h-full">
            <Card hover padding="lg" className="flex h-full flex-col">
              <Quote className="size-8 text-brand-200" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink-700">“{String(t.quote ?? "").replace(/^["“]+|["”]+$/g, "")}”</blockquote>
              <footer className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink-950 font-display text-sm font-bold text-white">{initials(t.name)}</span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink-950">{t.name}</p>
                  {t.role && <p className="truncate text-sm text-ink-500">{t.role}</p>}
                </div>
              </footer>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
