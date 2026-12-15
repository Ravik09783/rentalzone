"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SearchX, Star, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, EmptyState, IconBox, Input, Reveal, Section, SectionHeading, Select, toWhatsApp } from "@/components/ui";
import { Icon } from "@/content/icons";
import { useQuote } from "@/components/site/quote/QuoteProvider";
import { parsePrice } from "@/components/site/quote/price";
import { cn } from "@/lib/cn";
import ItemCard from "./ItemCard";
import { productPath, productSlug } from "./items";

const slug = (s) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Where a category heading should land when a tab is clicked: under the sticky
// header (64/80px) plus the sticky tab bar.
const SECTION_OFFSET = "scroll-mt-[8.25rem] lg:scroll-mt-[9.5rem]";

export default function Catalogue({ content, site }) {
  const { catalogue: labels, categories, quote } = content;
  const { configure } = useQuote();
  const [query, setQuery] = useState("");
  const [popularOnly, setPopularOnly] = useState(false);
  const [sort, setSort] = useState("default");

  // Hand the (possibly admin-edited) drawer labels and contact details to the
  // globally mounted drawer.
  useEffect(() => {
    configure({ site, labels: quote });
  }, [configure, site, quote]);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = (item, category) =>
      !q ||
      [item.name, item.description, category.name, ...(item.features ?? [])].some((s) => String(s ?? "").toLowerCase().includes(q));
    return (categories ?? [])
      .map((category) => {
        let items = (category.items ?? []).filter((it) => matches(it, category) && (!popularOnly || it.popular));
        if (sort !== "default") {
          const amount = (it) => parsePrice(it.price)?.amount ?? (sort === "low" ? Infinity : -Infinity);
          items = [...items].sort((a, b) => (sort === "low" ? amount(a) - amount(b) : amount(b) - amount(a)));
        }
        return { category, id: `cat-${slug(category.name)}`, items };
      })
      .filter((s) => s.items.length > 0);
  }, [categories, query, popularOnly, sort]);

  const total = sections.reduce((n, s) => n + s.items.length, 0);
  const filtered = query.trim() !== "" || popularOnly;
  const reset = () => {
    setQuery("");
    setPopularOnly(false);
    setSort("default");
  };
  const askHref = site?.contact?.whatsapp ? toWhatsApp(site.contact.whatsapp, query ? `Hi, do you have "${query}" for rent?` : "Hi, I'm looking for equipment that isn't listed on your site.") : "";

  return (
    <Section id="equipment" tone="white" className="scroll-mt-16 lg:scroll-mt-20" innerClassName="relative">
      <SectionHeading eyebrow={labels.eyebrow} title={labels.title} subtitle={labels.subtitle} align="left" />

      {/* Search, popular, sort */}
      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchPlaceholder}
            className="rounded-full pl-10 pr-10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-400 hover:bg-ink-100 hover:text-ink-900"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPopularOnly((v) => !v)}
            aria-pressed={popularOnly}
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition",
              popularOnly ? "border-brand-600 bg-brand-600 text-white shadow-glow" : "border-ink-200 bg-white text-ink-800 hover:border-ink-300 hover:bg-ink-50"
            )}
          >
            <Star className={cn("size-4", popularOnly && "fill-current")} aria-hidden="true" />
            {labels.popularOnlyLabel}
          </button>
          <div className="min-w-0 flex-1 md:w-56 md:flex-none">
            <Select value={sort} onChange={(e) => setSort(e.target.value)} aria-label={labels.sortLabel} className="rounded-full">
              <option value="default">{labels.sortDefaultLabel}</option>
              <option value="low">{labels.sortLowHighLabel}</option>
              <option value="high">{labels.sortHighLowLabel}</option>
            </Select>
          </div>
        </div>
      </div>

      {/* Sticky category tabs */}
      <TabBar sections={sections} total={total} resultsLabel={labels.resultsLabel} />

      {sections.length === 0 ? (
        <EmptyState
          className="mt-8"
          icon={<SearchX />}
          title={labels.emptyTitle}
          description={labels.emptyText}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="outline" size="md" onClick={reset} icon={<X />}>
                {labels.clearFiltersLabel}
              </Button>
              {askHref && (
                <Button href={askHref} variant="whatsapp" size="md" icon={<FaWhatsapp />}>
                  {labels.askLabel}
                </Button>
              )}
            </div>
          }
        />
      ) : (
        <div className="space-y-16 pt-10 sm:space-y-20">
          {sections.map(({ category, id, items }) => (
            <section key={id} id={id} data-catalogue-section className={SECTION_OFFSET} aria-labelledby={`${id}-title`}>
              <div className="flex items-start gap-4">
                <IconBox tone="ink-solid" size="lg">
                  <Icon name={category.icon} />
                </IconBox>
                <div className="min-w-0">
                  <h3 id={`${id}-title`} className="text-2xl sm:text-3xl">
                    {category.name}
                  </h3>
                  {category.tagline && <p className="mt-1 text-ink-500">{category.tagline}</p>}
                </div>
                <span className="ml-auto hidden shrink-0 rounded-full bg-ink-50 px-3 py-1 text-xs font-semibold text-ink-500 sm:inline-flex">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, i) => (
                  <Reveal key={`${id}-${slug(item.name)}`} as="li" delay={Math.min(i, 5) * 0.06} className="h-full">
                    <ItemCard
                      item={item}
                      category={category}
                      labels={content}
                      rentButton={content.rentButton}
                      href={productSlug(item) ? productPath(item) : ""}
                      detailsLabel={content.itemPage?.detailsLabel}
                    />
                  </Reveal>
                ))}
              </ul>
            </section>
          ))}
          {filtered && (
            <p className="text-center text-sm text-ink-500">
              <button type="button" onClick={reset} className="font-semibold text-brand-600 hover:text-brand-700">
                {labels.clearFiltersLabel}
              </button>
            </p>
          )}
        </div>
      )}
    </Section>
  );
}

