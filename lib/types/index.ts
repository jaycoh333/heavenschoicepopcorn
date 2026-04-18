export type ProductCategory =
  | "Kettle Corn"
  | "Sweet"
  | "Cheddar"
  | "Spicy"
  | "Classic";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  image: string;
  gallery?: string[];
  ingredients?: string[];
  allergens?: string[];
  featured?: boolean;
  wholesaleAvailable?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  location?: string;
  quote: string;
  rating?: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date?: string;
  time?: string;
  location?: string;
  type: "public" | "private" | "wedding" | "fundraiser" | "pop-up";
  description?: string;
  image?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode?: string;
  phone?: string;
  hours: { days: string; open: string; close: string }[];
  mapUrl?: string;
}
