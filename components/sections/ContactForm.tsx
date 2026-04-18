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

export const inquiryCategories = [
  { value: "general", label: "General inquiry" },
  { value: "event", label: "Event inquiry" },
  { value: "fundraiser", label: "Fundraiser inquiry" },
  { value: "product", label: "Product question" },
  { value: "wholesale", label: "Wholesale inquiry" },
];

interface ContactFormProps {
  defaultCategory?: string;
}

export function ContactForm({ defaultCategory = "general" }: ContactFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // TODO: wire to real handler (Resend, Formspree, API route, etc.)
    await new Promise((r) => setTimeout(r, 500));
    router.push("/thank-you/contact");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-phone">Phone (optional)</Label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-category">Reason for reaching out</Label>
          <Select name="category" defaultValue={defaultCategory}>
            <SelectTrigger id="contact-category">
              <SelectValue placeholder="Select one" />
            </SelectTrigger>
            <SelectContent>
              {inquiryCategories.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          placeholder="Tell us what's on your mind..."
        />
      </div>

      <div className="pt-2">
        <Button type="submit" size="lg" variant="gold" disabled={submitting}>
          {submitting ? "Sending..." : "Send message"}
        </Button>
      </div>
    </form>
  );
}
