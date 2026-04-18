import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl text-navy md:text-5xl">
        This bag of popcorn doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-md text-navy/70">
        The page you&apos;re looking for isn&apos;t here — but we have plenty
        of fresh flavors ready for you.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild variant="gold">
          <Link href="/shop">Shop flavors</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </main>
  );
}
