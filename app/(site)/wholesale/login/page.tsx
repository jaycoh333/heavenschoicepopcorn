import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Wholesale Sign In",
  description: "Sign in to the Heaven's Choice Popcorn wholesale portal.",
};

export default function WholesaleLoginPage() {
  return (
    <section className="bg-sky-gradient py-20 md:py-28">
      <div className="container flex flex-col items-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
              Wholesale
            </p>
            <h1 className="mt-2 font-serif text-3xl text-navy">
              Sign in
            </h1>
            <p className="mt-2 text-sm text-navy/70">
              Access invoices, price sheets, and reorders.
            </p>

            <form className="mt-6 grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="wholesale-email">Email</Label>
                <Input
                  id="wholesale-email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="wholesale-password">Password</Label>
                <Input
                  id="wholesale-password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </div>
              <Button type="submit" variant="gold" size="lg">
                Sign in
              </Button>
            </form>

            <div className="mt-4 flex items-center justify-between text-sm">
              <Link
                href="/wholesale"
                className="text-navy/70 underline-offset-4 hover:underline"
              >
                Start a new inquiry
              </Link>
              <Link
                href="/contact"
                className="text-navy/70 underline-offset-4 hover:underline"
              >
                Need help?
              </Link>
            </div>

            <p className="mt-6 rounded-2xl bg-sky-50 p-3 text-xs text-navy/70">
              The wholesale portal is coming soon. This page is a placeholder
              — authentication will be wired up in a future release.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
