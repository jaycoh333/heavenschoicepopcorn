import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/content/products";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { siteSettings } from "@/content/site-settings";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Flavor not found" };
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} · ${siteSettings.shortName}`,
      description: product.shortDescription,
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(params.slug, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [`${siteSettings.url}${product.image}`],
    brand: { "@type": "Brand", name: siteSettings.name },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
      url: `${siteSettings.url}/shop/${product.slug}`,
    },
  };

  return (
    <>
      <ProductDetail product={product} />

      <section className="bg-sky-50 py-16">
        <div className="container">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-3xl text-navy md:text-4xl">
              You might also love
            </h2>
          </div>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </div>
      </section>

      <Script
        id={`ld-product-${product.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
    </>
  );
}
