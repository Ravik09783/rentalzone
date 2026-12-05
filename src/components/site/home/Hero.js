import { ArrowRight } from "lucide-react";
import { Button, IconBox } from "@/components/ui";
import { RichText } from "@/components/site/RichText";
import { Icon } from "@/content/icons";
import { cn } from "@/lib/cn";
import CategoryImage from "./CategoryImage";

// One photo of the collage, captioned with the category name and price.
function Tile({ category, large = false, className }) {
  if (!category) return null;
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-ink-900 ring-1 ring-white/10", className)}>
      <CategoryImage
        src={category.image}
        alt={category.name}
        icon={category.icon}
        loading="eager"
        className="absolute inset-0 transition-transform duration-700 hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 via-ink-950/40 to-transparent px-3 pb-3 pt-10 sm:px-4 sm:pb-4">
        <p className={cn("font-display font-semibold leading-tight text-white", large ? "text-base sm:text-lg" : "text-xs sm:text-sm")}>{category.name}</p>
        {category.pricing && <p className={cn("mt-0.5 text-brand-300", large ? "text-sm" : "text-[11px] sm:text-xs")}>{category.pricing}</p>}
      </div>
    </div>
  );
}

function FloatingBadge({ badge, className }) {
  if (!badge?.title) return null;
  return (
    <div className={cn("flex items-start gap-3 rounded-2xl bg-white p-3 pr-4 text-ink-950 shadow-card-hover sm:items-center", className)}>
      <IconBox tone="brand" size="sm">
        <Icon name={badge.icon} />
      </IconBox>
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-tight sm:whitespace-nowrap">{badge.title}</p>
        {badge.text && <p className="mt-1 text-xs leading-snug text-ink-500 sm:mt-0.5 sm:whitespace-nowrap">{badge.text}</p>}
      </div>
    </div>
  );
}

export default function Hero({ hero, categories = [] }) {
  const tiles = categories.slice(0, 3);
  const [badgeA, badgeB] = hero.badges ?? [];
  const trust = (hero.trust ?? []).filter((t) => t.value || t.label);

  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(75%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-[420px] rounded-full bg-brand-900/30 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 pb-32 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-40 lg:pt-24">
        {/* No Reveal here: the hero is the first paint and must not wait for JavaScript. */}
        <div className="lg:col-span-6">
          {hero.eyebrow && (
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-brand-400 animate-pulse-ring" aria-hidden="true" />
                <span className="relative size-2 rounded-full bg-brand-400" aria-hidden="true" />
              </span>
              {hero.eyebrow}
            </p>
          )}
          <h1 className="mt-6 max-w-xl text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            <RichText text={hero.title} boldClassName="text-gradient-brand" />
          </h1>
          {hero.subtitle && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">{hero.subtitle}</p>}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {hero.primaryButton?.label && (
              <Button href={hero.primaryButton.href} size="lg" iconRight={<ArrowRight />} className="w-full sm:w-auto">
                {hero.primaryButton.label}
              </Button>
            )}
            {hero.secondaryButton?.label && (
              <Button href={hero.secondaryButton.href} variant="outline-light" size="lg" className="w-full sm:w-auto">
                {hero.secondaryButton.label}
              </Button>
            )}
          </div>

          {trust.length > 0 && (
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-8 sm:grid-cols-4">
              {trust.map((item, i) => (
                <li key={i}>
                  <p className="font-display text-xl font-bold tracking-tight text-white">{item.value}</p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-ink-400">{item.label}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:ml-auto lg:max-w-none">
            <div className="grid grid-cols-5 grid-rows-2 gap-3 sm:gap-4">
              <Tile category={tiles[0]} large className="col-span-3 row-span-2 min-h-[260px]" />
              <Tile category={tiles[1]} className="col-span-2 aspect-square" />
              <Tile category={tiles[2]} className="col-span-2 aspect-square" />
            </div>
            {/* On phones the badges sit under the photos; from `sm` up they float over them. */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:contents">
              <FloatingBadge badge={badgeA} className="sm:absolute sm:-left-6 sm:bottom-24 sm:max-w-[80%]" />
              <FloatingBadge badge={badgeB} className="sm:absolute sm:-right-4 sm:top-8 sm:max-w-[60%] sm:animate-float" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
