"use client";

import { useState } from "react";
import Link from "next/link";
import { PM_OPEN, PM_OPENS } from "@/lib/prepare-me";

const navLinks = [
  { label: "Careers", href: "/#careers" },
  { label: "Tools", href: "/tools" },
  { label: "Articles", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

const PM_CHECK_URL = "https://prepare-me-pink.vercel.app/pm";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-sage">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="font-display text-[1.6rem] leading-none tracking-tight text-forest-deep"
          >
            CareerTalks
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="ink-link text-[0.95rem] text-ink-soft hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={PM_CHECK_URL}
              target="_blank"
              rel="noopener"
              className="ml-2 px-4 py-2 text-[0.9rem] font-semibold text-paper bg-forest hover:bg-forest-deep rounded-md transition-colors"
            >
              {PM_OPEN ? "Practise a PM interview" : `PM practice opens ${PM_OPENS}`}
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 -mr-2 text-ink"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-sage py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-base text-ink"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={PM_CHECK_URL}
              target="_blank"
              rel="noopener"
              className="block mt-3 px-4 py-3 text-base font-semibold text-paper bg-forest rounded-md text-center"
            >
              {PM_OPEN ? "Practise a PM interview" : `PM practice opens ${PM_OPENS}`}
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
