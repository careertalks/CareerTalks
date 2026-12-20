"use client";

import { useState } from "react";
import Link from "next/link";

const techCareers = [
  { label: "AI & Data Science", href: "/careers/ai-data-science" },
  { label: "Software Development", href: "/careers/software-development" },
  { label: "FinTech", href: "/careers/fintech" },
  { label: "Telecommunications", href: "/careers/telecommunications" },
  { label: "Product Management", href: "/careers/product-management" },
];

const businessCareers = [
  { label: "Business & Startups", href: "/careers/business-entrepreneurship" },
  { label: "Digital Marketing", href: "/careers/digital-marketing" },
  { label: "Retail & Logistics", href: "/careers/retail-logistics" },
  { label: "Real Estate", href: "/careers/real-estate" },
  { label: "Hospitality", href: "/careers/hospitality-management" },
];

const scienceCareers = [
  { label: "BioTech & Pharma", href: "/careers/biotech-pharma" },
  { label: "Clean Tech & Green Energy", href: "/careers/clean-tech" },
  { label: "Healthcare Management", href: "/careers/healthcare-management" },
  { label: "Automotive", href: "/careers/automotive" },
];

const creativeCareers = [
  { label: "Law & Legal", href: "/careers/law-legal" },
  { label: "Fashion Design & Tech", href: "/careers/fashion-design" },
  { label: "Human Resources", href: "/careers/human-resources" },
  { label: "Architecture & Planning", href: "/careers/architecture-planning" },
  { label: "Education & Social Work", href: "/careers/education-social-work" },
  { label: "Creative Arts & Design", href: "/careers/creative-arts" },
];

const resources = [
  { label: "Tools & Games", href: "/tools" },
  { label: "Career Assessment", href: "/assessment" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok || res.status === 409) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const columns = [
    { title: "Tech & Data", items: techCareers },
    { title: "Business", items: businessCareers },
    { title: "Science & Health", items: scienceCareers },
    { title: "People & Creative", items: creativeCareers },
    { title: "CareerTalks", items: resources },
  ];

  return (
    <footer className="bg-forest-deep text-sage">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 pb-12 border-b border-white/10">
          <div className="max-w-md">
            <Link href="/" className="font-display text-3xl text-paper">
              CareerTalks
            </Link>
            <p className="mt-4 leading-relaxed text-sage/80">
              Free, plain-spoken guides to 20 careers, for students and for anyone
              thinking about a change.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[360px]">
            <p className="font-semibold text-paper mb-3">Career notes, by email</p>
            {status === "success" ? (
              <p className="text-marigold">You\u2019re subscribed. Check your inbox to confirm.</p>
            ) : (
              <>
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <label htmlFor="footer-email" className="sr-only">Email address</label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    disabled={status === "loading"}
                    className="flex-1 min-w-0 px-3.5 py-2.5 bg-white/5 border border-white/15 rounded-md text-paper placeholder:text-sage/50 focus:outline-none focus:border-marigold disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="px-4 py-2.5 font-semibold text-forest-deep bg-marigold hover:bg-marigold-soft rounded-md transition-colors whitespace-nowrap disabled:opacity-60"
                  >
                    {status === "loading" ? "Subscribing" : "Subscribe"}
                  </button>
                </form>
                {status === "error" && errorMsg && (
                  <p className="text-sm text-red-300 mt-2">{errorMsg}</p>
                )}
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 pt-12">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-paper mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="ink-link text-sm text-sage/75 hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-sage/60">
          <p>&copy; {new Date().getFullYear()} CareerTalks</p>
          <a href="mailto:hello@careertalks.space" className="ink-link hover:text-paper">
            hello@careertalks.space
          </a>
        </div>
      </div>
    </footer>
  );
}
