import { Award, ImageOff } from "lucide-react";
import { Reveal } from "@/components/ui";

// The founder photo in the About banner with the badge and the floating stat
// card. Falls back to a neutral placeholder when the photo URL is empty.
export default function HeroPhoto({ image, alt, badge, stat }) {
  return (
    <Reveal delay={0.15} className="relative mx-auto max-w-md lg:ml-auto lg:max-w-none">
      <div className="relative overflow-hidden rounded-3xl bg-ink-900 ring-1 ring-white/10 shadow-card-hover aspect-[4/5] sm:aspect-[5/6]">
        {image ? (
          <img src={image} alt={alt ?? ""} className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center text-ink-600">
            <ImageOff className="size-10" aria-hidden="true" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" aria-hidden="true" />
        {badge && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink-950 shadow-card backdrop-blur">
            <Award className="size-3.5 text-brand-600" aria-hidden="true" />
            {badge}
          </span>
        )}
      </div>
      {stat?.value && (
        <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 text-left shadow-card-hover ring-1 ring-ink-950/5 sm:-bottom-6 sm:left-6 lg:-left-8">
          <div className="font-display text-3xl font-bold tracking-tight text-ink-950">{stat.value}</div>
          {stat.label && <div className="mt-0.5 text-xs font-medium text-ink-500">{stat.label}</div>}
        </div>
      )}
    </Reveal>
  );
}
