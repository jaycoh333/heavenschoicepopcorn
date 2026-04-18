import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTAAction {
  label: string;
  href: string;
  variant?: "default" | "gold" | "outline";
}

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: CTAAction[];
  className?: string;
  tone?: "sky" | "navy" | "cloud";
}

export function CTASection({
  eyebrow,
  title,
  description,
  actions = [],
  className,
  tone = "sky",
}: CTASectionProps) {
  const toneClasses = {
    sky: "bg-sky-gradient text-navy",
    navy: "bg-navy text-cloud",
    cloud: "bg-cloud text-navy",
  }[tone];

  return (
    <section className={cn("relative overflow-hidden", toneClasses, className)}>
      <div className="container py-16 text-center md:py-24">
        {eyebrow && (
          <p
            className={cn(
              "text-xs font-medium uppercase tracking-[0.3em]",
              tone === "navy" ? "text-gold" : "text-gold-600",
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mx-auto mt-3 max-w-3xl font-serif text-3xl leading-tight md:text-5xl",
            tone === "navy" ? "text-cloud" : "text-navy",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mx-auto mt-4 max-w-2xl text-base",
              tone === "navy" ? "text-cloud/80" : "text-navy/75",
            )}
          >
            {description}
          </p>
        )}
        {actions.length > 0 && (
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {actions.map((action) => (
              <Button
                key={action.label}
                asChild
                size="lg"
                variant={action.variant ?? "gold"}
              >
                <Link href={action.href}>{action.label}</Link>
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
