import type { NextConfig } from "next";

// Articles taken down for now (see content-paused/README.md). Temporary, so an honest version can reuse the address.
const pausedStories = [
  "ai-data-science/breaking-into-ai-data-science",
  "architecture-planning/breaking-into-architecture-planning",
  "automotive/breaking-into-automotive",
  "biotech-pharma/breaking-into-biotech-pharma",
  "business-entrepreneurship/breaking-into-business-entrepreneurship",
  "clean-tech/breaking-into-clean-tech",
  "creative-arts/breaking-into-creative-arts",
  "digital-marketing/breaking-into-digital-marketing",
  "education-social-work/breaking-into-education-social-work",
  "fashion-design/breaking-into-fashion-design",
  "fintech/breaking-into-fintech",
  "healthcare-management/breaking-into-healthcare-management",
  "hospitality-management/breaking-into-hospitality-management",
  "human-resources/breaking-into-hr",
  "law-legal/breaking-into-law-legal",
  "real-estate/breaking-into-real-estate",
  "retail-logistics/breaking-into-retail-logistics",
  "software-development/breaking-into-software-development",
  "telecommunications/breaking-into-telecommunications",
];

const nextConfig: NextConfig = {
  // Explicitly disable trailing slashes — prevents 308 redirect chains
  // that Google flags as "Page with redirect" in GSC.
  trailingSlash: false,

  async redirects() {
    return [
      // Note: www-to-non-www redirect is handled in Vercel domain settings
      // Fix stale URLs found in GSC
      {
        source: "/retail",
        destination: "/careers/retail-logistics",
        permanent: true,
      },
      {
        source: "/fintech",
        destination: "/careers/fintech",
        permanent: true,
      },
      // Catch common misspellings and old URL patterns
      {
        source: "/career/:path*",
        destination: "/careers/:path*",
        permanent: true,
      },
      {
        source: "/compare",
        destination: "/career-explorer",
        permanent: true,
      },
      ...pausedStories.map((article) => ({
        source: `/careers/${article}`,
        destination: `/careers/${article.split("/")[0]}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
