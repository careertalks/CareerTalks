import type { CareerSlug } from "@/lib/career-config";
import { FINTECH_SECTOR } from "./fintech";
import { PM_SECTOR } from "./pm";
import type { Sector } from "./types";

/** Careers on the four-tab page. Add a sector here to move its career page and its articles over. */
export const sectors: Partial<Record<CareerSlug, Sector>> = { "product-management": PM_SECTOR, fintech: FINTECH_SECTOR };
