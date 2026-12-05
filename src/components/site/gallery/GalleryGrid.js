"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Maximize2 } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { cn } from "@/lib/cn";
import Lightbox from "./Lightbox";
import SafeImage from "./SafeImage";
import { photoCategories, photoCategory, usablePhotos } from "./photos";

// Filter chips + photo grid + lightbox. Everything comes from props so the
// admin preview can mount it without any data fetching.

export default function GalleryGrid({ photos: rawPhotos, allLabel = "All", emptyText }) {
  const photos = usablePhotos(rawPhotos);
  const categories = photoCategories(photos);

  const [selected, setSelected] = useState("");
  const [openIndex, setOpenIndex] = useState(-1);
  const triggerRef = useRef(null);

  // If the admin removes the selected category, fall back to "All".
  const active = categories.includes(selected) ? selected : "";
  const visible = active ? photos.filter((p) => photoCategory(p) === active) : photos;

  const openAt = (i, e) => {
    triggerRef.current = e?.currentTarget ?? null;
    setOpenIndex(i);
  };
  const close = () => {
    setOpenIndex(-1);
    const el = triggerRef.current;
    if (el && typeof el.focus === "function") requestAnimationFrame(() => el.focus());
  };

  if (photos.length === 0) {
    return <EmptyState icon={<Camera />} title={emptyText || "Photos coming soon"} className="bg-white" />;
  }

  return (
    <div>
      {categories.length > 0 && (
        <div className="-mx-4 mb-8 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:px-0" role="group" aria-label="Filter photos by event type">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center">
            <Chip active={active === ""} onClick={() => setSelected("")} count={photos.length}>
              {allLabel || "All"}
            </Chip>
            {categories.map((c) => (
              <Chip key={c} active={active === c} onClick={() => setSelected(c)} count={photos.filter((p) => photoCategory(p) === c).length}>
                {c}
              </Chip>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {visible.map((photo, i) => {
            const caption = photo.caption?.trim();
            const alt = photo.alt?.trim() || caption || `Photo ${i + 1}`;
            const featured = i % 6 === 0;
            return (
              <li key={`${photo.image}-${i}`} className={cn("min-w-0", featured && "col-span-2 lg:row-span-2")}>
                <button
                  type="button"
                  onClick={(e) => openAt(i, e)}
                  aria-label={caption ? `Open photo: ${caption}` : `Open photo ${i + 1}`}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl bg-ink-100 text-left shadow-card transition-shadow duration-300 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                >
                  <div className="aspect-[4/3] h-full w-full">
                    <SafeImage
                      key={photo.thumbnail || photo.image}
                      src={photo.thumbnail || photo.image}
                      alt={alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      fallbackClassName="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink-100 text-ink-400"
                    />
                  </div>
                  {/* Caption overlay */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 via-ink-950/40 to-transparent p-3 pt-10 sm:p-4 sm:pt-12"
                    aria-hidden="true"
                  >
                    {photo.category && (
                      <span className="mb-1 hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-300 sm:block">{photo.category}</span>
                    )}
                    {caption && <p className={cn("line-clamp-1 text-xs font-medium text-white sm:line-clamp-2 sm:text-sm", featured && "lg:text-base")}>{caption}</p>}
                  </div>
                  <span
                    className="pointer-events-none absolute right-3 top-3 hidden size-9 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow-card transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:flex"
                    aria-hidden="true"
                  >
                    <Maximize2 className="size-4" />
                  </span>
                </button>
              </li>
            );
          })}
        </motion.ul>
      </AnimatePresence>

      <AnimatePresence>
        {openIndex >= 0 && openIndex < visible.length && (
          <Lightbox photos={visible} index={openIndex} onIndexChange={setOpenIndex} onClose={close} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Chip({ active, count, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-all duration-200",
        active ? "border-ink-950 bg-ink-950 text-white shadow-card" : "border-ink-200 bg-white text-ink-700 hover:-translate-y-px hover:border-ink-300 hover:bg-ink-50"
      )}
    >
      {children}
      {typeof count === "number" && (
        <span className={cn("rounded-full px-1.5 text-[11px] tabular-nums", active ? "bg-white/15 text-white/80" : "bg-ink-100 text-ink-500")}>{count}</span>
      )}
    </button>
  );
}
