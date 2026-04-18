import { CalendarDays, MapPin, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { EventItem } from "@/lib/types";

const typeLabel: Record<EventItem["type"], string> = {
  public: "Public",
  "pop-up": "Pop-Up",
  private: "Private",
  wedding: "Wedding",
  fundraiser: "Fundraiser",
};

interface EventCardProps {
  event: EventItem;
}

export function EventCard({ event }: EventCardProps) {
  const formattedDate = event.date
    ? new Date(event.date).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <Card className="flex h-full flex-col transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <CardContent className="flex h-full flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <Badge variant="gold">{typeLabel[event.type]}</Badge>
          {formattedDate && (
            <span className="text-xs uppercase tracking-[0.2em] text-navy/60">
              {formattedDate}
            </span>
          )}
        </div>
        <h3 className="font-serif text-xl text-navy">{event.title}</h3>
        {event.description && (
          <p className="text-sm leading-relaxed text-navy/70">
            {event.description}
          </p>
        )}
        <div className="mt-auto flex flex-col gap-2 pt-2 text-sm text-navy/70">
          {event.time && (
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold" />
              {event.time}
            </span>
          )}
          {event.location && (
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" />
              {event.location}
            </span>
          )}
          {event.date && !event.time && (
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-gold" />
              {formattedDate}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
