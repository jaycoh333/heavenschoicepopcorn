import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/sections/ContactForm";
import { retailLocation } from "@/content/locations";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Heaven's Choice Popcorn for events, fundraisers, wholesale, or general questions.",
};

interface ContactPageProps {
  searchParams: { category?: string };
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  const defaultCategory = [
    "general",
    "event",
    "fundraiser",
    "product",
    "wholesale",
  ].includes(searchParams.category ?? "")
    ? (searchParams.category as string)
    : "general";

  return (
    <>
      <section className="bg-sky-gradient py-16 md:py-24">
        <div className="container text-center">
          <Badge variant="gold">Say hello</Badge>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-navy md:text-6xl">
            We love hearing from you.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-navy/75">
            Events, fundraisers, wholesale, product questions — you name it.
            Send us a note and we&apos;ll get back within 1–2 business days.
          </p>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <Card>
            <CardContent className="p-6 md:p-8">
              <h2 className="font-serif text-2xl text-navy">Send a message</h2>
              <p className="mt-1 text-sm text-navy/70">
                We read every note. Expect a reply from a real human.
              </p>
              <div className="mt-6">
                <ContactForm defaultCategory={defaultCategory} />
              </div>
            </CardContent>
          </Card>

          <div className="grid content-start gap-5">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="font-serif text-2xl text-navy">Visit us</h2>
                <ul className="mt-4 space-y-3 text-sm text-navy/80">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 text-gold" />
                    <span>
                      {retailLocation.address}
                      <br />
                      {retailLocation.city}, {retailLocation.state}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 text-gold" />
                    <span>Tuesday – Thursday · 11am – 5pm</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="font-serif text-2xl text-navy">
                  Quick answers
                </h2>
                <p className="mt-1 text-sm text-navy/70">
                  Check the FAQ for common questions about our store, events,
                  wholesale, and shipping.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  <Link
                    href="/faq#faq-store-hours"
                    className="rounded-full border border-navy/15 bg-white px-3 py-1.5 text-navy hover:bg-sky-100"
                  >
                    Store hours
                  </Link>
                  <Link
                    href="/faq#faq-wholesale"
                    className="rounded-full border border-navy/15 bg-white px-3 py-1.5 text-navy hover:bg-sky-100"
                  >
                    Wholesale
                  </Link>
                  <Link
                    href="/faq#faq-fundraisers"
                    className="rounded-full border border-navy/15 bg-white px-3 py-1.5 text-navy hover:bg-sky-100"
                  >
                    Fundraisers
                  </Link>
                  <Link
                    href="/faq#faq-shipping"
                    className="rounded-full border border-navy/15 bg-white px-3 py-1.5 text-navy hover:bg-sky-100"
                  >
                    Shipping
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
