import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Render without a wrapping Link (for use inside nav items or footers) */
  asStatic?: boolean;
  /** Size of the halo + type */
  size?: "sm" | "md" | "lg";
  /**
   * "text" renders the CSS wordmark (used inside the header/footer so the
   * full site brand "Heaven's Choice Popcorn" stays clear in navigation).
   * "image" renders the interim brand-identity art from `/brand/logo.png` —
   * use this in hero/brand moments where we want the curved halo mark.
   */
  variant?: "text" | "image";
}

/**
 * Brand logomark. The `"text"` variant (default) renders a CSS-only
 * wordmark of "Heaven's Choice Popcorn"; the `"image"` variant renders the
 * interim halo/curved logo art from `public/brand/logo.png`.
 */
export function Logo({
  className,
  asStatic = false,
  size = "md",
  variant = "text",
}: LogoProps) {
  const body =
    variant === "image" ? <LogoImage size={size} className={className} /> : (
      <LogoText size={size} className={className} />
    );

  if (asStatic) return body;
  return (
    <Link
      href="/"
      aria-label="Heaven's Choice Popcorn — home"
      className="group inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
    >
      {body}
    </Link>
  );
}

function LogoText({
  size,
  className,
}: {
  size: "sm" | "md" | "lg";
  className?: string;
}) {
  const text =
    size === "sm"
      ? "text-[1.6rem]"
      : size === "lg"
        ? "text-5xl md:text-6xl"
        : "text-3xl md:text-4xl";

  return (
    <div className={cn("flex flex-col items-center text-center", className)}>
      <div aria-hidden className="relative mb-1 h-3 w-32 sm:w-40">
        <div className="absolute inset-0 rounded-full bg-gold/40 blur-md" />
        <div className="absolute inset-x-3 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
      <span
        className={cn(
          "font-serif italic tracking-tight text-navy leading-[0.95]",
          text,
        )}
      >
        Heaven&apos;s Choice
      </span>
      <span className="mt-0.5 font-serif uppercase tracking-[0.35em] text-navy/80 text-[0.7rem] sm:text-xs">
        Popcorn
      </span>
    </div>
  );
}

function LogoImage({
  size,
  className,
}: {
  size: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? { w: 180, h: 72, box: "h-16 w-40" }
      : size === "lg"
        ? { w: 640, h: 280, box: "h-48 w-[22rem] sm:h-56 sm:w-[26rem]" }
        : { w: 360, h: 160, box: "h-28 w-72" };

  return (
    <div
      className={cn("relative flex items-center justify-center", dims.box, className)}
    >
      <Image
        src="/brand/logo.png"
        alt="Heaven's Choice Popcorn"
        width={dims.w}
        height={dims.h}
        priority={size === "lg"}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
