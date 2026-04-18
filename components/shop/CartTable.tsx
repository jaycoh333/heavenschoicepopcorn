"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useCartStore,
  selectSubtotal,
} from "@/lib/commerce/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartTable() {
  const lines = useCartStore((s) => s.lines);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = selectSubtotal(lines);

  if (lines.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-navy/20 bg-white/60 p-10 text-center">
        <p className="font-serif text-2xl text-navy">Your cart is empty.</p>
        <p className="mt-2 text-navy/70">
          Head to the shop and pick out a few flavors.
        </p>
        <Button asChild className="mt-6" variant="gold">
          <Link href="/shop">Shop flavors</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="flex flex-col gap-4">
        {lines.map((line) => (
          <li
            key={line.productId}
            className="flex gap-4 rounded-3xl border border-navy/10 bg-white p-4"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-sky-100">
              <Image
                src={line.image}
                alt={line.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/shop/${line.slug}`}
                    className="block truncate font-serif text-lg text-navy hover:underline"
                  >
                    {line.name}
                  </Link>
                  <p className="text-sm text-navy/60">
                    {formatPrice(line.price)} each
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(line.productId)}
                  className="inline-flex items-center gap-1 text-sm text-navy/60 hover:text-navy"
                >
                  <Trash2 className="h-4 w-4" /> Remove
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center rounded-full border border-navy/15">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      updateQuantity(line.productId, line.quantity - 1)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center text-navy hover:bg-sky-100 rounded-l-full"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center text-sm">
                    {line.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      updateQuantity(line.productId, line.quantity + 1)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center text-navy hover:bg-sky-100 rounded-r-full"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <p className="font-serif text-lg text-navy">
                  {formatPrice(line.price * line.quantity)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="sticky top-24 flex h-fit flex-col gap-4 rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
        <h2 className="font-serif text-2xl text-navy">Order summary</h2>
        <dl className="space-y-2 text-sm text-navy/80">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd className="text-navy/50">Calculated at checkout</dd>
          </div>
          <div className="flex justify-between">
            <dt>Taxes</dt>
            <dd className="text-navy/50">Calculated at checkout</dd>
          </div>
        </dl>
        <div className="rounded-2xl bg-sky-50 p-3 text-xs text-navy/70">
          Have a promo code? You&apos;ll be able to apply it on the next step.
        </div>
        <Button asChild size="lg" variant="gold">
          <Link href="/checkout">Continue to checkout</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/shop">Keep shopping</Link>
        </Button>
      </aside>
    </div>
  );
}
