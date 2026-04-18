import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { siteSettings } from "@/content/site-settings";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteSettings.url;
  const routes = [
    "",
    "/shop",
    "/wholesale",
    "/wholesale/login",
    "/retail-store",
    "/events",
    "/about",
    "/contact",
    "/faq",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const productRoutes = products.map((p) => ({
    url: `${base}/shop/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...routes, ...productRoutes];
}
