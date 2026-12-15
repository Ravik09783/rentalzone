"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Mail, Phone, Plus, X } from "lucide-react";
import { FaFacebookMessenger, FaWhatsapp } from "react-icons/fa6";
import { toTel, toWhatsApp } from "@/components/ui";
import { cn } from "@/lib/cn";
import { phoneText } from "./local/utils";

// Always-reachable contact actions.
//   Desktop: a speed-dial in the bottom-right corner.
//   Mobile:  a bar fixed to the bottom of the screen (the site layout leaves
//            room for it with pb-16 md:pb-0).
export default function FloatingContact({ site }) {
  const [open, setOpen] = useState(false);
  const { contact, social, header, stickyContact: labels } = site;

  const whatsapp = contact.whatsapp && toWhatsApp(contact.whatsapp);
  const actions = [
    contact.primaryPhone && { key: "call", label: labels.callLabel, href: toTel(contact.primaryPhone), icon: Phone, className: "bg-ink-900 text-white" },
    whatsapp && { key: "whatsapp", label: labels.whatsappLabel, href: whatsapp, icon: FaWhatsapp, className: "bg-[#25D366] text-white", external: true },
    contact.email && { key: "email", label: labels.emailLabel, href: `mailto:${contact.email}`, icon: Mail, className: "bg-white text-ink-900" },
    header.cta?.href && { key: "quote", label: labels.quoteLabel, href: header.cta.href, icon: FileText, className: "bg-brand-600 text-white" },
    social.messenger && { key: "messenger", label: "Messenger", href: social.messenger, icon: FaFacebookMessenger, className: "bg-[#1877F2] text-white", external: true },
  ].filter(Boolean);

  if (actions.length === 0) return null;

  return (
    <>
      {/* Desktop speed-dial */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
        <AnimatePresence>
          {open &&
            actions.map((a, i) => (
              <motion.a
                key={a.key}
                href={a.href}
                target={a.external ? "_blank" : undefined}
                rel={a.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.9 }}
                transition={{ delay: (actions.length - 1 - i) * 0.04, duration: 0.18 }}
                className="group flex items-center gap-3"
              >
                <span className="rounded-full bg-ink-950 px-3 py-1.5 text-xs font-semibold text-white shadow-card opacity-0 transition group-hover:opacity-100">
                  {a.label}
                </span>
                <span className={cn("flex size-12 items-center justify-center rounded-full shadow-card-hover ring-1 ring-black/5 transition hover:scale-105", a.className)}>
                  <a.icon className="size-5" />
                </span>
              </motion.a>
            ))}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close contact options" : "Contact options"}
          className="relative flex size-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-glow transition hover:bg-brand-500"
        >
          {!open && <span className="absolute inset-0 rounded-full bg-brand-500 animate-pulse-ring" aria-hidden="true" />}
          <motion.span animate={{ rotate: open ? 45 : 0 }} className="relative">
            {open ? <X className="size-6 -rotate-45" /> : <Plus className="size-7" />}
          </motion.span>
        </button>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <div className="grid h-16 grid-cols-3 divide-x divide-white/10">
          {contact.primaryPhone && (
            <a href={toTel(contact.primaryPhone)} className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-white">
              <Phone className="size-5" />
              {/* The number itself, so it is always on screen on phones. */}
              {phoneText(contact.primaryPhone) || labels.callLabel}
            </a>
          )}
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#25D366]">
              <FaWhatsapp className="size-5" />
              {labels.whatsappLabel}
            </a>
          )}
          {header.cta?.href && (
            <a href={header.cta.href} className="flex flex-col items-center justify-center gap-1 bg-brand-600 text-[11px] font-semibold text-white">
              <FileText className="size-5" />
              {labels.quoteLabel}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
