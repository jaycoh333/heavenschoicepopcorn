import type { Location } from "@/lib/types";

export const retailLocation: Location = {
  id: "loveland-flagship",
  name: "Heaven's Choice Popcorn — Loveland",
  address: "2359 West 8th Street",
  city: "Loveland",
  state: "CO",
  hours: [
    { days: "Tuesday", open: "11:00 AM", close: "5:00 PM" },
    { days: "Wednesday", open: "11:00 AM", close: "5:00 PM" },
    { days: "Thursday", open: "11:00 AM", close: "5:00 PM" },
  ],
  mapUrl:
    "https://www.google.com/maps?q=2359+West+8th+Street,+Loveland,+CO&output=embed",
};

export const locations = [retailLocation];
