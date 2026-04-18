import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { faqItems } from "@/content/faq";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about the Heaven's Choice Popcorn retail store, events, wholesale, shipping, and more.",
};

export default function FAQPage() {
  const grouped = faqItems.reduce<Record<string, typeof faqItems>>(
    (acc, item) => {
      const key = item.category ?? "General";
      acc[key] = acc[key] ?? [];
      acc[key].push(item);
      return acc;
    },
    {},
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <section className="bg-sky-gradient py-16 md:py-24">
        <div className="container text-center">
          <Badge variant="gold">FAQ</Badge>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-navy md:text-6xl">
            Answers to the popular questions.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-navy/75">
            Can&apos;t find what you&apos;re looking for?{" "}
            <Link
              href="/contact"
              className="font-medium text-navy underline underline-offset-4"
            >
              Reach out
            </Link>{" "}
            and we&apos;ll get right back.
          </p>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-10">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <h2 className="font-serif text-2xl text-navy">{category}</h2>
              <div className="mt-4">
                <FAQAccordion items={items} />
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-navy/10 bg-white p-6 text-center shadow-card">
          <p className="font-serif text-xl text-navy">
            Still have a question?
          </p>
          <p className="mt-2 text-sm text-navy/70">
            Our team replies within 1–2 business days.
          </p>
          <div className="mt-4">
            <Button asChild variant="gold">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Script
        id="ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
