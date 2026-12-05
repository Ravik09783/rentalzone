import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

// Five stars, filled to the rating (half steps supported).
export default function Stars({ rating, className }) {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  return (
    <div className={cn("flex items-center gap-0.5", className)} role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative size-4 text-ink-200">
            <Star className="size-4 fill-current" aria-hidden="true" />
            <span className="absolute inset-y-0 left-0 overflow-hidden text-amber-400" style={{ width: `${fill * 100}%` }} aria-hidden="true">
              <Star className="size-4 fill-current" />
            </span>
          </span>
        );
      })}
    </div>
  );
}
