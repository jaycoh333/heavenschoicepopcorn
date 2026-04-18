import Link from "next/link";
import { Clock, MapPin, Navigation } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Location } from "@/lib/types";

interface LocationCardProps {
  location: Location;
  className?: string;
  showMap?: boolean;
}

export function LocationCard({
  location,
  className,
  showMap = true,
}: LocationCardProps) {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${location.address}, ${location.city}, ${location.state}`,
  )}`;

  return (
    <Card className={className}>
      <CardContent className="flex flex-col gap-5 p-6 md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold-600">
            Visit
          </p>
          <h3 className="mt-2 font-serif text-2xl text-navy">
            {location.name}
          </h3>
        </div>

        <div className="grid gap-3 text-sm text-navy/80">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 text-gold" />
            <span>
              {location.address}
              <br />
              {location.city}, {location.state}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 text-gold" />
            <div>
              {location.hours.map((h) => (
                <p key={h.days}>
                  <span className="font-medium text-navy">{h.days}</span>{" "}
                  {h.open} – {h.close}
                </p>
              ))}
            </div>
          </div>
        </div>

        {showMap && location.mapUrl && (
          <div className="overflow-hidden rounded-2xl border border-navy/10">
            <iframe
              title={`Map of ${location.name}`}
              src={location.mapUrl}
              loading="lazy"
              className="h-52 w-full md:h-60"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
