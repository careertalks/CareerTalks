import type { CareerSlug } from "@/lib/career-config";

/**
 * Hand-drawn illustrations of each career, shown on career pages and assessment results.
 * Files live in /public/images/careers/. A career without one simply shows no picture.
 */
export const careerArt: Partial<Record<CareerSlug, { src: string; alt: string }>> = {
  "ai-data-science": {
    src: "/images/careers/ai-data-science.webp",
    alt: "A data analyst points at a chart on her screen while a colleague leans in to look.",
  },
  "software-development": {
    src: "/images/careers/software-development.webp",
    alt: "Two developers at a shared desk: one sketches a flow on a small whiteboard while the other types.",
  },
  telecommunications: {
    src: "/images/careers/telecommunications.webp",
    alt: "An engineer in a hard hat checks a tablet at the foot of a mobile tower while a technician points up at the antennas.",
  },
  "business-entrepreneurship": {
    src: "/images/careers/business-entrepreneurship.webp",
    alt: "Two young founders pack their first orders into boxes in a small office, one checking a laptop.",
  },
  "retail-logistics": {
    src: "/images/careers/retail-logistics.webp",
    alt: "A warehouse supervisor walks between tall shelves of boxes, talking with a worker pushing a trolley of parcels.",
  },
  "digital-marketing": {
    src: "/images/careers/digital-marketing.webp",
    alt: "A marketer films a handmade pot with a phone and ring light while a colleague checks the numbers on a laptop.",
  },
  "real-estate": {
    src: "/images/careers/real-estate.webp",
    alt: "A property consultant shows a young family around an empty, sunlit flat, pointing towards the balcony.",
  },
  "hospitality-management": {
    src: "/images/careers/hospitality-management.webp",
    alt: "A hotel manager welcomes arriving guests with luggage while a colleague at the front desk hands over a key card.",
  },
  "clean-tech": {
    src: "/images/careers/clean-tech.webp",
    alt: "Two engineers inspect rows of solar panels on a city rooftop, one writing on a clipboard.",
  },
  "healthcare-management": {
    src: "/images/careers/healthcare-management.webp",
    alt: "At a hospital reception desk, an administrator with a clipboard talks with a nurse while patients wait nearby.",
  },
  automotive: {
    src: "/images/careers/automotive.webp",
    alt: "An engineer with a laptop tests an electric scooter on a workshop stand while a technician connects a cable.",
  },
  "law-legal": {
    src: "/images/careers/law-legal.webp",
    alt: "A young lawyer in a dark suit goes through a document with a worried client, shelves of law books behind them.",
  },
  "fashion-design": {
    src: "/images/careers/fashion-design.webp",
    alt: "A fashion designer pins fabric on a dress form while a tailor works at a sewing machine nearby.",
  },
  "human-resources": {
    src: "/images/careers/human-resources.webp",
    alt: "An HR manager listens with a smile as a young candidate talks at a small round table, his resume between them.",
  },
  "architecture-planning": {
    src: "/images/careers/architecture-planning.webp",
    alt: "Two architects lean over a drawing table as one places a tiny tree on a white model of a building.",
  },
  "education-social-work": {
    src: "/images/careers/education-social-work.webp",
    alt: "A teacher reads a picture book with a small group of children sitting on a mat in a bright classroom.",
  },
  "creative-arts": {
    src: "/images/careers/creative-arts.webp",
    alt: "An illustrator draws on a tablet at a desk by an open window, artwork pinned on the wall and a cup of tea beside her.",
  },
  fintech: {
    src: "/images/careers/fintech.webp",
    alt: "A young man shows a shopkeeper how to take payments by scanning a code on his phone, across her shop counter.",
  },
  "biotech-pharma": {
    src: "/images/careers/biotech-pharma.webp",
    alt: "A young scientist pipettes samples into test tubes beside a microscope while a senior colleague takes notes.",
  },
  "product-management": {
    src: "/images/careers/product-management.webp",
    alt: "A product manager talks through app sketches on a wall of sticky notes with a designer and an engineer at the table.",
  },
  "sales-business-development": {
    src: "/images/careers/sales-business-development.webp",
    alt: "A saleswoman shows a shop owner something on her tablet across the counter while he listens, arms crossed.",
  },
  "ux-design": {
    src: "/images/careers/ux-design.webp",
    alt: "A UX designer takes notes while an older woman tries an app on her phone, paper screen sketches on the table between them.",
  },
  "finance-accounting": {
    src: "/images/careers/finance-accounting.webp",
    alt: "An audit associate ticks through a folder of invoices while an older colleague leans in and points at a page.",
  },
  consulting: {
    src: "/images/careers/consulting.webp",
    alt: "A consultant sketches a tree of boxes on a whiteboard while two colleagues think it through over laptops and sticky notes.",
  },
  "core-engineering": {
    src: "/images/careers/core-engineering.webp",
    alt: "On a factory floor, a young engineer measures a machine part while an older technician points at the drawing he holds.",
  },
};
