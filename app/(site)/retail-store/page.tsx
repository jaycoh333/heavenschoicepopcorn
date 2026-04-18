import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Gift, Sparkles, Store } from "lucide-react";
import { LocationCard } from "@/components/sections/LocationCard";
import { retailLocation } from "@/content/locations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Retail Store — Loveland, CO",
  description:
    "Visit the Heaven's Choice Popcorn retail store in Loveland, Colorado. Open Tuesday, Wednesday, and Thursday from 11am to 5pm.",
};

const galleryImages = [
  { src: "/legacy/store-1.jpg", alt: "Inside the Heaven's Choice Popcorn shop in Loveland" },
  { src: "/legacy/store-2.jpg", alt: "Shelves stocked with kettle corn flavors" },
  { src: "/legacy/store-3.jpg", alt: "Freshly popped kettle corn at the retail store" },
  { src: "/legacy/store-4.jpg", alt: "Seasonal gifts and flavor lineup on display" },
];

export default function RetailStorePage() {
  return (
    <>
      <section className="relative bg-sky-gradient pb-12 pt-12 md:pb-20 md:pt-20">
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <div>
            <Badge variant="gold">Loveland, CO</Badge>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-navy md:text-6xl">
              Come hang out at the popcorn shop.
            </h1>
            <p className="mt-4 text-navy/75">
              Come on by our store and check out all of our heavenly flavors,
              seasonal specials and gifts! Our cozy Loveland shop is where we
              pop fresh batches and trade kind words with neighbors — stop
              in Tuesday, Wednesday, or Thursday.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg">
                <Link
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                    `${retailLocation.address}, ${retailLocation.city}, ${retailLocation.state}`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Store className="h-4 w-4" /> Get directions
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-sky-100 shadow-card">
            <Image
              src="/legacy/store-1.jpg"
              alt="Heaven's Choice Popcorn storefront in Loveland, CO"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
          <LocationCard location={retailLocation} />
          <Card>
            <CardContent className="flex h-full flex-col gap-4 p-6 md:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-navy">
                <Gift className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-2xl text-navy">
                Gifts & seasonal items
              </h2>
              <p className="text-sm leading-relaxed text-navy/70">
                We stock ready-to-gift bundles, seasonal flavors, and little
                thank-yous that brighten any occasion. Corporate gifting and
                wedding favors available by request.
              </p>
              <ul className="mt-2 space-y-2 text-sm text-navy/80">
                <li className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-4 w-4 text-gold" /> Gift
                  bundles & baskets
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-4 w-4 text-gold" /> Seasonal
                  and limited-run flavors
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-4 w-4 text-gold" /> Wedding &
                  corporate favors
                </li>
              </ul>
              <div className="mt-auto">
                <Button asChild variant="outline">
                  <Link href="/contact?category=event">
                    Ask about gifts
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-sky-50 py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
              Inside the shop
            </p>
            <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
              A few peeks behind the counter.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((img) => (
              <div
                key={img.src}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sky-100 shadow-card"
              >
                {/* TODO: replace with photos from the current site's gallery */}
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Not near Loveland?"
        title="Pick up our flavors at partner shops — or stock yours."
        description="We partner with local coffee shops, gift shops, and retailers across the Front Range."
        tone="cloud"
        actions={[
          { label: "Explore wholesale", href: "/wholesale", variant: "gold" },
          { label: "Contact us", href: "/contact", variant: "outline" },
        ]}
      />
    </>
  );
}
