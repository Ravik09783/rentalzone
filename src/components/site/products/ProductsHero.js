import { ArrowRight, ClipboardList, Phone } from "lucide-react";
import { Button, Card } from "@/components/ui";
import OpenQuoteButton from "@/components/site/quote/OpenQuoteButton";

// Dark hero: heading + buttons on the left, the "build a quote list" card on
// the right (stacks under the copy on phones).
export default function ProductsHero({ hero, itemCount, categoryCount }) {
  const card = hero.quoteCard ?? {};
  const isTel = /^tel:/i.test(hero.secondaryButton?.href ?? "");

  return (
    <section className="relative overflow-hidden bg-ink-950 text-ink-200">
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" aria-hidden="true" />
      <div className="absolute -top-32 right-[-10%] size-[32rem] rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-48 left-[-10%] size-[28rem] rounded-full bg-brand-900/30 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-28">
        <div className="max-w-2xl">
          {hero.eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              {hero.eyebrow}
            </p>
          )}
          <h1 className="text-4xl text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {hero.highlight && <span className="text-gradient-brand">{hero.highlight}</span>}
            {hero.highlight && hero.title && " "}
            {hero.title}
          </h1>
          {hero.subtitle && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">{hero.subtitle}</p>}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {hero.primaryButton?.label && (
              <Button href={hero.primaryButton.href} size="lg" iconRight={<ArrowRight />} className="sm:w-auto">
                {hero.primaryButton.label}
              </Button>
            )}
            {hero.secondaryButton?.label && (
              <Button href={hero.secondaryButton.href} variant="outline-light" size="lg" icon={isTel ? <Phone /> : undefined}>
                {hero.secondaryButton.label}
              </Button>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-400">
            {itemCount > 0 && (
              <span className="inline-flex items-center gap-2 font-medium text-ink-200">
                <span className="font-display text-xl font-bold text-white">{itemCount}</span> items in {categoryCount} {categoryCount === 1 ? "category" : "categories"}
              </span>
            )}
            {hero.trustLine && <span className="leading-relaxed">{hero.trustLine}</span>}
          </div>
        </div>

        {(card.title || card.text) && (
          <Card tone="dark" padding="lg" className="lg:ml-auto lg:w-full lg:max-w-md">
            <div className="absolute -right-16 -top-16 size-48 rounded-full bg-brand-600/25 blur-3xl" aria-hidden="true" />
            <div className="relative">
              {card.eyebrow && (
                <span className="inline-flex items-center rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-white">
                  {card.eyebrow}
                </span>
              )}
              <h2 className="mt-4 text-2xl text-white">{card.title}</h2>
              {card.text && <p className="mt-2 text-sm leading-relaxed text-ink-300">{card.text}</p>}
              {card.steps?.length > 0 && (
                <ol className="mt-5 space-y-3">
                  {card.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink-200">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-xs font-bold text-white ring-1 ring-inset ring-white/15">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              )}
              {card.button?.label && (
                <OpenQuoteButton variant="light" size="md" className="mt-6" iconRight={<ClipboardList />}>
                  {card.button.label}
                </OpenQuoteButton>
              )}
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
