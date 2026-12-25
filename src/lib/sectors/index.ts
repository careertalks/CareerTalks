import type { CareerSlug } from "@/lib/career-config";
import { AI_DATA_SECTOR } from "./ai-data";
import { BUSINESS_SECTOR } from "./business";
import { FINTECH_SECTOR } from "./fintech";
import { HR_SECTOR } from "./hr";
import { MARKETING_SECTOR } from "./marketing";
import { PM_SECTOR } from "./pm";
import { SOFTWARE_SECTOR } from "./software";
import type { Sector } from "./types";

/** Careers on the four-tab page. Add a sector here to move its career page and its articles over. */
export const sectors: Partial<Record<CareerSlug, Sector>> = {
  "product-management": PM_SECTOR,
  fintech: FINTECH_SECTOR,
  "software-development": SOFTWARE_SECTOR,
  "ai-data-science": AI_DATA_SECTOR,
  "digital-marketing": MARKETING_SECTOR,
  "human-resources": HR_SECTOR,
  "business-entrepreneurship": BUSINESS_SECTOR,
};
