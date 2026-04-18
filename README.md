# Heaven's Choice Popcorn — Website

A production-minded, mobile-first redesign of the Heaven's Choice Popcorn
website. Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind
CSS**, **shadcn/ui** primitives, **lucide-react**, and **Framer Motion**.

> **Slogan:** *Lighten Up and Let It Pop.*
> **Retail store:** 2359 West 8th Street, Loveland, CO · Tue–Thu 11am–5pm

---

## Local setup

Requires Node 18.17+ (Node 20 recommended) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script              | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Run the dev server with hot reload                 |
| `npm run build`     | Production build                                   |
| `npm run start`     | Start the production server after `build`          |
| `npm run lint`      | ESLint (`next/core-web-vitals`)                    |
| `npm run typecheck` | TypeScript check without emitting files            |

---

## Folder overview

```
app/                    Next.js App Router
  (site)/               Main marketing/shop routes (share Header/Footer)
    page.tsx              Home
    about/                About
    shop/                 Shop listing + product detail (/shop/[slug])
    wholesale/            Wholesale landing + /login + /portal placeholder
    retail-store/         Loveland storefront page
    events/               Events, weddings, fundraisers
    contact/              Contact form
    faq/                  FAQ + FAQ schema
    cart/ & checkout/     Local cart + checkout placeholder
    thank-you/            Contact & wholesale post-submit pages
  layout.tsx              Root layout + brand fonts + LocalBusiness schema
  globals.css             Tailwind + CSS variables
  sitemap.ts              Generated sitemap
  robots.ts               robots.txt
components/
  layout/                 Header, Footer, MobileNav, Logo, HaloAccent,
                          CloudDivider
  sections/               Hero, FeatureGrid, TestimonialCarousel,
                          CTASection, DailyKernel, EventsCTA,
                          LocationCard, EventCard, FAQAccordion,
                          ContactForm
  shop/                   ProductCard, ProductGrid, ProductFilters,
                          ShopClient, ProductDetail, CartTable,
                          CartDrawer
  wholesale/              WholesaleForm
  ui/                     shadcn/ui primitives (button, card, input,
                          label, textarea, select, sheet, accordion,
                          badge, separator)
content/
  site-settings.ts        Brand copy, nav, footer links
  products.ts             Product catalog (names + prices preserved)
  testimonials.ts         Seed testimonials
  faq.ts                  FAQ entries (also power the FAQ schema)
  events.ts               Upcoming events seed data
  locations.ts            Retail location + hours
lib/
  utils.ts                `cn` + `formatPrice` + `slugify`
  types/                  Shared domain types
  commerce/               Cart store (Zustand w/ localStorage persistence)
public/
  brand/                  New brand assets (halo, logo, OG image, etc.)
  products/               Finalized product photography (drop-in ready)
  legacy/                 Current site imagery (placeholders for now)
docs/
  asset-map.md            Mapping of every image in the repo
```

---

## Where to edit content

| Need to update…                  | File                                            |
| -------------------------------- | ----------------------------------------------- |
| Product name, price, copy, image | `content/products.ts`                           |
| Testimonials                     | `content/testimonials.ts`                       |
| FAQ entries (also seeds schema)  | `content/faq.ts`                                |
| Upcoming events                  | `content/events.ts`                             |
| Retail hours / address           | `content/locations.ts`                          |
| Nav, footer, slogan, description | `content/site-settings.ts`                      |
| Brand colors + fonts             | `tailwind.config.ts` + `app/layout.tsx`         |
| SEO (per-route)                  | Each `page.tsx` exports a `metadata` object     |

**Product names and prices** match the current live site — do not rename.

---

## Where to replace brand & product assets

All image paths live in one of three public folders so they can be swapped
without touching code:

- **`public/legacy/`** — current Heaven's Choice Popcorn site imagery.
  Currently referenced from product cards, product detail pages, the About
  page, and the Retail Store gallery. Drop in the matching filenames from
  the existing site to replace the placeholders.
- **`public/brand/`** — finalized brand assets (logo SVGs, halo artwork,
  open-graph images, favicon variants). The OG image path referenced from
  `app/layout.tsx` expects `brand/og-image.png`.
- **`public/products/`** — space for cleaned-up, finalized product
  photography. When ready, point each product's `image` in
  `content/products.ts` to `/products/<slug>.jpg`.

See [`docs/asset-map.md`](./docs/asset-map.md) for the complete list of
every asset referenced by the site and its current status.

---

## Cart & commerce

The cart is a local Zustand store (`lib/commerce/cart-store.ts`) that
persists to `localStorage`. All cart interactions go through the hook so
the implementation can be swapped for Shopify, Stripe, or a custom API
without changing call sites.

Planned integration path:

1. Replace `useCartStore` with a wrapper around the provider's API (e.g.
   Shopify Hydrogen, Stripe Checkout Sessions, or a BYOB custom backend).
2. Replace `app/(site)/checkout/page.tsx` with a real checkout flow (or
   redirect to a hosted checkout session).
3. Swap the `ContactForm` and `WholesaleForm` placeholder submits for real
   transactional email (e.g. Resend) or a CRM endpoint.

---

## Accessibility & SEO

- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`) plus a
  skip-to-content link.
- Keyboard-accessible dialogs (Sheet, Accordion, Select via Radix).
- Visible focus states with a branded sky-blue ring.
- Per-route `metadata` in `app/**/page.tsx` for title + description +
  OpenGraph.
- `LocalBusiness` JSON-LD in `app/layout.tsx`.
- `Product` JSON-LD per product in `/shop/[slug]`.
- `FAQPage` JSON-LD in `/faq`.
- Sitemap + robots generated at `/sitemap.xml` and `/robots.txt`.

---

## Design system quick reference

- **Palette:** `sky` (light blue), `cloud` (white-ish), `navy` (deep
  brand), `gold` (accent). All defined in `tailwind.config.ts`.
- **Type:** `font-serif` = Fraunces (display), `font-sans` = Inter (UI).
- **Shadows:** `shadow-card`, `shadow-soft`, `shadow-halo`.
- **Gradients:** `bg-sky-gradient`, `bg-sky-deep`.
- **Motifs:** `HaloAccent` (gold disc), `CloudDivider` (section break).
