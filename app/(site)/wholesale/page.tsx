import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Coffee,
  Gift,
  CalendarHeart,
  HandHeart,
  Package,
  ArrowRight,
  LogIn,
} from "lucide-react";
import { WholesaleForm } from "@/components/wholesale/WholesaleForm";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Wholesale",
  description:
    "Bring Heaven's Choice Popcorn to your shelves. Wholesale for retailers, coffee shops, gift shops, event venues, and fundraisers.",
};

const partners = [
  { icon: Building2, label: "Retailers" },
  { icon: Coffee, label: "Coffee Shops" },
  { icon: Gift, label: "Gift Shops" },
  { icon: CalendarHeart, label: "Event Venues" },
  { icon: HandHeart, label: "Fundraisers" },
];

const benefits = [
  {
    title: "Small-batch quality",
    body: "Every bag is hand-stirred and packed with care. The quality speaks for itself on your shelf.",
  },
  {
    title: "A brand people love",
    body: "Cheerful, light, and local — Heaven's Choice is a brand customers happily reach for.",
  },
  {
    title: "Flexible quantities",
    body: "From a single case to ongoing orders, we scale with your needs — no pressure, no minimums you can't meet.",
  },
  {
    title: "Fast, friendly support",
    body: "You'll work directly with our team. We reply quickly and make restocking easy.",
  },
];

const steps = [
  {
    n: "01",
    title: "Inquire",
    body: "Send us a little info about your shop or event — flavors, volume, timeline.",
  },
  {
    n: "02",
    title: "Sample",
    body: "We send samples and a price sheet tailored to your business.",
  },
  {
    n: "03",
    title: "Order",
    body: "Place your first order and we'll handle the rest. Reorders are a breeze.",
  },
];

export default function WholesalePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-sky-gradient pb-14 pt-12 md:pb-24 md:pt-20">
        <div className="container flex flex-col items-center text-center">
          <Badge variant="gold">For shops, venues & events</Badge>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-6xl">
            Bring Heaven&apos;s Choice Popcorn to your shelves.
          </h1>
          <p className="mt-4 max-w-xl text-navy/75">
            Small-batch quality, cheerful branding, and a partner that genuinely
            cares about your customers. Let&apos;s build something great
            together.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="gold">
              <a href="#inquiry">
                Start an inquiry <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/wholesale/login">
                <LogIn className="h-4 w-4" /> Returning buyer sign in
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
          Ideal Partners
        </p>
        <h2 className="mt-3 text-center font-serif text-3xl text-navy md:text-4xl">
          Great on shelves. Great at events.
        </h2>
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {partners.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.label}
                className="flex flex-col items-center gap-2 text-navy/80"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-navy">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">{p.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-cloud py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
              Why partner
            </p>
            <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
              A partner you&apos;ll actually enjoy working with.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {benefits.map((b) => (
              <Card key={b.title}>
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl text-navy">{b.title}</h3>
                  <p className="mt-2 text-sm text-navy/70 leading-relaxed">
                    {b.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
            Simple Process
          </p>
          <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
            Three steps to popcorn on your shelves.
          </h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-2 p-6">
                  <span className="font-serif text-4xl text-gold">
                    {step.n}
                  </span>
                  <h3 className="font-serif text-xl text-navy">
                    {step.title}
                  </h3>
                  <p className="text-sm text-navy/70 leading-relaxed">
                    {step.body}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-sky-50 py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
            <div>
              <Badge variant="gold">Product availability</Badge>
              <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
                Every flavor, wholesale-ready.
              </h2>
              <p className="mt-4 text-navy/75">
                All eight of our flavors — Caramel Corn, Small and Large Kettle
                Corn, Cinnamon Kettle Corn, Sweet and Spicy Kettle Corn, Movie
                Style Popcorn, White Cheddar Popcorn, and Jalapeno Cheddar
                Popcorn — are available for wholesale in bag sizes that fit
                your shop.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-navy shadow-card">
                <Package className="h-4 w-4 text-gold" />
                Case sizes and bag formats available on request.
              </div>
            </div>
            <Card id="inquiry">
              <CardContent className="p-6 md:p-8">
                <h3 className="font-serif text-2xl text-navy">
                  Send a wholesale inquiry
                </h3>
                <p className="mt-1 text-sm text-navy/70">
                  We&apos;ll get back with samples and pricing info.
                </p>
                <div className="mt-6">
                  <WholesaleForm />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
