"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut, Menu, X, Eye } from "lucide-react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/cn";
import { signOut } from "@/app/admin/actions";
import { NAV_ITEMS, isActivePath } from "./nav";

// The admin frame: a fixed sidebar on large screens, a compact top bar with a
// drawer below that. The content scrolls with the window (no sticky top bar on
// desktop) so screens can use their own `sticky top-0` toolbars.

function Brand({ onNavigate }) {
  return (
    <Link href="/admin" onClick={onNavigate} className="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-white/5">
      <img src="/rental_logo.png" alt="Rental Zone" className="h-6 w-auto" />
      <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-300">Admin</span>
    </Link>
  );
}

function NavLinks({ pathname, counts, onNavigate }) {
  return (
    <ul className="space-y-0.5">
      {NAV_ITEMS.map((item) => {
        const active = isActivePath(pathname, item);
        const count = item.badge ? counts?.[item.badge] ?? 0 : 0;
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                active ? "bg-white/10 text-white shadow-[inset_3px_0_0_0_var(--color-brand-500)]" : "text-ink-300 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className={cn("size-[18px] shrink-0", active ? "text-brand-300" : "text-ink-400 group-hover:text-ink-200")} aria-hidden="true" />
              <span className="flex-1 truncate">{item.label}</span>
              {count > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[11px] font-bold text-white" aria-label={`${count} new`}>
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function SidebarFooter({ email, preview }) {
  return (
    <div className="space-y-2 border-t border-white/10 pt-3">
      {/* Plain link: the public site is a separate app shell and loads its own styles. */}
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium text-ink-300 transition-colors hover:bg-white/5 hover:text-white"
      >
        <ExternalLink className="size-[18px] text-ink-400" aria-hidden="true" />
        View site
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <div className="flex items-center gap-3 rounded-xl px-3 py-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold uppercase text-white">
          {email?.[0] ?? "?"}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-medium text-white" title={email}>
            {email}
          </span>
          {preview ? (
            <Badge tone="warning" size="sm" className="mt-1">
              <Eye className="size-3" aria-hidden="true" />
              Preview mode
            </Badge>
          ) : (
            <span className="block text-[11px] text-ink-400">Signed in</span>
          )}
        </span>
        <form action={signOut}>
          <button
            type="submit"
            className="flex size-9 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="size-[18px]" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminShell({ email, preview = false, counts = {}, children }) {
  const pathname = usePathname() ?? "/admin";
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Close the drawer with Escape and keep the page from scrolling behind it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const sidebarInner = (
    <>
      <div className="px-3 pt-4">
        <Brand onNavigate={close} />
      </div>
      <nav aria-label="Admin" className="mt-5 flex-1 overflow-y-auto px-3">
        <NavLinks pathname={pathname} counts={counts} onNavigate={close} />
      </nav>
      <div className="px-3 pb-4">
        <SidebarFooter email={email} preview={preview} />
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-ink-50 text-ink-800">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-ink-950 text-ink-200 lg:flex" aria-label="Sidebar">
        {sidebarInner}
      </aside>

      {/* Mobile top bar */}
      <header className="flex h-14 items-center gap-2 border-b border-ink-100 bg-white px-3 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex size-10 items-center justify-center rounded-xl text-ink-700 hover:bg-ink-100"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="admin-drawer"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <Link href="/admin" className="flex items-center gap-2 font-display text-sm font-bold text-ink-950">
          <span className="flex h-8 items-center rounded-lg bg-ink-950 px-2">
            <img src="/rental_logo.png" alt="Rental Zone" className="h-4 w-auto" />
          </span>
          admin
        </Link>
        {preview && (
          <Badge tone="warning" size="sm" className="ml-auto">
            Preview
          </Badge>
        )}
      </header>

      {/* Mobile drawer */}
      <div
        className={cn("fixed inset-0 z-40 lg:hidden", open ? "" : "pointer-events-none")}
        aria-hidden={!open}
      >
        <div
          className={cn("absolute inset-0 bg-ink-950/60 transition-opacity duration-200", open ? "opacity-100" : "opacity-0")}
          onClick={close}
        />
        <aside
          id="admin-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            "absolute inset-y-0 left-0 flex w-[min(18rem,85vw)] flex-col bg-ink-950 text-ink-200 shadow-2xl transition-transform duration-200",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-2 top-4 flex size-9 items-center justify-center rounded-lg text-ink-300 hover:bg-white/10 hover:text-white"
            aria-label="Close menu"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          {sidebarInner}
        </aside>
      </div>

      <main className="min-w-0 lg:pl-64">{children}</main>
    </div>
  );
}
