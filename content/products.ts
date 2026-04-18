import type { Product } from "@/lib/types";

/**
 * Product catalog — names and prices must match the current live site.
 * Do NOT rename flavors. Images point at `/legacy/` placeholders; swap for
 * finalized brand photography via /docs/asset-map.md when ready.
 */
export const products: Product[] = [
  {
    id: "p-caramel-corn",
    slug: "caramel-corn",
    name: "Caramel Corn",
    price: 6.0,
    category: "Sweet",
    shortDescription:
      "Buttery caramel glaze over light, airy popcorn — rich, crisp, never too sweet.",
    description:
      "A timeless favorite made the way it was meant to be: slow-cooked caramel, fresh butter, and a light-as-clouds crunch. Our Caramel Corn balances deep caramelized sweetness with a clean finish so every handful feels like a treat, not a sugar rush.",
    image: "/products/caramel-corn.jpg",
    ingredients: ["Popcorn", "Cane sugar", "Butter", "Corn syrup", "Salt"],
    allergens: ["Milk"],
    featured: true,
    wholesaleAvailable: true,
  },
  {
    id: "p-small-kettle-corn",
    slug: "small-kettle-corn",
    name: "Small Kettle Corn",
    price: 9.0,
    category: "Kettle Corn",
    shortDescription:
      "Our signature sweet-and-salty kettle corn in a perfectly snackable size.",
    description:
      "Hand-stirred in an open kettle — just popcorn, sugar, oil, and salt — the way kettle corn was made to be enjoyed. Our small bag is a go-to for movie nights, lunchboxes, and anytime you want a lighter snack with real character.",
    image: "/products/small-kettle-corn.jpg",
    ingredients: ["Popcorn", "Cane sugar", "Sunflower oil", "Sea salt"],
    allergens: [],
    featured: true,
    wholesaleAvailable: true,
  },
  {
    id: "p-large-kettle-corn",
    slug: "large-kettle-corn",
    name: "Large Kettle Corn",
    price: 13.0,
    category: "Kettle Corn",
    shortDescription:
      "The family-sized bag of our classic sweet-and-salty kettle corn.",
    description:
      "More of the stuff you love. Our Large Kettle Corn is made in small batches, hand-stirred, and sealed fresh so the whole family — or the whole office — can share. Perfect for parties, road trips, and weekend movie marathons.",
    image: "/products/large-kettle-corn.jpg",
    ingredients: ["Popcorn", "Cane sugar", "Sunflower oil", "Sea salt"],
    allergens: [],
    featured: true,
    wholesaleAvailable: true,
  },
  {
    id: "p-cinnamon-kettle-corn",
    slug: "cinnamon-kettle-corn",
    name: "Cinnamon Kettle Corn",
    price: 6.0,
    category: "Sweet",
    shortDescription:
      "Warm cinnamon-sugar kettle corn that tastes like a snow-day hug.",
    description:
      "We take our signature kettle corn and finish it with real cinnamon and a touch more sugar for a cozy, bakery-shop flavor. Light, crisp, and slightly warming — it's autumn, sweater weather, and Sunday morning in a bag.",
    image: "/products/cinnamon-kettle-corn.jpg",
    ingredients: [
      "Popcorn",
      "Cane sugar",
      "Sunflower oil",
      "Cinnamon",
      "Sea salt",
    ],
    allergens: [],
    featured: true,
    wholesaleAvailable: true,
  },
  {
    id: "p-sweet-and-spicy-kettle-corn",
    slug: "sweet-and-spicy-kettle-corn",
    name: "Sweet and Spicy Kettle Corn",
    price: 6.0,
    category: "Spicy",
    shortDescription:
      "Sweet kettle corn with a slow-building, crowd-favorite heat.",
    description:
      "Sweet up front, a little kick on the finish. We layer our kettle corn with a blend of peppers and spices so each handful hits the sweet-meets-heat sweet spot. Surprisingly craveable — you'll reach back in.",
    image: "/products/sweet-and-spicy-kettle-corn.jpg",
    ingredients: [
      "Popcorn",
      "Cane sugar",
      "Sunflower oil",
      "Chili pepper blend",
      "Sea salt",
    ],
    allergens: [],
    featured: true,
    wholesaleAvailable: true,
  },
  {
    id: "p-movie-style-popcorn",
    slug: "movie-style-popcorn",
    name: "Movie Style Popcorn",
    price: 9.0,
    category: "Classic",
    shortDescription:
      "Golden, buttery, salty — the classic theater taste without the theater line.",
    description:
      "This is the bag you grab when you want that unmistakable, buttery, just-right popcorn smell to fill the room. Popped fresh, brushed with butter, and finished with fine salt for the ultimate couch-and-movie night.",
    image: "/products/movie-style-popcorn.jpg",
    ingredients: ["Popcorn", "Butter flavor", "Sunflower oil", "Fine salt"],
    allergens: ["Milk"],
    featured: false,
    wholesaleAvailable: true,
  },
  {
    id: "p-white-cheddar-popcorn",
    slug: "white-cheddar-popcorn",
    name: "White Cheddar Popcorn",
    price: 6.0,
    category: "Cheddar",
    shortDescription:
      "Aged white cheddar tossed on light, crisp popcorn — tangy and savory.",
    description:
      "A cheese lover's dream. Real aged white cheddar dusted onto fresh popcorn delivers that deep, tangy, savory flavor in every bite. Rich but never heavy — the kind of savory snack you end up finishing without realizing.",
    image: "/products/white-cheddar-popcorn.jpg",
    ingredients: [
      "Popcorn",
      "Sunflower oil",
      "White cheddar cheese",
      "Whey",
      "Sea salt",
    ],
    allergens: ["Milk"],
    featured: true,
    wholesaleAvailable: true,
  },
  {
    id: "p-jalapeno-cheddar-popcorn",
    slug: "jalapeno-cheddar-popcorn",
    name: "Jalapeno Cheddar Popcorn",
    price: 6.0,
    category: "Spicy",
    shortDescription:
      "Bold cheddar and real jalapeno heat for a savory, smoky kick.",
    description:
      "Sharp cheddar meets bright jalapeno for a savory snack with real personality. The heat is upfront but balanced — enough to keep things interesting without stealing the show. A favorite with game nights and beer boards.",
    image: "/products/jalapeno-cheddar-popcorn.jpg",
    ingredients: [
      "Popcorn",
      "Sunflower oil",
      "Cheddar cheese",
      "Jalapeno powder",
      "Sea salt",
    ],
    allergens: ["Milk"],
    featured: false,
    wholesaleAvailable: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(limit?: number): Product[] {
  const featured = products.filter((p) => p.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  const sameCategory = products.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const others = products.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const productCategories = [
  "All",
  "Kettle Corn",
  "Sweet",
  "Cheddar",
  "Spicy",
  "Classic",
] as const;

export type ProductFilterCategory = (typeof productCategories)[number];
