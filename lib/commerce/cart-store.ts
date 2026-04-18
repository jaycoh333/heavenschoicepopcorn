"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AddToCartInput, CartLine } from "./types";

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (input: AddToCartInput) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

/**
 * Local cart store. Designed so the selectors below can be swapped with a
 * Shopify/Stripe-backed source without changing call sites in components.
 */
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      addItem: ({ product, quantity = 1 }) =>
        set((state) => {
          const existing = state.lines.find(
            (line) => line.productId === product.id,
          );
          if (existing) {
            return {
              lines: state.lines.map((line) =>
                line.productId === product.id
                  ? { ...line, quantity: line.quantity + quantity }
                  : line,
              ),
              isOpen: true,
            };
          }
          return {
            lines: [
              ...state.lines,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity,
              },
            ],
            isOpen: true,
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          lines: state.lines.filter((line) => line.productId !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          lines: state.lines
            .map((line) =>
              line.productId === productId
                ? { ...line, quantity: Math.max(1, quantity) }
                : line,
            )
            .filter((line) => line.quantity > 0),
        })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "heavens-choice-cart",
      version: 1,
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

export const selectSubtotal = (lines: CartLine[]) =>
  lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

export const selectItemCount = (lines: CartLine[]) =>
  lines.reduce((sum, line) => sum + line.quantity, 0);
