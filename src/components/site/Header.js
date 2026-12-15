"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, LogIn, MapPin, Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, SmartLink, toTel, toWhatsApp } from "@/components/ui";
import { RichText } from "@/components/site/RichText";
import { cn } from "@/lib/cn";
import HeaderQuoteButton from "./quote/HeaderQuoteButton";

export default function Header({ site }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { header, contact } = site;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The open menu covers the page: stop the page scrolling behind it.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : !!href && pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-ink-950 text-white transition-shadow duration-300",
        (scrolled || open) && "shadow-[0_1px_0_rgb(255_255_255/0.08),0_12px_40px_-20px_rgb(0_0_0/0.6)]"
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20 xl:gap-6">
        <Link href="/" className="flex shrink-0 items-center" onClick={close} aria-label={site.businessName}>

          <img src={site.logo} alt={site.logoAlt} className="h-7 w-auto sm:h-8 lg:h-9" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {site.nav.map((item, i) => (
            <SmartLink
              key={i}
              href={item.href}
              className={cn(
                "relative whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium transition-colors xl:px-3.5 xl:text-sm",
                isActive(item.href) ? "text-white" : "text-white/65 hover:text-white"
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-brand-500 xl:inset-x-3.5"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </SmartLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {header.showPhone && contact.primaryPhone && (
            <span className="hidden xl:block">
              <Button href={toTel(contact.primaryPhone)} variant="ghost-light" size="sm" icon={<Phone />}>
                {contact.primaryPhone}
              </Button>
            </span>
          )}
          <HeaderQuoteButton />
          {header.cta?.label && (
            <span className="hidden sm:block">
              <Button href={header.cta.href} size="sm" iconRight={<ArrowRight />}>
                {header.cta.label}
              </Button>
            </span>
          )}
          {header.loginLabel && (
            // Plain link: the admin is a separate app shell.
            // Icon only between lg and xl, where the menu needs the room.
            <a
              href="/admin"
              aria-label={header.loginLabel}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-white/15 px-2.5 text-sm font-medium text-white/75 transition hover:border-white/40 hover:text-white lg:inline-flex xl:px-3"
            >
              <LogIn className="size-4" />
              <span className="hidden xl:inline">{header.loginLabel}</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink-950 lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col py-6">
              <nav className="flex flex-col" aria-label="Main">
                {site.nav.map((item, i) => (
                  <SmartLink
                    key={i}
                    href={item.href}
                    onClick={close}
                    className={cn(
                      "flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-semibold",
                      isActive(item.href) ? "text-brand-400" : "text-white"
                    )}
                  >
                    {item.label}
                    <ArrowRight className="size-5 text-white/30" />
                  </SmartLink>
                ))}
                {header.loginLabel && (
                  <a
                    href="/admin"
                    className="flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-semibold text-white/70"
                  >
                    {header.loginLabel}
                    <LogIn className="size-5 text-white/30" />
                  </a>
                )}
              </nav>

              <div className="mt-8 grid gap-3">
                {header.cta?.label && (
                  <Button href={header.cta.href} size="lg" block iconRight={<ArrowRight />} onClick={close}>
                    {header.cta.label}
                  </Button>
                )}
                <div className="grid grid-cols-2 gap-3">
                  {contact.primaryPhone && (
                    <Button href={toTel(contact.primaryPhone)} variant="outline-light" size="lg" block icon={<Phone />}>
                      Call
                    </Button>
                  )}
                  {contact.whatsapp && (
                    <Button href={toWhatsApp(contact.whatsapp)} variant="whatsapp" size="lg" block icon={<FaWhatsapp />}>
                      WhatsApp
                    </Button>
                  )}
                </div>
              </div>

              <div className="mt-auto grid gap-4 pt-10 text-sm text-white/60 sm:grid-cols-2">
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" />
                  <span>
                    <RichText text={contact.addressLines} lines />
                  </span>
                </p>
                <p className="flex gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-brand-400" />
                  <span>
                    <RichText text={contact.hours} lines />
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
