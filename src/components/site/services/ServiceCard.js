import { ArrowRight, Check, Info } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { Icon } from "@/content/icons";
import { cn } from "@/lib/cn";

// Tile colours for the admin-chosen icon colour (keys from
// src/content/styles.js). Spelled out so Tailwind finds the classes.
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

export default function ServiceCard({ service, index, id, wide = false, enquireButton }) {
  const features = Array.isArray(service.features) ? service.features.filter(Boolean) : [];
  const accent = ACCENTS[service.color] ?? ACCENTS.red;
  const enquireHref = enquireButton?.href;

  return (
    <Card as="article" id={id} hover padding="none" className="flex h-full flex-col scroll-mt-24">
      <div className="flex-1 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className={cn("inline-flex size-14 shrink-0 items-center justify-center rounded-2xl text-2xl [&_svg]:size-[1em]", accent)}>
            <Icon name={service.icon} />
          </div>
          <span className="font-display text-sm font-semibold tabular-nums text-ink-300">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-6 text-xl sm:text-2xl">{service.title}</h3>
        {service.description && <p className="mt-2 leading-relaxed text-ink-500">{service.description}</p>}
        {features.length > 0 && (
          <ul className={cn("mt-6 grid gap-2.5", wide && "sm:grid-cols-2")}>
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-ink-700">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        )}
        {service.link?.label && service.link?.href && (
          <Button href={service.link.href} variant="soft" size="sm" iconRight={<ArrowRight />} className="mt-6">
            {service.link.label}
          </Button>
        )}
      </div>
      {(service.note || (enquireButton?.label && enquireHref)) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/70 px-6 py-4 sm:px-8">
          {service.note ? (
            <p className="flex items-center gap-2 text-xs font-medium text-ink-500">
              <Info className="size-3.5 shrink-0 text-brand-600" />
              {service.note}
            </p>
          ) : (
            <span />
          )}
          {enquireButton?.label && enquireHref && (
            <Button href={enquireHref} variant="ghost" size="sm" iconRight={<ArrowRight />} className="-mr-2 ml-auto">
              {enquireButton.label}
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
