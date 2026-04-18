import Link from "next/link";
import { CalendarHeart, HandHeart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const items = [
  {
    title: "Weddings",
    body: "A charming, handcrafted favor guests actually want to take home.",
    icon: Sparkles,
    href: "/events#weddings",
  },
  {
    title: "Private Events",
    body: "Corporate gatherings, birthdays, and parties — we build the perfect setup.",
    icon: CalendarHeart,
    href: "/events#private",
  },
  {
    title: "Fundraisers",
    body: "Schools, teams, nonprofits — popcorn that practically sells itself.",
    icon: HandHeart,
    href: "/events#fundraisers",
  },
];

export function EventsCTA() {
  return (
    <section className="container py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
            Events & Pop-Ups
          </p>
          <h2 className="mt-3 font-serif text-3xl text-navy md:text-5xl">
            Bring Heaven&apos;s Choice to your next moment.
          </h2>
          <p className="mt-4 max-w-xl text-navy/70">
            Weddings, fundraisers, corporate events, and farmers markets —
            wherever you want a little extra joy, we can make it happen with
            our handcrafted popcorn and a team that loves what they do.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="gold">
              <Link href="/events">Explore events</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Request a quote</Link>
            </Button>
          </div>
        </div>
        <div className="grid gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-3xl"
              >
                <Card className="transition-all hover:-translate-y-0.5 hover:shadow-soft">
                  <CardContent className="flex items-start gap-4 p-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-navy">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-navy/70">{item.body}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
