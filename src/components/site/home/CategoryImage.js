import { Icon } from "@/content/icons";
import { cn } from "@/lib/cn";

// A category photo that fills its box, with a quiet placeholder when the admin
// has not set a picture yet.
export default function CategoryImage({ src, alt, icon, loading = "lazy", className }) {
  if (!src) {
    return (
      <div
        className={cn("flex size-full items-center justify-center bg-gradient-to-br from-ink-800 to-ink-950 text-white/40", className)}
        role="img"
        aria-label={alt}
      >
        <Icon name={icon} className="size-10" />
      </div>
    );
  }
  return <img src={src} alt={alt} loading={loading} className={cn("size-full object-cover", className)} />;
}
