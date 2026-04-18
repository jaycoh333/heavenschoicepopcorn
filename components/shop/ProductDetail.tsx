"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Package, Leaf, BadgeCheck } from "lucide-react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/lib/commerce/cart-store";
import { formatPrice } from "@/lib/utils";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="container py-10 md:py-16">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-navy/60"
      >
        <Link href="/shop" className="hover:text-navy">
          Shop
        </Link>
        <span>/</span>
        <span className="text-navy">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-sky-100 shadow-card">
            {/* TODO: replace /legacy image with finalized brand photography */}
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {product.gallery && product.gallery.length > 0 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-square overflow-hidden rounded-2xl border border-navy/10 bg-sky-50"
                >
                  <Image
                    src={src}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <Badge variant="outline">{product.category}</Badge>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 font-serif text-2xl text-navy">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 text-base leading-relaxed text-navy/80">
            {product.description}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-navy/15 bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-11 w-11 items-center justify-center text-navy hover:bg-sky-100 rounded-l-full"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-base font-medium">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="inline-flex h-11 w-11 items-center justify-center text-navy hover:bg-sky-100 rounded-r-full"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button
              size="lg"
              variant="gold"
              onClick={() =>
                addItem({
                  product: {
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                  },
                  quantity,
                })
              }
            >
              Add to cart · {formatPrice(product.price * quantity)}
            </Button>
          </div>

          <dl className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy/10 bg-white p-5">
              <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-navy/60">
                <Leaf className="h-4 w-4 text-gold" /> Ingredients
              </dt>
              <dd className="mt-2 text-sm text-navy/80">
                {product.ingredients?.length
                  ? product.ingredients.join(", ")
                  : "Simple, real ingredients. Full label on the bag."}
              </dd>
            </div>
            <div className="rounded-2xl border border-navy/10 bg-white p-5">
              <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-navy/60">
                <BadgeCheck className="h-4 w-4 text-gold" /> Allergens
              </dt>
              <dd className="mt-2 text-sm text-navy/80">
                {product.allergens?.length
                  ? `Contains ${product.allergens.join(", ")}.`
                  : "Free from the big allergens. Produced in a kitchen where dairy and tree nuts may be present."}
              </dd>
            </div>
            {product.wholesaleAvailable && (
              <div className="rounded-2xl border border-gold/30 bg-gold-50 p-5 sm:col-span-2">
                <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-700">
                  <Package className="h-4 w-4" /> Available Wholesale
                </dt>
                <dd className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm text-navy/80">
                  <span>
                    Stocking {product.name} in your shop? We&apos;d love to
                    chat.
                  </span>
                  <Button asChild size="sm" variant="default">
                    <Link href="/wholesale">Learn more</Link>
                  </Button>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
