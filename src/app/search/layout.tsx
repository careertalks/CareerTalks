import type { Metadata } from "next";
import { shareCard } from "@/lib/share";

export const metadata: Metadata = {
  alternates: { canonical: "/search" },
  openGraph: shareCard("/search", "Search", "Search CareerTalks for career guides, salary data, skill roadmaps, and articles across 25 career paths."),
  title: "Search",
  description:
    "Search CareerTalks for career guides, salary data, skill roadmaps, and articles across 25 career paths.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
