"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/commerce/cart-store";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-soft">
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-sky-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        {/* TODO: replace /legacy image with finalized product photography */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge
          variant="outline"
          className="absolute left-3 top-3 bg-white/90 backdrop-blur-sm"
        >
          {product.category}
        </Badge>
      </Link>

      <CardContent className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/shop/${product.slug}`}
            className="font-serif text-lg leading-tight text-navy hover:underline"
          >
            {product.name}
          </Link>
          <span className="shrink-0 font-serif text-lg text-navy">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-navy/70">
          {product.shortDescription}
        </p>
        <div className="mt-auto pt-2">
          <Button
            type="button"
            size="sm"
            variant="gold"
            className="w-full"
            onClick={() =>
              addItem({
                product: {
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                },
              })
            }
          >
            <Plus className="h-4 w-4" /> Add to cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
