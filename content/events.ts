import type { EventItem } from "@/lib/types";

/**
 * Seed events. Replace with real upcoming events as they're booked.
 * Leave empty to trigger the "no upcoming events" empty state.
 */
export const events: EventItem[] = [
  {
    id: "e-1",
    title: "Downtown Loveland Farmers Market",
    date: "2026-05-10",
    time: "9:00 AM – 1:00 PM",
    location: "Downtown Loveland, CO",
    type: "public",
    description:
      "Find us with fresh kettle corn, seasonal flavors, and a smile every Saturday morning.",
  },
  {
    id: "e-2",
    title: "Summer Pop-Up: Coffee Bar Collab",
    date: "2026-06-14",
    time: "10:00 AM – 2:00 PM",
    location: "Loveland, CO",
    type: "pop-up",
    description:
      "A weekend-only pop-up pairing our small-batch popcorn with locally roasted coffee.",
  },
];

export const eventTypes: { label: string; type: EventItem["type"] }[] = [
  { label: "Public Events", type: "public" },
  { label: "Pop-Ups", type: "pop-up" },
  { label: "Private Events", type: "private" },
  { label: "Weddings", type: "wedding" },
  { label: "Fundraisers", type: "fundraiser" },
];
