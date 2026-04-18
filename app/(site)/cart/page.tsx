import type { Metadata } from "next";
import { CartTable } from "@/components/shop/CartTable";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review the flavors in your cart before checking out.",
};

export default function CartPage() {
  return (
    <section className="container py-12 md:py-16">
      <Badge variant="gold">Your cart</Badge>
      <h1 className="mt-3 font-serif text-4xl text-navy md:text-5xl">
        Ready when you are.
      </h1>
      <p className="mt-2 text-navy/70">
        Review your flavors, adjust quantities, and head to checkout.
      </p>
      <div className="mt-10">
        <CartTable />
      </div>
    </section>
  );
}
