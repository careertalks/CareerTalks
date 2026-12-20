import Image from "next/image";
import { careerArt } from "@/lib/career-art";
import type { CareerSlug } from "@/lib/career-config";

/**
 * A career's illustration, cropped to fill the box given by `className`
 * (set its height and width, or width plus an aspect ratio). Used in the tools
 * wherever a career used to be shown as an emoji. Decorative by default because
 * the career's name sits beside it; pass `describe` where the picture stands alone.
 */
export default function CareerPicture({
  slug,
  className = "",
  sizes = "80px",
  describe = false,
  priority = false,
  framed = true,
}: {
  slug: CareerSlug | string;
  className?: string;
  sizes?: string;
  describe?: boolean;
  priority?: boolean;
  /** false drops the rounded border, for a picture that bleeds to a card's edges */
  framed?: boolean;
}) {
  const art = careerArt[slug as CareerSlug];
  if (!art) return null;
  return (
    <span
      className={`block shrink-0 overflow-hidden bg-sage-light ${framed ? "rounded-md border border-sage" : ""} ${className}`}
    >
      <Image
        src={art.src}
        alt={describe ? art.alt : ""}
        width={1200}
        height={900}
        sizes={sizes}
        priority={priority}
        className="h-full w-full object-cover"
      />
    </span>
  );
}
