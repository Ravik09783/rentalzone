"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";

// Google Maps iframe that only loads when the visitor asks for it, which keeps
// the page light. Shows a quiet placeholder when no embed link is set.
export default function LazyMap({ src, title, loadLabel, fallbackText, className = "aspect-[4/3]" }) {
  const [loaded, setLoaded] = useState(false);
  const url = (src ?? "").trim();
  const valid = /^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(url);

  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-ink-100 bg-ink-50 shadow-card", className)}>
      {valid && loaded ? (
        <iframe
          title={title || "Map"}
          src={url}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <div className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" aria-hidden="true" />
          <span className="relative inline-flex size-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card">
            <MapPin className="size-7" aria-hidden="true" />
          </span>
          {valid ? (
            <Button type="button" variant="dark" size="md" onClick={() => setLoaded(true)} className="relative">
              {loadLabel || "Load map"}
            </Button>
          ) : (
            <p className="relative max-w-xs text-sm text-ink-500">{fallbackText || "Map coming soon."}</p>
          )}
        </div>
      )}
    </div>
  );
}
