"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const businessTypes = [
  "Retailer",
  "Coffee Shop",
  "Gift Shop",
  "Grocery / Market",
  "Event Venue",
  "Fundraiser",
  "Other",
];

const interestTypes = [
  { value: "retail", label: "Retail shelf placement" },
  { value: "event", label: "Event resale" },
  { value: "fundraiser", label: "Fundraiser" },
  { value: "bulk", label: "Bulk / custom" },
];

export function WholesaleForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [interest, setInterest] = useState<string[]>([]);

  const toggleInterest = (value: string) =>
    setInterest((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value],
    );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // TODO: wire to a real endpoint (Resend, Formspree, custom API, etc.)
    await new Promise((r) => setTimeout(r, 500));
    router.push("/thank-you/wholesale");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="business-name">Business name</Label>
          <Input
            id="business-name"
            name="businessName"
            autoComplete="organization"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-name">Your name</Label>
          <Input
            id="contact-name"
            name="contactName"
            autoComplete="name"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="business-type">Business type</Label>
          <Select name="businessType">
            <SelectTrigger id="business-type">
              <SelectValue placeholder="Select one" />
            </SelectTrigger>
            <SelectContent>
              {businessTypes.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city-state">City / State</Label>
          <Input
            id="city-state"
            name="cityState"
            placeholder="Loveland, CO"
            autoComplete="address-level2"
          />
        </div>
      </div>

      <div className="grid gap-3">
        <Label>I&apos;m interested in</Label>
        <div className="flex flex-wrap gap-2">
          {interestTypes.map((opt) => {
            const active = interest.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggleInterest(opt.value)}
                className={
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all " +
                  (active
                    ? "border-navy bg-navy text-cloud"
                    : "border-navy/15 bg-white text-navy hover:bg-sky-100")
                }
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="interest" value={interest.join(",")} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Tell us a little about your needs</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Store size, estimated monthly volume, flavors you're excited about..."
        />
      </div>

      <div className="pt-2">
        <Button type="submit" size="lg" variant="gold" disabled={submitting}>
          {submitting ? "Sending..." : "Send inquiry"}
        </Button>
      </div>

      <p className="text-xs text-navy/60">
        We typically reply within 1–2 business days. Prefer email? Write us at{" "}
        <a
          className="underline underline-offset-4"
          href="mailto:hello@heavenschoicepopcorn.com"
        >
          hello@heavenschoicepopcorn.com
        </a>
        .
      </p>
    </form>
  );
}
