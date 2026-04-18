import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heart, Leaf, Smile, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Heaven's Choice Popcorn — handcrafted kettle corn made with joy in Loveland, Colorado.",
};

const values = [
  {
    icon: Smile,
    title: "Joy first",
    body: "Our brand runs on lightness, laughter, and a little bit of delight in the everyday.",
  },
  {
    icon: Leaf,
    title: "Real ingredients",
    body: "Simple, recognizable, and honest. If we wouldn't eat it, we won't sell it.",
  },
  {
    icon: Heart,
    title: "Made with love",
    body: "Every batch is hand-stirred. Every bag is packed with care by the people who made it.",
  },
  {
    icon: Sparkles,
    title: "Local roots",
    body: "Proudly from Loveland. Grateful for the neighbors, shops, and events that share our story.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-sky-gradient py-16 md:py-24">
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <div>
            <Badge variant="gold">Our Story</Badge>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-navy md:text-6xl">
              Bringing a little lightness into the world.
            </h1>
            <p className="mt-4 text-navy/75">
              Heaven&apos;s Choice Popcorn is about bringing lightness to the
              world. Like every hard kernel longs to open to its true state of
              fluffy lightness, we encourage the lightness of Heaven&apos;s
              Choice Popcorn to bring joy and laughter, fun, love, peace and
              delight, in every bite.
            </p>
            <p className="mt-4 text-navy/75">
              We&apos;re rooted in Loveland, Colorado and we love serving our
              neighbors — through our retail shop, local pop-ups, weddings,
              fundraisers, and the partner shops that carry our bags. Popped
              to perfection, every time. If we&apos;ve done our job right, one
              of our bags feels like a little reminder: lighten up, let it
              pop, and enjoy the moment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="gold">
                <Link href="/shop">Shop flavors</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/retail-store">Visit the shop</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[5/6] overflow-hidden rounded-3xl bg-sky-100 shadow-card">
            <Image
              src="/legacy/lifestyle-3.jpg"
              alt="The Heaven's Choice Popcorn team popping fresh kettle corn"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
            What we believe
          </p>
          <h2 className="mt-3 font-serif text-3xl text-navy md:text-5xl">
            Joy, fun, laughter, love, peace, delight.
          </h2>
          <p className="mt-4 text-navy/70">
            Six words we try to live by. Every batch, every bag, every smile
            across the counter.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="rounded-3xl bg-white p-6 shadow-card"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-navy">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl text-navy">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">
                  {v.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection
        eyebrow="Say hello"
        title="Come find us in Loveland."
        description="Drop by, say hi, and try a flavor you haven't yet. We'd love to meet you."
        tone="navy"
        actions={[
          { label: "Retail store", href: "/retail-store", variant: "gold" },
          { label: "Contact us", href: "/contact", variant: "outline" },
        ]}
      />
    </>
  );
}
