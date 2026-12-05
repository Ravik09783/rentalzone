# Rental Zone — design system and build rules

This is the reference for anyone (person or agent) building a page of this site.
Read it fully before writing a component. The goal: every page looks like it
was made by one designer on one day, and the admin can still edit all of it.

## 1. Brand and tone

- **Business:** Bhardwaj Electricals, trading as *Rental Zone* — event equipment
  rentals (sound, projectors, TVs, lighting, laptops, DJ gear) in Zirakpur,
  serving the Chandigarh Tricity. Customers: wedding planners, companies,
  colleges, DJs, families. Phone-first customers: calls and WhatsApp matter
  more than forms.
- **Voice:** confident, warm, concrete. Short sentences. Indian English, ₹ prices.
  No startup clichés ("unleash", "seamless", "elevate your experience").
- **Look:** premium and technical. Deep navy (`ink`) with crimson (`brand`)
  accents from the logo; generous white sections; big display headings in
  Sora; Inter for body. Soft shadows, 16–24px radii, pill buttons. Motion is
  subtle (fade-up on scroll, hover lifts). No purple/blue gradients from the
  old site, no emoji as icons, no Bootstrap.

## 2. Tokens (src/app/globals.css)

Tailwind v4 theme; use these utilities, never hard-coded hex (except brand
colours of third parties such as WhatsApp green `#25D366`).

| Token | Classes | Use |
| --- | --- | --- |
| `ink-50 … ink-950` | `bg-ink-950 text-ink-300 border-ink-100` | Neutrals. `ink-950` dark sections, `ink-800` body text, `ink-500` secondary text, `ink-100` borders, `ink-50` muted backgrounds |
| `brand-50 … brand-950` | `bg-brand-600 text-brand-600` | Crimson accent. `brand-600` is the primary; `brand-50/100` tints; `brand-300/400` on dark |
| `font-display` | headings (already applied to h1–h6) | Sora |
| `font-sans` | body (default) | Inter |
| `shadow-card`, `shadow-card-hover`, `shadow-glow`, `shadow-glow-white` | cards, hover, primary buttons | |
| `animate-float`, `animate-marquee`, `animate-pulse-ring` | decorative | |
| `container-x` | page gutter (max-w-7xl + padding) | every section's inner wrapper |
| `bg-grid-dark`, `bg-grid-light` | faint grid pattern for heroes | combine with a `[mask-image:radial-gradient(...)]` |
| `text-gradient-brand` | the highlighted word in a heading | |
| `no-scrollbar` | horizontal chip rows | |

Type scale: hero h1 `text-4xl sm:text-5xl lg:text-6xl xl:text-7xl`; section h2
`text-3xl sm:text-4xl`; card h3 `text-lg`/`text-xl`; body `text-base`/`text-lg`
`leading-relaxed`; eyebrow `text-xs font-semibold uppercase tracking-[0.18em]`.

Spacing rhythm: sections `py-16 sm:py-20 lg:py-24` (that is `<Section>`),
grids `gap-6` / `gap-8`, card padding `p-6` / `p-8`.

## 3. UI kit (src/components/ui, import from "@/components/ui")

All server-safe except `Reveal`. Props beyond those listed are passed through.

```jsx
<Button href="/contact" variant="primary" size="lg" iconRight={<ArrowRight />}>Get a quote</Button>
// variant: primary | dark | light | outline | outline-light | ghost | ghost-light | soft | whatsapp | danger | unstyled
// size: xs | sm | md | lg | xl   shape: pill (default) | rounded | square
// icon / iconRight: lucide element   iconOnly   block   loading   type (for <button>)
// href: page "/x", section "#id", "tel:…", "mailto:…", "https://…" (new tab). Without href it is a <button>.
// NOTE: don't put `hidden sm:flex` on a Button (it already sets display); wrap it in a <span className="hidden sm:block">.

<Section tone="white|muted|dark|brand" size="sm|md|lg|none" id="equipment">…</Section>   // adds container-x; `bleed` to opt out
<SectionHeading eyebrow="Why us" title="Gear that **never** lets you down" subtitle="…" align="center|left" tone="light|dark" size="md|lg" as="h1" />
<Card hover tone="light|dark|muted" padding="none|sm|md|lg">…</Card>
<Badge tone="neutral|brand|success|warning|danger|info|dark|light" size="sm|md" dot>Popular</Badge>
<IconBox tone="brand|brand-solid|ink|ink-solid|light|white" size="sm|md|lg|xl"><Icon name={item.icon} /></IconBox>
<Reveal delay={i * 0.06} y={20} as="li">…</Reveal>                 // client; fade-up when scrolled into view
<Field label="Phone" required help="…" error={err}><Input name="phone" /></Field>
<Input /> <Textarea rows={4} /> <Select>…</Select> <Checkbox label="…" /> <Label />
<Spinner size="sm|md|lg" /> <Skeleton className="h-4 w-40" /> <EmptyState icon={<Inbox />} title description action /> <Stat value="500+" label="Events" tone="light|dark" /> <Divider />
SmartLink, isExternal, isAdminPath, toTel(number), toWhatsApp(number, text)
```

