import type { Metadata } from "next";
import { shareCard } from "@/lib/share";

export const metadata: Metadata = {
  alternates: { canonical: "/career-explorer" },
  openGraph: shareCard("/career-explorer", "Career Explorer", "Filter and compare 25 careers by salary, growth rate, demand, and skills. Use side-by-side comparison to find the career path that fits you best."),
  title: "Career Explorer",
  description:
    "Filter and compare 25 careers by salary, growth rate, demand, and skills. Use side-by-side comparison to find the career path that fits you best.",
  keywords: [
    "career explorer",
    "compare careers",
    "career comparison tool",
    "career salary comparison",
  ],
};

export default function CareerExplorerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
