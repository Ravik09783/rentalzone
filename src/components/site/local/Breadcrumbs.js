import Link from "next/link";
import { ChevronRight } from "lucide-react";

// The thin "Home › Services › LED wall" bar under the header of the landing
// and product pages. The last item is the current page (no link).
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-ink-950">
      <ol className="container-x flex flex-wrap items-center gap-1.5 py-3 text-xs text-ink-400">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3 text-ink-600" aria-hidden="true" />}
            {item.href ? (
              <Link href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink-200">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// schema.org BreadcrumbList for the same items; `currentUrl` is the page itself.
export const breadcrumbJsonLd = (items, toUrl, currentUrl) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.label,
    item: c.href ? toUrl(c.href) : currentUrl,
  })),
});
