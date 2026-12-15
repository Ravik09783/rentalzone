"use client";

import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui";
import { useQuote } from "@/components/site/quote/QuoteProvider";
import { quoteItemId } from "@/components/site/quote/price";

// "Add to quote" on an item's own page; once added it opens the quote list.
export default function ItemQuoteButton({ item, category, addLabel, inQuoteLabel }) {
  const { items, add, open } = useQuote();
  const id = quoteItemId(category.name, item.name);
  const inQuote = items.some((it) => it.id === id);

  if (inQuote) {
    return (
      <Button onClick={open} variant="outline-light" size="lg" icon={<Check />} className="w-full sm:w-auto">
        {inQuoteLabel}
      </Button>
    );
  }
  return (
    <Button
      onClick={() =>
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
        })
      }
      variant="outline-light"
      size="lg"
      icon={<Plus />}
      className="w-full sm:w-auto"
    >
      {addLabel}
    </Button>
  );
}
