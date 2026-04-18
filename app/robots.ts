import type { MetadataRoute } from "next";
import { siteSettings } from "@/content/site-settings";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/wholesale/portal", "/thank-you"],
      },
    ],
    sitemap: `${siteSettings.url}/sitemap.xml`,
  };
}
