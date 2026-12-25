import type { CareerSlug } from "@/lib/career-config";
import { AI_DATA_SECTOR } from "./ai-data";
import { BUSINESS_SECTOR } from "./business";
import { CONSULTING_SECTOR } from "./consulting";
import { ENGINEERING_SECTOR } from "./engineering";
import { FINANCE_SECTOR } from "./finance";
import { FINTECH_SECTOR } from "./fintech";
import { HEALTHCARE_SECTOR } from "./healthcare";
import { HR_SECTOR } from "./hr";
import { LAW_SECTOR } from "./law";
import { MARKETING_SECTOR } from "./marketing";
import { PM_SECTOR } from "./pm";
import { RETAIL_SECTOR } from "./retail";
import { SALES_SECTOR } from "./sales";
import { SOFTWARE_SECTOR } from "./software";
import type { Sector } from "./types";
import { UX_SECTOR } from "./ux";

/** Careers on the four-tab page. Add a sector here to move its career page and its articles over. */
export const sectors: Partial<Record<CareerSlug, Sector>> = {
  "product-management": PM_SECTOR,
  fintech: FINTECH_SECTOR,
  "software-development": SOFTWARE_SECTOR,
  "ai-data-science": AI_DATA_SECTOR,
  "digital-marketing": MARKETING_SECTOR,
  "human-resources": HR_SECTOR,
  "business-entrepreneurship": BUSINESS_SECTOR,
  "healthcare-management": HEALTHCARE_SECTOR,
  "law-legal": LAW_SECTOR,
  "retail-logistics": RETAIL_SECTOR,
  "finance-accounting": FINANCE_SECTOR,
  "sales-business-development": SALES_SECTOR,
  consulting: CONSULTING_SECTOR,
  "core-engineering": ENGINEERING_SECTOR,
  "ux-design": UX_SECTOR,
};
