import { cn } from "@/lib/utils";

interface HaloAccentProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Soft gold halo disc used above the logo and hero. Purely decorative.
 */
export function HaloAccent({ className, size = "md" }: HaloAccentProps) {
  const dims =
    size === "sm"
      ? "h-14 w-24"
      : size === "lg"
        ? "h-24 w-72"
        : "h-20 w-56";
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none relative", dims, className)}
    >
      <div className="absolute inset-0 rounded-full bg-gold/40 blur-2xl" />
      <div className="absolute inset-x-6 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
    </div>
  );
}
