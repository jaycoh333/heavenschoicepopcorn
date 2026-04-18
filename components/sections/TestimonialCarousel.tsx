"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  testimonials: Testimonial[];
  className?: string;
}

export function TestimonialCarousel({ testimonials, className }: Props) {
  const [index, setIndex] = useState(0);
  if (testimonials.length === 0) return null;
  const current = testimonials[index];

  const go = (dir: 1 | -1) =>
    setIndex(
      (prev) => (prev + dir + testimonials.length) % testimonials.length,
    );

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-sky-deep py-16 md:py-24",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-60 w-[70%] -translate-x-1/2 rounded-full bg-white/60 blur-3xl"
      />
      <div className="container relative mx-auto max-w-3xl text-center">
        <p className="font-medium uppercase tracking-[0.3em] text-navy/60 text-xs">
          Kind Words
        </p>
        <h2 className="mt-3 font-serif text-3xl text-navy md:text-5xl">
          People love a little lightness.
        </h2>

        <div className="relative mt-12 rounded-3xl border border-white/50 bg-white/60 p-8 shadow-card backdrop-blur-sm md:p-12">
          <Quote
            className="absolute left-6 top-6 h-8 w-8 text-gold"
            aria-hidden
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-serif text-xl leading-relaxed text-navy md:text-2xl">
                “{current.quote}”
              </p>
              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-navy/60">
                {current.author}
                {current.location ? ` · ${current.location}` : ""}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy hover:bg-sky-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index
                      ? "w-6 bg-navy"
                      : "w-1.5 bg-navy/30 hover:bg-navy/50",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy hover:bg-sky-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
