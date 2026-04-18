import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thanks for reaching out",
  description: "We received your message and will reply shortly.",
};

export default function ContactThankYouPage() {
  return (
    <section className="bg-sky-gradient py-24 md:py-32">
      <div className="container mx-auto max-w-xl text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy">
          <Sparkles className="h-6 w-6" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-navy md:text-5xl">
          Thanks for reaching out!
        </h1>
        <p className="mt-4 text-navy/75">
          Your message is on its way to us. We&apos;ll reply within 1–2
          business days — usually faster.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold">
            <Link href="/shop">Browse flavors</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
