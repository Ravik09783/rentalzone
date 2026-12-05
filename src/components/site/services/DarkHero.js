import { Section, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/cn";

// The dark page banner shared by the Services, About and Terms pages: faint
// grid, a crimson glow, eyebrow + h1 (with **highlight**) + subtitle, then
// whatever the page adds (buttons, trust line). `aside` fills the right column
// on large screens.
export default function DarkHero({ eyebrow, title, subtitle, aside, size = "md", align = "left", className, children }) {
  const twoColumn = Boolean(aside);
  return (
    <Section tone="dark" size={size} className={cn("overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] size-[420px] rounded-full bg-brand-600/25 blur-3xl sm:size-[560px]"
        aria-hidden="true"
      />
      <div className={cn("relative", twoColumn && "grid gap-12 lg:grid-cols-12 lg:items-center")}>
        <div className={cn(twoColumn && "lg:col-span-7")}>
          <SectionHeading
            as="h1"
            size="lg"
            tone="dark"
            align={align}
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
          />
          {children}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </Section>
  );
}
