import type { Metadata } from "next";
import { shareCard } from "@/lib/share";

export const metadata: Metadata = {
  alternates: { canonical: "/salary-calculator" },
  openGraph: shareCard("/salary-calculator", "Salary Calculator", "Project your 10-year salary growth across 25 careers. Compare earnings, see career level progression, and plan your financial future."),
  title: "Salary Calculator",
  description:
    "Project your 10-year salary growth across 25 careers. Compare earnings, see career level progression, and plan your financial future.",
  keywords: [
    "salary calculator",
    "career salary comparison",
    "10 year salary projection",
    "salary by career India",
    "salary growth calculator",
  ],
};

export default function SalaryCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
