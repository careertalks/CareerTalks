import type { Metadata } from "next";
import { shareCard } from "@/lib/share";

export const metadata: Metadata = {
  alternates: { canonical: "/day-in-life" },
  openGraph: shareCard("/day-in-life", "Day in the Life", "Experience a day in the life of professionals across 11 careers. Make real workplace decisions and discover which career personality matches yours."),
  title: "Day in the Life",
  description:
    "Experience a day in the life of professionals across 11 careers. Make real workplace decisions and discover which career personality matches yours.",
  keywords: [
    "day in the life",
    "career simulator",
    "what is it like to work as",
    "career day simulation",
  ],
};

export default function DayInLifeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
