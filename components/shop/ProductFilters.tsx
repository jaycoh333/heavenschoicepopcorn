"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  productCategories,
  type ProductFilterCategory,
} from "@/content/products";
import { cn } from "@/lib/utils";

export type ProductSort = "featured" | "price-asc" | "price-desc" | "name-asc";

interface ProductFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: ProductFilterCategory;
  onCategoryChange: (value: ProductFilterCategory) => void;
  sort: ProductSort;
  onSortChange: (value: ProductSort) => void;
  className?: string;
}

export function ProductFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  className,
}: ProductFiltersProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/50"
            aria-hidden
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search flavors..."
            className="pl-10"
            aria-label="Search flavors"
          />
        </div>

        <div className="flex w-full items-center gap-2 md:w-auto">
          <label
            htmlFor="sort"
            className="sr-only"
          >
            Sort flavors
          </label>
          <Select
            value={sort}
            onValueChange={(v) => onSortChange(v as ProductSort)}
          >
            <SelectTrigger id="sort" className="w-full md:w-[200px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price · Low to high</SelectItem>
              <SelectItem value="price-desc">Price · High to low</SelectItem>
              <SelectItem value="name-asc">Name · A to Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filter by category"
        className="flex flex-wrap gap-2"
      >
        {productCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all",
              category === cat
                ? "border-navy bg-navy text-cloud shadow-soft"
                : "border-navy/15 bg-white text-navy hover:bg-sky-100",
            )}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
