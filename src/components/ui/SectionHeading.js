import { cn } from "@/lib/cn";
import { RichText } from "@/components/site/RichText";

// Eyebrow + heading + subheading, used at the top of most sections.
// `title` may contain **bold** which renders in the brand colour.
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  as: Tag = "h2",
  size = "md",
  className,
  children,
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        align === "left" && "text-left",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]",
            dark ? "text-brand-300" : "text-brand-600"
          )}
        >
          <span className="h-px w-6 bg-current" aria-hidden="true" />
          {eyebrow}
          {align === "center" && <span className="h-px w-6 bg-current" aria-hidden="true" />}
        </p>
      )}
      {title && (
        <Tag
          className={cn(
            size === "lg" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl",
            dark ? "text-white" : "text-ink-950"
          )}
        >
          <RichText text={title} boldClassName={dark ? "text-brand-300" : "text-brand-600"} />
        </Tag>
      )}
      {subtitle && <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-ink-300" : "text-ink-500")}>{subtitle}</p>}
      {children}
    </div>
  );
}
