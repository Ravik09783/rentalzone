import Link from "next/link";
import { ArrowUpRight, ExternalLink, FilePlus2, Home, Settings2 } from "lucide-react";
import { cn } from "@/lib/cn";

const ACTIONS = [
  { href: "/admin/billing", label: "New invoice", hint: "Bill a customer", icon: FilePlus2, tone: "brand" },
  { href: "/admin/pages/home", label: "Edit home page", hint: "Hero, prices, FAQ", icon: Home },
  { href: "/admin/pages/site", label: "Edit site settings", hint: "Phones, menu, footer", icon: Settings2 },
  { href: "/", label: "View site", hint: "Opens in a new tab", icon: ExternalLink, external: true },
];

export default function QuickActions({ className }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3", className)}>
      {ACTIONS.map(({ href, label, hint, icon: Icon, tone, external }) => {
        const classes = cn(
          "group flex h-full items-center gap-3 rounded-2xl border bg-white p-3.5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover",
          tone === "brand" ? "border-brand-100" : "border-ink-100"
        );
        const inner = (
          <>
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5",
                tone === "brand" ? "bg-brand-600 text-white shadow-glow" : "bg-ink-50 text-ink-700"
              )}
              aria-hidden="true"
            >
              <Icon />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-sm font-semibold text-ink-950">{label}</span>
              <span className="block truncate text-xs text-ink-500">{hint}</span>
            </span>
            <ArrowUpRight className="hidden size-4 shrink-0 text-ink-300 transition group-hover:text-brand-600 sm:block" aria-hidden="true" />
          </>
        );
        return (
          <li key={href}>
            {external ? (
              // Plain link: the public site is a separate app shell.
              <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
                {inner}
              </a>
            ) : (
              <Link href={href} className={classes}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
