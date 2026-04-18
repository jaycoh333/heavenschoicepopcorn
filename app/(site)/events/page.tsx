import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { events } from "@/content/events";
import { EventCard } from "@/components/sections/EventCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Events, Weddings & Fundraisers",
  description:
    "Book Heaven's Choice Popcorn for your next wedding, fundraiser, private event, or pop-up.",
};

const eventTypes = [
  {
    id: "public",
    title: "Public Events & Pop-Ups",
    body: "Markets, festivals, and community pop-ups across Northern Colorado. Keep an eye on this page for upcoming dates.",
  },
  {
    id: "private",
    title: "Private Events",
    body: "Corporate gatherings, birthdays, and celebrations — we bring fresh popcorn, signage, and a friendly team.",
  },
  {
    id: "weddings",
    title: "Weddings",
    body: "Favors, popcorn bars, and late-night snack moments — a delightful and affordable touch for your big day.",
  },
  {
    id: "fundraisers",
    title: "Fundraisers",
    body: "Schools, teams, and nonprofits — popcorn is the easiest, most joyful fundraiser there is.",
  },
];

export default function EventsPage() {
  const upcoming = [...events].sort((a, b) =>
    (a.date ?? "").localeCompare(b.date ?? ""),
  );

  return (
    <>
      <section className="bg-sky-gradient py-16 md:py-24">
        <div className="container text-center">
          <Badge variant="gold">Events</Badge>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-navy md:text-6xl">
            A little lightness, wherever you need it.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-navy/75">
            From weddings and weekend markets to fundraisers and corporate
            parties — we love showing up with joy and fresh popcorn.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/contact?category=event">Request a quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#upcoming">See upcoming events</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          {eventTypes.map((t) => (
            <Card id={t.id} key={t.id} className="scroll-mt-24">
              <CardContent className="p-6 md:p-8">
                <h2 className="font-serif text-2xl text-navy">{t.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-navy/70">
                  {t.body}
                </p>
                <Button asChild variant="outline" className="mt-5">
                  <Link href="/contact?category=event">Inquire</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="upcoming" className="bg-sky-50 py-16 md:py-20">
        <div className="container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
                Upcoming
              </p>
              <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
                Where to find us
              </h2>
            </div>
          </div>

          {upcoming.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-navy/20 bg-white/70 p-10 text-center">
              <CalendarDays
                aria-hidden
                className="mx-auto h-10 w-10 text-gold"
              />
              <p className="mt-4 font-serif text-xl text-navy">
                No public events on the calendar right now.
              </p>
              <p className="mt-2 text-navy/70">
                New dates are added regularly — check back soon or visit the
                shop.
              </p>
              <Button asChild className="mt-5" variant="outline">
                <Link href="/retail-store">Visit the store</Link>
              </Button>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection
        eyebrow="Let's plan it together"
        title="Tell us about your event."
        description="Share a few details and we'll build a plan that fits the moment — and the budget."
        actions={[
          {
            label: "Start the conversation",
            href: "/contact?category=event",
            variant: "gold",
          },
        ]}
      />
    </>
  );
}
