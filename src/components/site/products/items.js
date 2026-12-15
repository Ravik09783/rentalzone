// The catalogue items as pages: each item of the Products page gets its own
// page at /products/<slug>. Plain helpers, safe on the server and the client.

import { cleanSlug } from "@/components/site/local/utils";
import { parsePrice } from "@/components/site/quote/price";

export const productSlug = (item) => cleanSlug(item?.slug) || cleanSlug(item?.name);
export const productPath = (item) => `/products/${productSlug(item)}`;

// Every item that can have a page, with its category; the first item wins when
// two end up with the same address.
export function productItems(content) {
  const seen = new Set();
  const out = [];
  for (const category of Array.isArray(content?.categories) ? content.categories : []) {
    for (const item of Array.isArray(category?.items) ? category.items : []) {
      const slug = productSlug(item);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      out.push({ ...item, slug, category });
    }
  }
  return out;
}

export const findProduct = (content, slug) => productItems(content).find((item) => item.slug === cleanSlug(slug));

// "₹2,000/day" → "₹2,000/day"; a price without a number reads as "priced on request".
export const priceText = (price) => (parsePrice(price) ? String(price).trim() : "priced on request");

// The {name} … {phone} values used in the item page texts.
export const productVars = (item, phone) => ({
  name: item.name ?? "",
  price: priceText(item.price),
  description: String(item.description ?? "").trim().replace(/[.\s]+$/, ""),
  category: item.category?.name ?? "",
  phone,
});
