import { Sparkles } from "lucide-react";

const kernels = [
  {
    quote:
      "What lies behind you and what lies ahead of you are tiny matters compared to what lies within you.",
    attribution: "Ralph Waldo Emerson",
  },
  { quote: "You are allowed to enjoy simple things.", attribution: null },
  {
    quote: "A handful of joy is still a handful of joy.",
    attribution: null,
  },
  { quote: "Share something light today.", attribution: null },
  { quote: "Small batches. Big smiles.", attribution: null },
  { quote: "Lighten up. Let it pop.", attribution: null },
];

/**
 * Daily Kernel — a tasteful, uplifting one-liner. Server-rendered; rotates
 * by day-of-year so each visit feels fresh without any client state.
 */
export function DailyKernel() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24),
  );
  const kernel = kernels[dayOfYear % kernels.length];

  return (
    <section className="container py-12 md:py-20">
      <div className="mx-auto max-w-2xl rounded-3xl bg-gold-50 px-6 py-10 text-center shadow-card md:px-12">
        <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="mt-4 text-xs font-medium uppercase tracking-[0.3em] text-navy/60">
          Today&apos;s Daily Kernel
        </p>
        <p className="mt-3 font-serif text-2xl text-navy md:text-3xl">
          “{kernel.quote}”
        </p>
        {kernel.attribution && (
          <p className="mt-3 text-sm uppercase tracking-[0.3em] text-navy/60">
            — {kernel.attribution}
          </p>
        )}
      </div>
    </section>
  );
}
