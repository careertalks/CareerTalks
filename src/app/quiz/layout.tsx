import type { Metadata } from "next";
import { shareCard } from "@/lib/share";

export const metadata: Metadata = {
  alternates: { canonical: "/quiz" },
  openGraph: shareCard("/quiz", "Career Quiz", "Seven questions about what you enjoy. Get one career to start with, the reasons from your own answers, what the work is really like, and something to try this week. Free, no sign-up."),
  title: "Career Quiz",
  description:
    "Seven questions about what you enjoy. Get one career to start with, the reasons from your own answers, what the work is really like, and something to try this week. Free, no sign-up.",
  keywords: [
    "career quiz",
    "career interest quiz",
    "what career is right for me",
    "free career quiz for students",
  ],
};

export default function QuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
