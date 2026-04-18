import type { Product } from "@/lib/types";

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface CartSnapshot {
  lines: CartLine[];
  subtotal: number;
  itemCount: number;
}

export type AddToCartInput = {
  product: Pick<Product, "id" | "slug" | "name" | "price" | "image">;
  quantity?: number;
};