Other shared pieces:

- `RichText` (`@/components/site/RichText`): renders admin text; `**bold**` →
  span with `boldClassName`; `lines` turns newlines into `<br>`. Use it for any
  field whose help says it supports bold or lines.
- `Icon` (`@/content/icons`): `<Icon name="headphones" className="…" />` for an
  **admin-chosen** icon (field type `icon`). Fixed decorative icons: import
  from `lucide-react` directly. Brand icons (WhatsApp, Facebook…): `react-icons/fa6`.
- `cn` (`@/lib/cn`): class joiner.
- Quote list (products redesign): `useQuote()` from
  `@/components/site/quote/QuoteProvider` — `{ items, count, add(item), remove(id), update(id, patch), clear(), isOpen, open(), close() }`.
- Enquiries: server action `submitEnquiry(input)` from `@/app/(site)/actions`
  (fields: name, phone, email?, event_date?, event_type?, venue?, message?,
  items?, source: "contact" | "quote", website: honeypot — must stay empty).
  Returns `{ ok, id }` or `{ ok:false, error }`. On failure offer WhatsApp:
  `toWhatsApp(site.contact.whatsapp, buildWhatsAppMessage(input))` from `@/lib/enquiries`.

## 4. Page anatomy (public site)

1. **Hero** — dark (`Section tone="dark"` or a custom dark wrapper with
   `bg-grid-dark`), eyebrow, h1 with one highlighted phrase via `**…**`
   (SectionHeading renders it brand-coloured) or `text-gradient-brand`, one
   primary + one secondary button, and one trust line (stats, badges, or
   "Trusted by 500+ events"). Mobile: stack, buttons full width.
2. **Alternating sections** — white / muted / white; one dark or brand section
   for emphasis near the end; close with a **CTA band** (call + WhatsApp + quote).
3. **Cards** — `Card hover` with `IconBox` and a clear hierarchy; lists get
   `Reveal` with a small stagger.
4. **Every CTA** uses `Button` with an admin-editable `{label, href}`.
5. **Images** — plain `<img>` is fine (the lint rule is off); always `alt`,
   `loading="lazy"` below the fold, `object-cover` inside a fixed `aspect-[4/3]`
   (or similar) box, `rounded-2xl`. Provide a graceful fallback when an image
   URL is empty.
6. **Responsiveness** — design mobile-first; check 390px and 1366px. Nothing may
   overflow horizontally. Touch targets ≥ 40px.
7. **Accessibility** — real buttons/links, labels on inputs, `aria-label` on
   icon-only controls, visible focus (inherited), contrast ≥ 4.5:1 for text.
8. **Performance** — public pages are static server components; only the
   interactive leaves are `"use client"`. No data fetching in client components
   on the public site. Keep framer-motion to `Reveal` and small interactions.

The site shell is fixed and shared: `Header`, `Footer`, `FloatingContact` (mobile
bottom bar + desktop speed dial), `AdminEditButton`, `JsonLd` — don't restyle
them from a page. The layout adds `pb-16 md:pb-0` for the mobile bar.

## 5. Editable content (the CMS contract)

