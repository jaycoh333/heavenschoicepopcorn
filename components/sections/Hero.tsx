"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Sparkles, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteSettings } from "@/content/site-settings";
import { Logo } from "@/components/layout/Logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky-gradient pb-14 pt-10 md:pb-24 md:pt-16">
      {/* soft cloud shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-6 flex justify-around opacity-70"
      >
        <div className="h-20 w-40 rounded-full bg-white/80 blur-2xl" />
        <div className="h-16 w-48 rounded-full bg-white/70 blur-2xl" />
        <div className="h-24 w-56 rounded-full bg-white/80 blur-3xl" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-1/2 h-60 w-[80%] -translate-x-1/2 rounded-[50%] bg-white/80 blur-3xl"
      />

      <div className="container relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <Logo size="lg" asStatic variant="image" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy sm:text-5xl md:text-6xl"
        >
          {siteSettings.slogan}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-navy/75 sm:text-lg"
        >
          Popped to perfection! We guarantee that you&apos;re gonna love our
          popcorn because it&apos;s truly the best — handcrafted in small
          batches right here in Loveland, Colorado.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button asChild size="lg" variant="gold">
            <Link href="/shop">
              <Sparkles className="h-4 w-4" /> Shop Flavors
            </Link>
          </Button>
          <Button asChild size="lg" variant="default">
            <Link href="/retail-store">
              <Store className="h-4 w-4" /> Visit Store
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/wholesale">
              <MapPin className="h-4 w-4" /> Wholesale
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.25em] text-navy/60"
        >
          <span>Small Batch</span>
          <span className="h-1 w-1 rounded-full bg-navy/30" />
          <span>Hand Stirred</span>
          <span className="h-1 w-1 rounded-full bg-navy/30" />
          <span>Loveland, CO</span>
        </motion.div>
      </div>
    </section>
  );
}
