import { ArrowRight, Check, Phone, Quote } from "lucide-react";
import { Button, Card, IconBox, Reveal, Section, SectionHeading, Stat } from "@/components/ui";
import { Icon } from "@/content/icons";
import { RichText } from "./RichText";
import DarkHero from "./services/DarkHero";
import PageCta from "./services/PageCta";
import HeroPhoto from "./about/HeroPhoto";
import Timeline from "./about/Timeline";

// Tile colours for the admin-chosen icon colour on the approach cards (keys
// from src/content/styles.js). Spelled out so Tailwind finds the classes.
const ACCENTS = {
  purple: "bg-purple-50 text-purple-600",
  blue: "bg-sky-50 text-sky-600",
  yellow: "bg-amber-50 text-amber-600",
  green: "bg-emerald-50 text-emerald-600",
  red: "bg-brand-50 text-brand-600",
  indigo: "bg-indigo-50 text-indigo-600",
  pink: "bg-pink-50 text-pink-600",
  gray: "bg-ink-100 text-ink-700",
};

export default function AboutView({ content }) {
  const {
    eyebrow,
    image,
    imageAlt,
    badge,
    stat,
    title,
    intro,
    highlightsIntro,
    highlights = [],
    heroButtons = {},
    milestones,
    approachEyebrow,
    approachTitle,
    approachSubtitle,
    approachCards = [],
    values,
    philosophy,
    stats,
    cta,
  } = content;

  const highlightItems = highlights.filter(Boolean);
  const statItems = stats?.items?.filter((s) => s?.value) ?? [];

  return (
    <>
      <DarkHero
        eyebrow={eyebrow}
        title={title}
        aside={<HeroPhoto image={image} alt={imageAlt} badge={badge} stat={stat} />}
      >
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">
            <RichText text={intro} boldClassName="font-semibold text-white" />
          </p>
        )}
        {highlightsIntro && (
          <p className="mt-8 text-sm font-medium text-ink-200">
            <RichText text={highlightsIntro} boldClassName="font-semibold text-brand-300" />
          </p>
        )}
        {highlightItems.length > 0 && (
          <ul className="mt-4 grid max-w-2xl gap-x-6 gap-y-3 sm:grid-cols-2">
            {highlightItems.map((item, i) => (
              <Reveal key={i} as="li" delay={0.1 + i * 0.06} y={10} className="flex items-start gap-3 text-sm text-ink-200">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {item}
              </Reveal>
            ))}
          </ul>
        )}
        {(heroButtons.primary?.label || heroButtons.secondary?.label) && (
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {heroButtons.primary?.label && (
              <Button href={heroButtons.primary.href} size="lg" icon={<Phone />} className="w-full sm:w-auto">
                {heroButtons.primary.label}
              </Button>
            )}
            {heroButtons.secondary?.label && (
              <Button href={heroButtons.secondary.href} variant="outline-light" size="lg" iconRight={<ArrowRight />} className="w-full sm:w-auto">
                {heroButtons.secondary.label}
              </Button>
            )}
          </div>
        )}
      </DarkHero>

      {/* Milestones */}
      {milestones?.items?.length > 0 && (
        <Section tone="white" id="journey">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading align="left" eyebrow={milestones.eyebrow} title={milestones.title} subtitle={milestones.subtitle} />
              </div>
            </div>
            <div className="lg:col-span-8">
              <Timeline items={milestones.items} />
            </div>
          </div>
        </Section>
      )}

      {/* Service approach */}
      {approachCards.length > 0 && (
        <Section tone="muted" id="approach">
          <SectionHeading eyebrow={approachEyebrow} title={approachTitle} subtitle={approachSubtitle} />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {approachCards.map((card, i) => (
              <Reveal key={i} as="li" delay={i * 0.08}>
                <Card hover padding="lg" className="h-full">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div
                      className={`inline-flex size-14 shrink-0 items-center justify-center rounded-2xl text-2xl [&_svg]:size-[1em] ${
                        ACCENTS[card.color] ?? ACCENTS.red
                      }`}
                    >
                      <Icon name={card.icon} />
                    </div>
                    <div>
                      <h3 className="text-xl">{card.title}</h3>
                      {card.text && <p className="mt-2 leading-relaxed text-ink-500">{card.text}</p>}
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* Values */}
      {values?.items?.length > 0 && (
        <Section tone="white" id="values">
          <SectionHeading eyebrow={values.eyebrow} title={values.title} subtitle={values.subtitle} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.items.map((item, i) => (
              <Reveal key={i} as="li" delay={i * 0.06}>
                <Card hover className="h-full">
                  <IconBox tone="brand" size="md">
                    <Icon name={item.icon} />
                  </IconBox>
                  <h3 className="mt-5 text-lg">{item.title}</h3>
                  {item.text && <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>}
                </Card>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* Philosophy + numbers */}
      {(philosophy?.quote || statItems.length > 0) && (
        <Section tone="dark" id="philosophy" className="overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(60%_60%_at_50%_100%,black,transparent)]"
            aria-hidden="true"
          />
          <div className="relative">
            {philosophy?.quote && (
              <Reveal className="mx-auto max-w-4xl text-center">
                <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
                  <Quote className="size-6" aria-hidden="true" />
                </span>
                {philosophy.label && (
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{philosophy.label}</p>
                )}
                <blockquote className="mt-4">
                  <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl">
                    &ldquo;{philosophy.quote.replace(/^["“]+|["”]+$/g, "")}&rdquo;
                  </p>
                </blockquote>
                {philosophy.author && (
                  <p className="mt-8 flex items-center justify-center gap-3 text-sm text-ink-300">
                    {image && <img src={image} alt="" loading="lazy" className="size-10 rounded-full object-cover ring-2 ring-white/15" />}
                    <span className="font-medium text-white">{philosophy.author.replace(/^[—–-]\s*/, "")}</span>
                  </p>
                )}
              </Reveal>
            )}
            {statItems.length > 0 && (
              <div className={`grid grid-cols-2 gap-8 lg:grid-cols-4 ${philosophy?.quote ? "mt-16 border-t border-white/10 pt-12" : ""}`}>
                {statItems.map((item, i) => (
                  <Reveal key={i} delay={i * 0.06}>
                    <Stat value={item.value} label={item.label} tone="dark" />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </Section>
      )}

      {cta && (
        <PageCta
          title={cta.title}
          subtitle={cta.subtitle}
          buttons={[
            { ...cta.button, variant: "light", icon: <ArrowRight /> },
            { ...cta.secondaryButton, variant: "outline-light" },
          ]}
        />
      )}
    </>
  );
}
