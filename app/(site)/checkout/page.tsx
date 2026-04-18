import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Checkout placeholder — payment integration coming soon.",
};

export default function CheckoutPage() {
  return (
    <section className="container py-16 md:py-24">
      <div className="mx-auto max-w-xl text-center">
        <Badge variant="gold">Almost there</Badge>
        <h1 className="mt-3 font-serif text-4xl text-navy md:text-5xl">
          Checkout is coming soon.
        </h1>
        <p className="mt-4 text-navy/70">
          We&apos;re adding secure payments, shipping, and in-store pickup to
          the site. In the meantime, you can still place an order — just reach
          out and we&apos;ll take it from there.
        </p>

        <Card className="mt-8 text-left">
          <CardContent className="space-y-4 p-6">
            <div className="text-sm text-navy/80">
              <p className="font-medium text-navy">In-store pickup</p>
              <p>
                Stop by our Loveland shop during open hours — Tuesday,
                Wednesday, and Thursday from 11am to 5pm.
              </p>
            </div>
            <div className="text-sm text-navy/80">
              <p className="font-medium text-navy">Shipping & pickup orders</p>
              <p>
                Reach out through the contact page and we&apos;ll get your
                order moving.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg">
            <Link href="/contact">Place an order by email</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/cart">Back to cart</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
