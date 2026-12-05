"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/cn";

// An <img> that swaps to a quiet placeholder when the URL is empty or broken.
// Give it a `key` of the src so the broken state resets when the admin edits it.
export default function SafeImage({ src, alt, className, fallbackClassName, label, ...props }) {
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div
        role="img"
        aria-label={alt || "Photo unavailable"}
        className={cn("flex flex-col items-center justify-center gap-2 bg-ink-100 text-ink-400", fallbackClassName ?? className)}
      >
        <ImageOff className="size-7" aria-hidden="true" />
        {label && <span className="px-4 text-center text-xs font-medium">{label}</span>}
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setBroken(true)} {...props} />;
}
