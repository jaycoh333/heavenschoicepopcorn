import type { Metadata } from "next";
import { products, productCategories } from "@/content/products";
import { ShopClient } from "@/components/shop/ShopClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Shop Flavors",
  description:
    "Shop our handcrafted kettle corn and popcorn — kettle corn classics, sweet, cheddar, and spicy favorites, made fresh in Loveland, Colorado.",
};

interface ShopPageProps {
  searchParams: { category?: string };
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  const initialCategory =
    productCategories.find(
      (c) => c.toLowerCase() === (searchParams.category ?? "").toLowerCase(),
    ) ?? "All";

  return (
    <>
      <section className="bg-sky-gradient pb-10 pt-10 md:pb-16 md:pt-16">
        <div className="container text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
            Shop
          </p>
          <h1 className="mt-3 font-serif text-4xl text-navy md:text-6xl">
            Heavenly Flavors
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-navy/75">
            Sweet, savory, and a little of both. Every bag is hand-stirred,
            small-batch, and made to bring a little lightness to your day.
          </p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <ShopClient products={products} initialCategory={initialCategory} />
      </section>

      <CTASection
        eyebrow="Stocking shelves?"
        title="Heaven's Choice Popcorn is wholesale-ready."
        description="Coffee shops, gift shops, retailers, event venues — let's talk about bringing our flavors to yours."
        actions={[
          { label: "Wholesale inquiry", href: "/wholesale", variant: "gold" },
        ]}
      />
    </>
  );
}
