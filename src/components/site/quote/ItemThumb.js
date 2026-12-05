import { Icon } from "@/content/icons";
import { gradientClass } from "@/content/styles";
import { cn } from "@/lib/cn";

// An item's photo, or — when the admin hasn't added one — a dark tile tinted
// with the category colour and showing the category icon.
export default function ItemThumb({ image, alt, icon, gradient, className, iconClassName = "text-4xl", loading = "lazy" }) {
  if (image) {
    return <img src={image} alt={alt ?? ""} loading={loading} className={cn("size-full object-cover", className)} />;
  }
  return (
    <div className={cn("relative flex size-full items-center justify-center overflow-hidden bg-ink-950 text-white", className)} aria-hidden="true">
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-25", gradientClass(gradient))} />
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -bottom-10 -right-6 size-40 rounded-full bg-white/10 blur-2xl" />
      <span className={cn("relative drop-shadow-[0_8px_24px_rgb(0_0_0/0.5)]", iconClassName)}>
        <Icon name={icon} />
      </span>
    </div>
  );
}
