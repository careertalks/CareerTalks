"use client";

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
  { label: "Finance & Accounting", href: "/careers/finance-accounting" },
  { label: "Sales", href: "/careers/sales-business-development" },
  { label: "Consulting", href: "/careers/consulting" },
];

const scienceCareers = [
  { label: "BioTech & Pharma", href: "/careers/biotech-pharma" },
  { label: "Clean Tech & Green Energy", href: "/careers/clean-tech" },
  { label: "Healthcare Management", href: "/careers/healthcare-management" },
  { label: "Automotive", href: "/careers/automotive" },
  { label: "Core Engineering", href: "/careers/core-engineering" },
];

const creativeCareers = [
  { label: "Law & Legal", href: "/careers/law-legal" },
  { label: "Fashion Design & Tech", href: "/careers/fashion-design" },
  { label: "Human Resources", href: "/careers/human-resources" },
  { label: "Architecture & Planning", href: "/careers/architecture-planning" },
  { label: "Education & Social Work", href: "/careers/education-social-work" },
  { label: "Creative Arts & Design", href: "/careers/creative-arts" },
  { label: "UX Design", href: "/careers/ux-design" },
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
              Free, plain-spoken guides to 25 careers, for students and for anyone
              thinking about a change.
            </p>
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