// Tabs that stay under the header while the list scrolls; the tab of the
// category currently in view is highlighted.
function TabBar({ sections, total, resultsLabel }) {
  const [activeId, setActive] = useState(sections[0]?.id ?? "");
  const rowRef = useRef(null);
  // A filter may have removed the highlighted category: fall back to the first.
  const active = sections.some((s) => s.id === activeId) ? activeId : sections[0]?.id ?? "";

  useEffect(() => {
    if (sections.length === 0) return undefined;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const offset = window.innerHeight * 0.33;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= offset) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  // Keep the highlighted tab visible in the horizontally scrolling row.
  useEffect(() => {
    const row = rowRef.current;
    const tab = row?.querySelector(`[data-tab="${active}"]`);
    if (!row || !tab) return;
    const left = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  if (sections.length === 0) return null;

  return (
    <div className="sticky top-16 z-30 -mx-4 mt-6 border-b border-ink-100 bg-white/90 px-4 backdrop-blur supports-[backdrop-filter]:bg-white/80 sm:-mx-6 sm:px-6 lg:top-20 lg:-mx-8 lg:px-8">
      <div className="flex items-center gap-4">
        <nav ref={rowRef} className="no-scrollbar -mb-px flex min-w-0 flex-1 gap-1 overflow-x-auto py-2" aria-label="Equipment categories">
          {sections.map(({ category, id, items }) => {
            const isActive = id === active;
            return (
              <a
                key={id}
                href={`#${id}`}
                data-tab={id}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActive(id)}
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors",
                  isActive ? "bg-ink-950 text-white" : "text-ink-600 hover:bg-ink-50 hover:text-ink-950"
                )}
              >
                <Icon name={category.icon} className={cn("size-4", isActive ? "text-brand-300" : "text-ink-400")} />
                {category.name}
                <span className={cn("rounded-full px-1.5 text-[11px] tabular-nums", isActive ? "bg-white/15 text-white" : "bg-ink-100 text-ink-500")}>{items.length}</span>
              </a>
            );
          })}
        </nav>
        <p className="hidden shrink-0 text-sm text-ink-500 md:block">
          <span className="font-semibold text-ink-950">{total}</span> {resultsLabel}
        </p>
      </div>
    </div>
  );
}
