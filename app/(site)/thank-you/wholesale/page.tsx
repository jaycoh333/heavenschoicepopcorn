import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Wholesale inquiry received",
  description: "Thanks for your wholesale inquiry — we'll be in touch soon.",
};

export default function WholesaleThankYouPage() {
  return (
    <section className="bg-sky-gradient py-24 md:py-32">
      <div className="container mx-auto max-w-xl text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy">
          <Sparkles className="h-6 w-6" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-navy md:text-5xl">
          Inquiry received — thank you!
        </h1>
        <p className="mt-4 text-navy/75">
          We&apos;re excited to chat. Expect a note from our team within 1–2
          business days with samples and price sheet information.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold">
            <Link href="/shop">See our flavors</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
