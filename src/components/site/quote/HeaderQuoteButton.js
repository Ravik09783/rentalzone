"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList } from "lucide-react";
import { useQuote } from "./QuoteProvider";

// The quote-list button in the dark header: an icon with a count badge that
// opens the drawer. Compact on purpose: on phones the header is logo +
// this + the menu button.
export default function HeaderQuoteButton() {
  const { count, open, labels } = useQuote();
  const label = labels?.buttonLabel || "Quote list";

  return (
    <button
      type="button"
      onClick={open}
      data-quote-button
      aria-label={count ? `${label} (${count})` : label}
      title={label}
      className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
    >
      <ClipboardList className="size-5" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold leading-none text-white ring-2 ring-ink-950"
            aria-hidden="true"
          >
            {count > 99 ? "99+" : count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
