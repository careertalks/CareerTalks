"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { getPromoTargets, buildUtmUrl } from "@/lib/ecosystem-config";

// Pages with their own Prepare Me button: a second yellow button would compete with it.
const HIDDEN_ON = ["/careers/product-management", "/careers/fintech", "/careers/software-development", "/careers/ai-data-science", "/careers/digital-marketing", "/careers/human-resources", "/careers/business-entrepreneurship", "/careers/healthcare-management", "/careers/law-legal", "/careers/retail-logistics", "/careers/finance-accounting", "/careers/sales-business-development", "/careers/consulting", "/careers/core-engineering", "/careers/ux-design", "/careers/clean-tech", "/careers/telecommunications", "/careers/biotech-pharma", "/careers/automotive", "/careers/real-estate", "/careers/fashion-design", "/careers/architecture-planning", "/careers/hospitality-management", "/careers/education-social-work", "/careers/creative-arts"]; // four-tab career pages and their articles
const isHidden = (path: string) => HIDDEN_ON.some((p) => path === p || path.startsWith(`${p}/`));

export default function FloatingPromoBar() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const targets = getPromoTargets();

  useEffect(() => {
    const wasDismissed = sessionStorage.getItem("promo-bar-dismissed");
    if (wasDismissed) return;

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setDismissed(false);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (targets.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % targets.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [targets.length]);

  const visible = !dismissed && targets.length > 0 && !isHidden(pathname);

  // While the bar shows, leave room for it at the bottom of the page, so it never covers the last thing on it.
  useEffect(() => {
    if (!visible) return;
    document.body.style.paddingBottom = "56px";
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [visible]);

  if (!visible) return null;

  const project = targets[currentIndex];

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("promo-bar-dismissed", "true");
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
      <div className="bg-forest-deep border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-center gap-3">
          <span className="text-sm text-sage hidden sm:inline">
            {project.tagline}
          </span>
          <span className="text-sm text-sage sm:hidden">
            {project.name}
          </span>
          <a
            href={buildUtmUrl(project.url, "floating_bar")}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-marigold hover:bg-marigold-soft text-forest-deep text-sm font-semibold px-3.5 py-1.5 rounded-md transition-colors whitespace-nowrap"
          >
            {project.ctaLabel}
          </a>
          <button
            onClick={handleDismiss}
            className="text-sage/60 hover:text-paper transition-colors p-1 flex-shrink-0 ml-1"
            aria-label="Dismiss"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {targets.length > 1 && (
            <div className="flex gap-1 ml-1">
              {targets.map((_, i) => (
                <span
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    i === currentIndex ? "bg-marigold" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
