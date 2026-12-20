import type { CareerSlug } from "@/lib/career-config";

/**
 * Hand-drawn illustrations of each career, shown on assessment results.
 * Files live in /public/images/careers/. A career without one simply shows no picture.
 */
export const careerArt: Partial<Record<CareerSlug, { src: string; alt: string }>> = {};
