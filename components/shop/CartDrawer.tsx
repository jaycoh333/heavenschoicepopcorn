"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  useCartStore,
  selectSubtotal,
  selectItemCount,
} from "@/lib/commerce/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const lines = useCartStore((s) => s.lines);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const subtotal = selectSubtotal(lines);
  const itemCount = selectItemCount(lines);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="flex w-full flex-col p-0 sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>
            {itemCount === 0
              ? "Your cart is empty."
              : `${itemCount} item${itemCount === 1 ? "" : "s"} ready to go.`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-xl text-navy">
                Nothing here yet.
              </p>
              <p className="mt-2 max-w-xs text-sm text-navy/60">
                Add a bag or two of our handcrafted kettle corn to get started.
              </p>
              <Button asChild className="mt-6" onClick={closeCart}>
                <Link href="/shop">Shop flavors</Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={line.productId}
                  className="flex gap-3 rounded-2xl border border-navy/10 bg-white p-3"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sky-100">
                    <Image
                      src={line.image}
                      alt={line.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/shop/${line.slug}`}
                          onClick={closeCart}
                          className="truncate font-serif text-base text-navy hover:underline"
                        >
                          {line.name}
                        </Link>
                        <p className="text-sm text-navy/60">
                          {formatPrice(line.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.productId)}
                        aria-label={`Remove ${line.name}`}
                        className="text-navy/50 hover:text-navy"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-navy/15">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(line.productId, line.quantity - 1)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center text-navy hover:bg-sky-100 rounded-l-full"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(line.productId, line.quantity + 1)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center text-navy hover:bg-sky-100 rounded-r-full"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-navy">
                        {formatPrice(line.price * line.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <SheetFooter className="flex-col gap-3 sm:flex-col sm:items-stretch">
            <Separator />
            <div className="flex items-center justify-between text-sm text-navy">
              <span>Subtotal</span>
              <span className="font-serif text-lg">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-xs text-navy/60">
              Shipping, taxes, and promo codes calculated at checkout.
            </p>
            <Button asChild onClick={closeCart}>
              <Link href="/checkout">Checkout</Link>
            </Button>
            <Button asChild variant="outline" onClick={closeCart}>
              <Link href="/cart">View cart</Link>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
