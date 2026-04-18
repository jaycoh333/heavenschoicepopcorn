import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import { siteSettings } from "@/content/site-settings";
import { retailLocation } from "@/content/locations";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteSettings.url),
  title: {
    default: `${siteSettings.name} — ${siteSettings.slogan}`,
    template: `%s · ${siteSettings.name}`,
  },
  description: siteSettings.description,
  openGraph: {
    title: siteSettings.name,
    description: siteSettings.description,
    url: siteSettings.url,
    siteName: siteSettings.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteSettings.name,
    description: siteSettings.description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteSettings.name,
  description: siteSettings.description,
  image: `${siteSettings.url}/brand/og-image.png`,
  url: siteSettings.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: retailLocation.address,
    addressLocality: retailLocation.city,
    addressRegion: retailLocation.state,
    addressCountry: "US",
  },
  openingHoursSpecification: retailLocation.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: "11:00",
    closes: "17:00",
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        {children}
        <Script
          id="ld-local-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </body>
    </html>
  );
}
