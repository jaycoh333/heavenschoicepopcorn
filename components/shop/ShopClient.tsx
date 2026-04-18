"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { ProductGrid } from "./ProductGrid";
import {
  ProductFilters,
  type ProductSort,
} from "./ProductFilters";
import type { ProductFilterCategory } from "@/content/products";

interface ShopClientProps {
  products: Product[];
  initialCategory?: ProductFilterCategory;
}

export function ShopClient({
  products,
  initialCategory = "All",
}: ShopClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] =
    useState<ProductFilterCategory>(initialCategory);
  const [sort, setSort] = useState<ProductSort>("featured");

  const filtered = useMemo(() => {
    let list = products;
    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q),
      );
    }

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "featured":
      default:
        list = [...list].sort(
          (a, b) => Number(!!b.featured) - Number(!!a.featured),
        );
    }
    return list;
  }, [products, category, query, sort]);

  return (
    <div className="flex flex-col gap-8">
      <ProductFilters
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
      />
      <ProductGrid
        products={filtered}
        priorityFirst={4}
        emptyState={
          <>
            <p className="font-serif text-xl text-navy">
              No flavors match that search.
            </p>
            <p className="mt-2 text-sm">
              Try clearing filters or searching for something else.
            </p>
          </>
        }
      />
    </div>
  );
}
