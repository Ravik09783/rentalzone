import { cn } from "@/lib/cn";

// A white surface with the standard border, radius and shadow.
// `hover` lifts it on hover; `tone="dark"` is for dark sections.
export default function Card({ as: Tag = "div", hover = false, tone = "light", padding = "md", className, children, ...props }) {
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-2xl border transition-all duration-300",
        tone === "light" && "border-ink-100 bg-white shadow-card",
        tone === "dark" && "border-white/10 bg-white/5 backdrop-blur-sm",
        tone === "muted" && "border-ink-100 bg-ink-50",
        hover && "hover:-translate-y-1 hover:shadow-card-hover",
        { none: "", sm: "p-4", md: "p-6", lg: "p-8" }[padding],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
