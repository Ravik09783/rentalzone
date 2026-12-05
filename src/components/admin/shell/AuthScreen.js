import Link from "next/link";
import { ShieldCheck, Zap, Smartphone } from "lucide-react";

// Split-screen frame for the sign-in and password pages: dark brand panel on
// the left, a form card on the right.
const BENEFITS = [
  { icon: Zap, text: "Edit every page of the website and see it live in seconds." },
  { icon: ShieldCheck, text: "Create invoices and quotations, and track pending payments." },
  { icon: Smartphone, text: "Answer enquiries from your phone by call or WhatsApp." },
];

export default function AuthScreen({ title, description, footer, children }) {
  return (
    <main className="grid min-h-screen bg-ink-50 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="relative hidden overflow-hidden bg-ink-950 text-ink-200 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full bg-brand-600/30 blur-3xl" aria-hidden="true" />
        <Link href="/" className="relative inline-flex w-fit items-center gap-3" aria-label="Rental Zone website">
          <img src="/rental_logo.png" alt="Rental Zone" className="h-8 w-auto" />
          <span className="border-l border-white/15 pl-3 text-xs leading-tight text-ink-400">
            Bhardwaj
            <br />
            Electricals
          </span>
        </Link>
        <div className="relative max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">Admin</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Your website and billing, <span className="text-brand-300">in one place.</span>
          </h2>
          <ul className="mt-8 space-y-4">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm leading-relaxed text-ink-300">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-300 ring-1 ring-inset ring-white/15">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-ink-500">Zirakpur · Chandigarh Tricity</p>
      </aside>

      <section className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <Link href="/" className="mb-6 flex h-12 items-center rounded-2xl bg-ink-950 px-4 shadow-card lg:hidden" aria-label="Rental Zone website">
          <img src="/rental_logo.png" alt="Rental Zone" className="h-6 w-auto" />
        </Link>
        <div className="w-full max-w-md rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-ink-950">{title}</h1>
          {description && <p className="mt-1.5 text-sm text-ink-500">{description}</p>}
          <div className="mt-6">{children}</div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-ink-500">
          {footer}
          <Link href="/" className="font-medium text-ink-700 hover:text-brand-600">
            ← Back to the website
          </Link>
        </div>
      </section>
    </main>
  );
}

export function AuthLink({ href, children }) {
  return (
    <Link href={href} className="font-medium text-brand-600 hover:text-brand-700 hover:underline">
      {children}
    </Link>
  );
}
