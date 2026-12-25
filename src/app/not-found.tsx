import Link from "next/link";
import type { Metadata } from "next";
import { HandUnderline, HandNote } from "@/components/HandDrawn";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist. Browse our 25 career paths, take a career quiz, or explore interactive tools.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-paper min-h-[60vh] flex items-center px-5 sm:px-8">
      <div className="max-w-6xl w-full mx-auto py-20">
        <h1 className="font-display text-[2.75rem] sm:text-[3.5rem] leading-[1.05] text-forest-deep">
          We couldn&apos;t find that page.
        </h1>
        <HandUnderline draw className="mt-2 h-3 w-40 text-marigold" />
        <HandNote className="mt-3 block text-forest">it happens. here are some ways back</HandNote>
        <p className="mt-5 text-lg text-ink-soft max-w-xl leading-[1.7]">
          It may have moved or been renamed. These are good places to pick up again:
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="px-6 py-3.5 rounded-md bg-forest text-paper font-semibold hover:bg-forest-deep transition-colors"
          >
            Go to the homepage
          </Link>
          <Link href="/#careers" className="ink-link font-semibold text-forest">
            The 25 careers
          </Link>
          <Link href="/tools" className="ink-link font-semibold text-forest">
            Tools
          </Link>
        </div>
      </div>
    </section>
  );
}
