import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";

interface ProductGridProps {
  products: Product[];
  className?: string;
  emptyState?: React.ReactNode;
  priorityFirst?: number;
}

export function ProductGrid({
  products,
  className,
  emptyState,
  priorityFirst = 0,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-navy/20 bg-white/60 p-10 text-center text-navy/60">
        {emptyState ?? "No flavors match your filters yet."}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {products.map((product, idx) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={idx < priorityFirst}
        />
      ))}
    </div>
  );
}
