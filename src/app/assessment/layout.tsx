import type { Metadata } from "next";
import { shareCard } from "@/lib/share";

export const metadata: Metadata = {
  alternates: { canonical: "/assessment" },
  openGraph: shareCard("/assessment", "Career Assessment", "A free 18-question career assessment. Get a portrait of how you like to work, three careers that fit with the reasons, and a 7-day plan to test your best fit. No sign-up."),
  title: "Career Assessment",
  description:
    "A free 18-question career assessment. Get a portrait of how you like to work, three careers that fit with the reasons, and a 7-day plan to test your best fit. No sign-up.",
  keywords: [
    "career assessment",
    "career test",
    "personality career match",
    "free career quiz",
    "career aptitude test",
  ],
};

export default function AssessmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
