import { cn } from "@/lib/cn";

// A page section with the standard vertical rhythm and one of four tones.
// Children are placed inside the page gutter unless `bleed` is set.
const TONES = {
  white: "bg-white",
  muted: "bg-ink-50",
  dark: "bg-ink-950 text-ink-200 [&_h1,&_h2,&_h3,&_h4]:text-white",
  brand: "bg-brand-600 text-brand-50 [&_h1,&_h2,&_h3,&_h4]:text-white",
};

export default function Section({ tone = "white", size = "md", bleed = false, className, innerClassName, children, ...props }) {
  const padding = { sm: "py-10 sm:py-14", md: "py-16 sm:py-20 lg:py-24", lg: "py-20 sm:py-28 lg:py-32", none: "" }[size];
  return (
    <section className={cn("relative", TONES[tone], padding, className)} {...props}>
      {bleed ? children : <div className={cn("container-x", innerClassName)}>{children}</div>}
    </section>
  );
}
