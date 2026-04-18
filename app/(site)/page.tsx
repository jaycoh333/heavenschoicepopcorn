import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { CTASection } from "@/components/sections/CTASection";
import { DailyKernel } from "@/components/sections/DailyKernel";
import { EventsCTA } from "@/components/sections/EventsCTA";
import { CloudDivider } from "@/components/layout/CloudDivider";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { products, getFeaturedProducts } from "@/content/products";
import { testimonials } from "@/content/testimonials";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const featured = getFeaturedProducts(4);

  return (
    <>
      <Hero />
      <CloudDivider fillClassName="text-cloud" />

      <section className="container py-16 md:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
              Featured Flavors
            </p>
            <h2 className="mt-3 font-serif text-3xl text-navy md:text-5xl">
              Made in small batches.
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Link href="/shop">View all</Link>
          </Button>
        </div>
        <div className="mt-10">
          <ProductGrid products={featured} priorityFirst={2} />
        </div>
        <div className="mt-8 flex justify-center sm:hidden">
          <Button asChild variant="outline">
            <Link href="/shop">View all flavors</Link>
          </Button>
        </div>
      </section>

      <FeatureGrid />

      <section className="container py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sky-100 shadow-card">
              <Image
                src="/legacy/lifestyle-1.jpg"
                alt="Fresh kettle corn being popped"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-3xl bg-sky-100 shadow-card">
              <Image
                src="/legacy/lifestyle-2.jpg"
                alt="Bags of Heaven's Choice Popcorn"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
              A little bit about us
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-navy md:text-5xl">
              Bringing a little lightness to the world.
            </h2>
            <p className="mt-5 text-navy/75">
              Heaven&apos;s Choice Popcorn is about bringing lightness to the
              world. Like every hard kernel longs to open to its true state of
              fluffy lightness, we encourage the lightness of Heaven&apos;s
              Choice Popcorn to bring joy and laughter, fun, love, peace and
              delight, in every bite.
            </p>
            <div className="mt-6">
              <Button asChild variant="outline">
                <Link href="/about">Read our story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sky-50 py-16 md:py-24">
        <div className="container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
                The Full Lineup
              </p>
              <h2 className="mt-3 font-serif text-3xl text-navy md:text-5xl">
                Pick a flavor. Any flavor.
              </h2>
              <p className="mt-3 max-w-xl text-navy/70">
                Eight flavors to choose from — classics and craveable
                experiments alike.
              </p>
            </div>
            <Button
              asChild
              variant="default"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Link href="/shop">Shop all</Link>
            </Button>
          </div>
          <div className="mt-10">
            <ProductGrid products={products} />
          </div>
        </div>
      </section>

      <EventsCTA />

      <TestimonialCarousel testimonials={testimonials} />

      <DailyKernel />

      <CTASection
        eyebrow="Visit us in Loveland"
        title="Stop by the shop — we'd love to meet you."
        description="2359 West 8th Street, Loveland, CO · Open Tuesday, Wednesday, and Thursday from 11am to 5pm."
        tone="navy"
        actions={[
          { label: "Retail store", href: "/retail-store", variant: "gold" },
          { label: "Contact us", href: "/contact", variant: "outline" },
        ]}
      />
    </>
  );
}
