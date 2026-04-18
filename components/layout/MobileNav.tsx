"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { siteSettings } from "@/content/site-settings";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Logo } from "./Logo";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white/70 text-navy shadow-sm hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="flex w-[88%] max-w-xs flex-col p-0">
        <SheetHeader>
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Logo size="sm" asStatic />
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto px-2 py-4" aria-label="Mobile">
          <ul className="flex flex-col">
            {siteSettings.nav.map((item) => (
              <li key={item.href}>
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    className="flex items-center rounded-2xl px-4 py-3 text-lg font-medium text-navy hover:bg-sky-100"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-navy/10 p-4 text-sm text-navy/70">
          <p className="font-serif text-navy">Visit us</p>
          <p>2359 West 8th Street</p>
          <p>Loveland, CO</p>
          <p className="mt-2 text-xs">Tue–Thu · 11am–5pm</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
