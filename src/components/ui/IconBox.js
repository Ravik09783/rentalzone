import { cn } from "@/lib/cn";

// A rounded tile holding an icon, e.g. in feature lists and benefit cards.
const TONES = {
  brand: "bg-brand-50 text-brand-600",
  "brand-solid": "bg-brand-600 text-white shadow-glow",
  ink: "bg-ink-100 text-ink-800",
  "ink-solid": "bg-ink-950 text-white",
  light: "bg-white/10 text-white ring-1 ring-inset ring-white/15",
  white: "bg-white text-brand-600 shadow-card",
};

const SIZES = { sm: "size-9 text-base rounded-lg", md: "size-12 text-xl rounded-xl", lg: "size-14 text-2xl rounded-2xl", xl: "size-16 text-3xl rounded-2xl" };

export default function IconBox({ tone = "brand", size = "md", className, children, ...props }) {
  return (
    <div className={cn("inline-flex shrink-0 items-center justify-center [&_svg]:size-[1em]", TONES[tone], SIZES[size], className)} {...props}>
      {children}
    </div>
  );
}
