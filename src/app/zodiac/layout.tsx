import type { Metadata } from "next";
import { shareCard } from "@/lib/share";

export const metadata: Metadata = {
  alternates: { canonical: "/zodiac" },
  openGraph: shareCard("/zodiac", "Zodiac Career Match", "Discover career paths aligned with your zodiac sign. A fun, free tool that matches your astrological traits to real career opportunities."),
  title: "Zodiac Career Match",
  description:
    "Discover career paths aligned with your zodiac sign. A fun, free tool that matches your astrological traits to real career opportunities.",
  keywords: [
    "zodiac career match",
    "career by zodiac sign",
    "astrology career guide",
    "zodiac job match",
  ],
};

export default function ZodiacLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
