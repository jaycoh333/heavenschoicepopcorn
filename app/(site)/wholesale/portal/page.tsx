import type { Metadata } from "next";
import Link from "next/link";
import { Package, Receipt, Repeat, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Wholesale Portal",
  description: "Your wholesale account at Heaven's Choice Popcorn.",
};

const panels = [
  {
    title: "Place an order",
    body: "Browse wholesale case sizes and place your next order in a few clicks.",
    icon: Package,
  },
  {
    title: "Reorder favorites",
    body: "One-click reorders based on your most recent case purchases.",
    icon: Repeat,
  },
  {
    title: "Invoices",
    body: "Download PDF invoices and statements any time.",
    icon: Receipt,
  },
  {
    title: "Price sheets",
    body: "Always have the latest pricing and availability at your fingertips.",
    icon: FileText,
  },
];

export default function WholesalePortalPage() {
  return (
    <section className="container py-16 md:py-24">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <Badge variant="gold">Placeholder</Badge>
          <h1 className="mt-3 font-serif text-4xl text-navy md:text-5xl">
            Welcome to your wholesale portal
          </h1>
          <p className="mt-3 max-w-xl text-navy/70">
            This is a preview of where returning wholesale buyers will manage
            orders, invoices, and reorders.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/wholesale">Back to wholesale</Link>
        </Button>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {panels.map((panel) => {
          const Icon = panel.icon;
          return (
            <Card key={panel.title}>
              <CardContent className="flex items-start gap-4 p-6">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-100 text-navy">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-navy">
                    {panel.title}
                  </h2>
                  <p className="mt-1 text-sm text-navy/70">{panel.body}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.2em] text-navy/40">
                    Coming soon
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
