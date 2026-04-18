import { cn } from "@/lib/utils";

interface CloudDividerProps {
  className?: string;
  /** flip to point the clouds downward */
  flip?: boolean;
  /** tailwind color class for the fill (e.g. "text-cloud" or "text-sky-50") */
  fillClassName?: string;
}

/**
 * Soft, rolling cloud divider. Drop between sections to get the airy,
 * heavenly feel shown in the brand references.
 */
export function CloudDivider({
  className,
  flip = false,
  fillClassName = "text-cloud",
}: CloudDividerProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none relative block h-12 w-full sm:h-16",
        flip && "rotate-180",
        className,
      )}
    >
      <svg
        className={cn("absolute inset-0 h-full w-full", fillClassName)}
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0 60 C120 20 260 90 420 55 C560 25 680 80 820 50 C980 20 1120 85 1280 55 C1360 40 1400 50 1440 45 L1440 90 L0 90 Z" />
      </svg>
    </div>
  );
}
