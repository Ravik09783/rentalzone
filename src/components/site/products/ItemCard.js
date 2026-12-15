"use client";

import Link from "next/link";
import { ArrowRight, Check, Plus, ShoppingBag } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { useQuote } from "@/components/site/quote/QuoteProvider";
import { quoteItemId, splitPrice } from "@/components/site/quote/price";
import ItemThumb from "@/components/site/quote/ItemThumb";
import Stepper from "@/components/site/quote/Stepper";

// One piece of equipment: photo (or tinted tile), details, price and the
// "add to quote" control, which turns into a quantity stepper once added.
export default function ItemCard({ item, category, labels, rentButton, href, detailsLabel }) {
  const { items, add, update, remove, open } = useQuote();
  const id = quoteItemId(category.name, item.name);
  const inQuote = items.find((it) => it.id === id);
  const price = splitPrice(item.price);

  const onAdd = () =>
    add({
      id,
      name: item.name,
      category: category.name,
      price: item.price,
      image: item.image || "",
      icon: category.icon || "",
      gradient: category.gradient || "",
      qty: 1,
      days: 1,
    });

  return (
    <Card hover padding="none" className="flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden">
        <ItemThumb image={item.image} alt={item.name} icon={category.icon} gradient={category.gradient} iconClassName="text-5xl" />
        {item.popular && labels.popularLabel && (
          <Badge tone="brand" className="absolute left-4 top-4 bg-white shadow-card" dot>
            {labels.popularLabel}
          </Badge>
        )}
        {inQuote && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink-950/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            <Check className="size-3.5 text-emerald-400" />
            {labels.inQuoteLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg leading-snug">
          {href ? (
            <Link href={href} className="transition hover:text-brand-700">
              {item.name}
            </Link>
          ) : (
            item.name
          )}
        </h3>
        {item.description && <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.description}</p>}
        {href && detailsLabel && (
          <Link href={href} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
            {detailsLabel}
            <ArrowRight className="size-3.5" />
          </Link>
        )}

        {item.features?.length > 0 && (
          <div className="mt-4">
            {labels.featuresLabel && <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">{labels.featuresLabel}</p>}
            <ul className="mt-2 space-y-1.5">
              {item.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto pt-6">
          <div className="flex items-baseline gap-1 border-t border-ink-100 pt-5">
            <span className="font-display text-2xl font-bold tracking-tight text-ink-950">{price.amount}</span>
            {price.suffix && <span className="text-sm font-medium text-ink-500">{price.suffix}</span>}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {inQuote ? (
              <div className="flex flex-1 items-center gap-2">
                <Stepper
                  value={inQuote.qty}
                  min={0}
                  max={999}
                  label={`Quantity of ${item.name}`}
                  onChange={(qty) => (qty <= 0 ? remove(id) : update(id, { qty }))}
                />
                <button type="button" onClick={open} className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                  View list
                </button>
              </div>
            ) : (
              <Button onClick={onAdd} size="md" icon={<Plus />} className="flex-1">
                {labels.addToQuoteLabel}
              </Button>
            )}
            {rentButton?.label && (
              <Button href={rentButton.href} variant="outline" size="md" icon={<ShoppingBag />} className={inQuote ? "w-full" : ""}>
                {rentButton.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
