"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/cn";
import SafeImage from "./SafeImage";

// Full-screen photo viewer.
//   keyboard: ← → to move, Esc to close, Tab cycles inside the dialog
//   touch: swipe left / right
//   neighbours are preloaded so the next photo appears instantly
//
// Rendered through a portal so transforms on ancestors (Reveal) can't trap it.

const FOCUSABLE = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const SWIPE_PX = 60;

const slide = {
  enter: (dir) => ({ x: dir > 0 ? 48 : dir < 0 ? -48 : 0, opacity: 0, scale: 0.98 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? -48 : dir < 0 ? 48 : 0, opacity: 0, scale: 0.98 }),
};

export default function Lightbox({ photos, index, onIndexChange, onClose }) {
  const dialogRef = useRef(null);
  const [direction, setDirection] = useState(0);
  const count = photos.length;
  const photo = photos[index];

  const go = useCallback(
    (step) => {
      if (count < 2) return;
      setDirection(step);
      onIndexChange((index + step + count) % count);
    },
    [count, index, onIndexChange]
  );

  // Focus the dialog on open and lock the page behind it.
  useEffect(() => {
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, []);

  // Preload the neighbours.
  useEffect(() => {
    if (count < 2) return;
    for (const offset of [1, -1]) {
      const src = photos[(index + offset + count) % count]?.image;
      if (src) {
        const img = new Image();
        img.src = src;
      }
    }
  }, [photos, index, count]);

  // Keys are handled on the document so they work even if focus lands on the
  // page body (for example after a click on the backdrop).
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Tab") {
        // Keep focus inside the dialog, cycling only through visible controls.
        const dialog = dialogRef.current;
        if (!dialog) return;
        const nodes = [...dialog.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const current = document.activeElement;
        const outside = !dialog.contains(current);
        if (e.shiftKey && (outside || current === first || current === dialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (outside || current === last)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [go, onClose]);

  const onDragEnd = (_, info) => {
    if (info.offset.x < -SWIPE_PX || info.velocity.x < -500) go(1);
    else if (info.offset.x > SWIPE_PX || info.velocity.x > 500) go(-1);
  };

  if (!photo) return null;
  const caption = photo.caption?.trim();
  const alt = photo.alt?.trim() || caption || `Photo ${index + 1}`;

  const navButton = "absolute top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/20 sm:inline-flex";

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={caption ? `${caption} (photo ${index + 1} of ${count})` : `Photo ${index + 1} of ${count}`}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex flex-col bg-ink-950/95 text-white outline-none backdrop-blur-sm"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 text-sm">
          <span className="font-display font-semibold tabular-nums">
            {index + 1} <span className="text-white/40">/ {count}</span>
          </span>
          {photo.category && <Badge tone="light">{photo.category}</Badge>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/20"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Photo */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={`${index}-${photo.image}`}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={onDragEnd}
            className="flex max-h-full max-w-full cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
          >
            <SafeImage
              key={photo.image}
              src={photo.image}
              alt={alt}
              draggable={false}
              className="max-h-[calc(100dvh-11rem)] max-w-full select-none rounded-2xl object-contain shadow-card-hover"
              fallbackClassName="flex aspect-[4/3] w-[min(90vw,40rem)] flex-col items-center justify-center gap-2 rounded-2xl bg-white/5 text-white/50 ring-1 ring-white/10"
              label="This photo could not be loaded"
            />
          </motion.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={cn(navButton, "left-4")}>
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={cn(navButton, "right-4")}>
              <ChevronRight className="size-6" />
            </button>
          </>
        )}
      </div>

      {/* Caption + mobile controls */}
      <div className="flex items-center justify-between gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-6 sm:pb-5">
        {count > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 sm:hidden"
          >
            <ChevronLeft className="size-5" />
          </button>
        )}
        <p className="min-w-0 flex-1 text-center text-sm leading-relaxed text-white/80 sm:text-base" aria-live="polite">
          {caption || <span className="text-white/40">Photo {index + 1}</span>}
        </p>
        {count > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 sm:hidden"
          >
            <ChevronRight className="size-5" />
          </button>
        )}
      </div>
    </motion.div>,
    document.body
  );
}