- Each page's content lives in `src/content/pages/<slug>.js` as `defaults`
  (what the site shows until the admin saves) and `schema` (what the editor
  shows). Helpers in `src/content/helpers.js`: `text, textarea, image, link, icon,
  select, boolean, number, group, list, textList, color, gradient, seoSection,
  button(label, href), PRIMARY_TEL, BOLD_HELP, LINES_HELP`.
- Saved content is deep-merged over defaults (`src/content/merge.js`): objects
  merge, **arrays replace**, missing keys fall back to defaults. So: add keys
  freely; never rename or repurpose a key; keep each list item's shape stable.
- **Everything a visitor can read must be editable**: headings, paragraphs,
  button labels + hrefs, image URLs + alt, prices, badges, FAQ, stats, labels
  like "Popular". Fixed strings are allowed only for pure UI chrome
  ("Previous", "Close", "Loading…").
- Keep all facts from the current defaults (prices, phone numbers, address,
  names, counts). You may rewrite marketing copy to fit the new voice and add
  sections with sensible default copy — mark anything invented as clearly
  generic (no fake customer names beyond the ones already there, no fake
  awards). Prices in `$` on the home page are a known bug: use the lowest real
  ₹ price from the products page for that category, or "Price on request".
- Schema UX: group fields in sections with a short `description`; use `help`
  on anything non-obvious; `collapsed: true` for rarely edited sections; list
  fields need `itemLabel` and `titleKey`.
- The editor renders field types from `src/components/admin/fields.js`. Don't
  invent new types without adding them there (the editor redesign owns that
  file; coordinate via your report instead).
- Icon names (`icon` fields) must exist in `src/content/icon-options.js` +
  `icons.js`. Those files are shared: don't edit them; if you need a new icon,
  use a lucide icon directly for fixed UI and list the request in your report.

Page component contract: `src/app/(site)/<page>/page.js` fetches
`getPageContent(slug)` (and `"site"` when needed) in a server component and
passes plain objects to the view in `src/components/site/…`. `generateMetadata`
uses `getPageMetadata(slug)`. Keep that split.

## 6. Admin (`/admin`)

Light, dense, fast. Same tokens and kit; `shape="rounded"` buttons; `text-sm`
default; tables with sticky headers; toasts via `react-toastify`
(`toast.success/error`). Left sidebar navigation (Dashboard, Pages, Enquiries,
New invoice, Invoices, Quotation) with the content in `<main className="…">`.
Mobile: sidebar collapses to a top bar with a drawer. All data access in the
admin goes through the signed-in Supabase client (`getSupabaseBrowserClient()`
in client components, `getAdminSession()` in server components/actions). Every
server action calls `requireAdmin()` first. Never trust the client for
authorization — RLS is the backstop, not the only guard.

Dev preview: `ADMIN_DEV_PREVIEW=1` on the dev server shows the admin as a fake
admin (reads work, writes fail with an RLS error). The layout should show a
small "Preview mode" badge when `getAdminSession().preview` is true.

## 7. Engineering rules

- Next.js **16.5** App Router, JavaScript, Turbopack. Read
  `node_modules/next/dist/docs/` for anything you're unsure about (`params` and
  `searchParams` are Promises; `proxy.js` instead of middleware; `revalidatePath`).
- Imports: `@/…` alias. Server components by default; `"use client"` only where
  needed and as low in the tree as possible. Never import `server-only`
  modules (`@/lib/auth`, `@/lib/content`, `@/lib/supabase/server`) into client
  components.
- Dependencies available: framer-motion, swiper, recharts, lucide-react,
  react-icons, dayjs, jspdf, react-toastify, @supabase/*. Don't add packages
  without a strong reason; if you do, say so in your report.
- No Bootstrap, no global CSS beyond `globals.css`. Tailwind utilities only;
  extract repeated patterns into components, not CSS.
- `npm run lint` must pass with zero warnings (React Compiler rules are on:
  no `setState` directly inside `useEffect` bodies — derive state or use event
  handlers / `useSyncExternalStore`; no `window.location.assign` for internal
  routes; no `<a href="/page">` for internal pages — use `Link`/`SmartLink`).
- Don't run `next build` or commit; your lead integrates and builds.
- Files you don't own: don't touch. Put requests for shared files (site
  defaults, icons, editor field types, migrations) in your final report.
