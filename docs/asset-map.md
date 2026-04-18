# Asset Map

Tracks every image path the site references, where it lives, and whether
it's a placeholder, interim brand reference, or final. When replacing
assets, match the filename or update the reference in the code column.

> Everything under `public/legacy/` is currently a placeholder that should
> be replaced with the corresponding image from the existing
> `heavenschoicepopcorn.com` site.
>
> Everything under `public/brand/` is currently sourced from the
> `heavens_popcorn_brand_bundle` concept pack. These images set the
> visual direction (navy + gold halo, sky-blue palette, curved wordmark)
> but the wordmark reads "Heaven's Popcorn" rather than the full
> "Heaven's Choice Popcorn" site name. They are wired in as **interim**
> brand imagery — swap for finals when available.
>
> Everything under `public/products/` is reserved for final product
> photography.

## Product images

| Filename                                  | Intended location    | Current source               | Status      | Used in                    | Notes                                     |
| ----------------------------------------- | -------------------- | ---------------------------- | ----------- | -------------------------- | ----------------------------------------- |
| `caramel-corn.jpg`                        | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | Move to `public/products/` when finalized |
| `small-kettle-corn.jpg`                   | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | —                                         |
| `large-kettle-corn.jpg`                   | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | —                                         |
| `cinnamon-kettle-corn.jpg`                | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | —                                         |
| `sweet-and-spicy-kettle-corn.jpg`         | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | —                                         |
| `movie-style-popcorn.jpg`                 | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | —                                         |
| `white-cheddar-popcorn.jpg`               | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | —                                         |
| `jalapeno-cheddar-popcorn.jpg`            | `public/legacy/`     | current site product image   | placeholder | ProductCard, PDP           | —                                         |

> Note: product images are intentionally left on the placeholder SVG.
> The `packaging-mockup.png` in the brand pack labels a fictional
> "Angel Dust" flavor, which is not in our catalog — using it as a
> per-product image would mislabel the lineup.

## Storefront & lifestyle

| Filename             | Intended location | Current source           | Status      | Used in             | Notes                            |
| -------------------- | ----------------- | ------------------------ | ----------- | ------------------- | -------------------------------- |
| `store-hero.jpg`     | `public/legacy/`  | current site storefront  | **replaced** by `/brand/tent-banner.png` (interim) | `/retail-store` hero | Swap back to a real storefront photo when available |
| `store-1.jpg`        | `public/legacy/`  | current site gallery     | **replaced** by `/brand/tent-banner.png` (interim) | `/retail-store` gallery #1 | — |
| `store-2.jpg`        | `public/legacy/`  | current site gallery     | **replaced** by `/brand/packaging-mockup.png` (interim) | `/retail-store` gallery #2 | — |
| `store-3.jpg`        | `public/legacy/`  | current site gallery     | **replaced** by `/brand/angel-dust-poster.png` (interim) | `/retail-store` gallery #3 | — |
| `store-4.jpg`        | `public/legacy/`  | current site gallery     | placeholder | `/retail-store` gallery #4 | Still using placeholder SVG     |
| `about-hero.jpg`     | `public/legacy/`  | current site about photo | **replaced** by `/brand/packaging-mockup.png` (interim) | `/about` hero | Portrait of team / shop |

## Brand assets (from `heavens_popcorn_brand_bundle`)

| Filename                  | Location         | Status           | Used in                          | Notes                                                                 |
| ------------------------- | ---------------- | ---------------- | -------------------------------- | --------------------------------------------------------------------- |
| `logo.png`                | `public/brand/`  | interim          | `Logo` component, `variant="image"` → Hero section (home)            | Curved navy wordmark + gold halo on cream. Wordmark reads "Heaven's Popcorn" — used as hero visual; nav/footer still use the text `Logo` so the full "Heaven's Choice Popcorn" name stays clear in chrome |
| `tent-banner.png`         | `public/brand/`  | interim          | `/retail-store` hero + gallery   | Sky-blue tent banner with curved logo + "Lighten Up and Let It Pop"   |
| `packaging-mockup.png`    | `public/brand/`  | interim          | `/about` hero, `/retail-store` gallery | Two blue bags alongside bowls. Bag label reads "Angel Dust" (not a real flavor) — used only as brand/lifestyle imagery, never tied to a specific product |
| `angel-dust-poster.png`   | `public/brand/`  | interim          | `/retail-store` gallery           | Cream-background poster with bowl. Used as brand/lifestyle imagery    |
| `landing-mockup.png`      | `public/brand/`  | reference only   | _not rendered_                   | Concept of a full landing page. Kept on disk as design reference; the real homepage is built from live components |

| Filename                | Intended location | Status      | Notes                                                       |
| ----------------------- | ----------------- | ----------- | ----------------------------------------------------------- |
| `logo-curved.svg`       | `public/brand/`   | final TBD   | Replace `logo.png` with vector when ready                   |
| `halo.svg`              | `public/brand/`   | final TBD   | Optional: replace the CSS halo in `HaloAccent.tsx`          |
| `og-image.png`          | `public/brand/`   | final TBD   | Referenced by LocalBusiness schema in `app/layout.tsx`      |
| `favicon.ico`           | `public/`         | final TBD   | Referenced by `metadata.icons` in `app/layout.tsx`          |

## Replacement workflow

1. Drop the image into its intended folder with the matching filename.
2. If moving product photos from `public/legacy/` to `public/products/`,
   update the `image` field in `content/products.ts` to
   `/products/<slug>.jpg`.
3. When final brand photography arrives, swap the `/brand/*.png`
   references in `Hero`, `/retail-store`, `/about`, and `Logo` back to
   the matching `/legacy/*.jpg` paths (or keep `/brand/` and replace the
   interim file in place).
4. If the new photo aspect ratio differs, verify the `aspect-*` classes
   in `ProductCard`, `ProductDetail`, and the Retail Store hero still
   look correct.
5. Run `npm run dev`, click through `/`, `/shop`, each PDP,
   `/retail-store`, and `/about` to confirm nothing is cropped or
   stretched.
