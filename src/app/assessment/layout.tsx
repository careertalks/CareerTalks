import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/assessment" },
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
