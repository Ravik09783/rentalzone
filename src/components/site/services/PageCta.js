import { Button, Reveal, Section } from "@/components/ui";

// The closing call-to-action band: a crimson card on a white section with up
// to three buttons. `buttons` items: { label, href, variant, icon }; items
// without a label or href are skipped.
export default function PageCta({ title, subtitle, buttons = [] }) {
  const actions = buttons.filter((b) => b?.label && b?.href);
  return (
    <Section tone="white" size="sm" className="pb-16 sm:pb-20 lg:pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-12 text-white shadow-glow sm:px-10 sm:py-14 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(60%_80%_at_100%_50%,black,transparent)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-brand-400/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl text-white sm:text-4xl">{title}</h2>
              {subtitle && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-brand-100">{subtitle}</p>}
            </div>
            {actions.length > 0 && (
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0 lg:justify-end">
                {actions.map((b, i) => (
                  <Button
                    key={i}
                    href={b.href}
                    variant={b.variant ?? (i === 0 ? "light" : "outline-light")}
                    size="lg"
                    icon={b.icon}
                    className="w-full sm:w-auto"
                  >
                    {b.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
