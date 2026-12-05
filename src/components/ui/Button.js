import { cn } from "@/lib/cn";
import SmartLink from "./SmartLink";

// The one button. Renders a link when `href` is given (page, #section, tel:,
// mailto:, web address) and a <button> otherwise. Server-safe: no hooks.
//
//   <Button href="/contact">Get a quote</Button>
//   <Button variant="outline" size="lg" icon={<Phone />}>Call</Button>
//   <Button type="submit" loading={pending}>Save</Button>

const VARIANTS = {
  primary: "bg-brand-600 text-white shadow-glow hover:bg-brand-500 active:bg-brand-700",
  dark: "bg-ink-950 text-white hover:bg-ink-800 active:bg-ink-900",
  light: "bg-white text-ink-950 shadow-glow-white hover:bg-ink-50",
  outline: "border border-ink-200 bg-white text-ink-900 hover:border-ink-300 hover:bg-ink-50",
  "outline-light": "border border-white/25 text-white hover:border-white/50 hover:bg-white/10",
  ghost: "text-ink-700 hover:bg-ink-100 hover:text-ink-950",
  "ghost-light": "text-white/85 hover:bg-white/10 hover:text-white",
  soft: "bg-brand-50 text-brand-700 hover:bg-brand-100",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1fbe5a] shadow-[0_12px_32px_-10px_rgb(37_211_102/0.55)]",
  danger: "bg-red-600 text-white hover:bg-red-500",
  unstyled: "",
};

const SIZES = {
  xs: "h-8 gap-1.5 px-3 text-xs",
  sm: "h-9 gap-1.5 px-3.5 text-sm",
  md: "h-11 gap-2 px-5 text-sm",
  lg: "h-12 gap-2 px-6 text-base",
  xl: "h-14 gap-2.5 px-8 text-base",
};

const ICON_ONLY = { xs: "w-8 px-0", sm: "w-9 px-0", md: "w-11 px-0", lg: "w-12 px-0", xl: "w-14 px-0" };

const SHAPES = { pill: "rounded-full", rounded: "rounded-xl", square: "rounded-lg" };

export function buttonClasses({ variant = "primary", size = "md", shape = "pill", iconOnly, block, className } = {}) {
  if (variant === "unstyled") return className;
  return cn(
    "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-semibold transition-all duration-200",
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.15em] [&_svg]:shrink-0",
    "hover:-translate-y-px active:translate-y-0",
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[size] ?? SIZES.md,
    iconOnly && ICON_ONLY[size],
    SHAPES[shape] ?? SHAPES.pill,
    block && "flex w-full",
    className
  );
}

function Spinner() {
  return (
    <svg className="size-[1.15em] animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

export default function Button({
  href,
  variant,
  size,
  shape,
  icon,
  iconRight,
  iconOnly = false,
  block = false,
  loading = false,
  className,
  children,
  type = "button",
  ...props
}) {
  const classes = buttonClasses({ variant, size, shape, iconOnly, block, className });
  const content = (
    <>
      {loading ? <Spinner /> : icon}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
      {!loading && iconRight}
    </>
  );

  if (href) {
    return (
      <SmartLink href={href} className={classes} aria-disabled={loading || undefined} {...props}>
        {content}
      </SmartLink>
    );
  }
  return (
    <button type={type} className={classes} disabled={loading || props.disabled} {...props}>
      {content}
    </button>
  );
}
