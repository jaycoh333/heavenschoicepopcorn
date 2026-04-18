"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteSettings } from "@/content/site-settings";
import { useCartStore, selectItemCount } from "@/lib/commerce/cart-store";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { Button } from "@/components/ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lines = useCartStore((s) => s.lines);
  const openCart = useCartStore((s) => s.openCart);
  const itemCount = mounted ? selectItemCount(lines) : 0;

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all",
        scrolled
          ? "border-b border-navy/10 bg-cloud/85 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="container flex h-20 items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <MobileNav />
          <Logo size="sm" className="md:-ml-2" />
        </div>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1"
        >
          {siteSettings.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-navy/80 transition-colors hover:bg-navy/5 hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            variant="outline"
            className="hidden sm:inline-flex"
          >
            <Link href="/shop">Shop Flavors</Link>
          </Button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Cart (${itemCount} item${itemCount === 1 ? "" : "s"})`}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white/70 text-navy shadow-sm hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-semibold text-navy">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
