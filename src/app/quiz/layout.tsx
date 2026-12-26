import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/quiz" },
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
