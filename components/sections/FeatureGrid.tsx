import {
  HeartHandshake,
  Leaf,
  Store,
  CalendarHeart,
  Building2,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "Handcrafted Kettle Corn",
    description:
      "Small batches, hand-stirred in open kettles with real ingredients — never mass-produced.",
    icon: Sparkles,
  },
  {
    title: "A Joyful Brand Story",
    description:
      "We believe a little lightness goes a long way. Every bag is a little reminder to enjoy the day.",
    icon: HeartHandshake,
  },
  {
    title: "Loveland Retail Store",
    description:
      "Stop by our West 8th Street shop to grab a fresh bag and see what's popping.",
    icon: Store,
  },
  {
    title: "Events & Pop-Ups",
    description:
      "Weddings, fundraisers, corporate events, and farmers markets — we bring the joy to you.",
    icon: CalendarHeart,
  },
  {
    title: "Wholesale Available",
    description:
      "Retailers, coffee shops, and gift shops — we love sharing shelf space with great brands.",
    icon: Building2,
  },
  {
    title: "Real Ingredients",
    description:
      "Simple, recognizable ingredients. Light on the conscience, big on flavor.",
    icon: Leaf,
  },
];

export function FeatureGrid() {
  return (
    <section className="container py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-medium uppercase tracking-[0.3em] text-gold-600 text-xs">
          Why Heaven&apos;s Choice
        </p>
        <h2 className="mt-3 font-serif text-3xl text-navy md:text-5xl">
          Little bags, big joy.
        </h2>
        <p className="mt-4 text-navy/70">
          Six reasons people keep coming back for another bag — and why we love
          making it.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card
              key={feature.title}
              className="group transition-all hover:-translate-y-1 hover:shadow-soft"
            >
              <CardContent className="flex flex-col gap-3 p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-navy">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl text-navy">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-navy/70">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
