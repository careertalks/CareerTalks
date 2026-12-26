import Link from "next/link";
import Image from "next/image";
import { careerArt } from "@/lib/career-art";
import { HandNote, HandUnderline } from "@/components/HandDrawn";
import type { CareerSlug } from "@/lib/career-config";
import { careerConfigs, clusterConfigs, getClusterForCareer } from "@/lib/career-config";

/** The opening of every career page: name, description, salary, starting roles and the drawing. */
export default function CareerHero({ career: careerSlug }: { career: CareerSlug }) {
  const career = careerConfigs[careerSlug];
  const cluster = getClusterForCareer(careerSlug);
  const art = careerArt[careerSlug];

  return (
    <section className="bg-paper border-b border-sage overflow-x-clip">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 pt-10 pb-10">
        <nav className="flex items-center gap-2 text-sm text-ink-soft mb-6" aria-label="Breadcrumb">
          <Link href="/" className="ink-link hover:text-ink">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/#careers" className="ink-link hover:text-ink">Careers</Link>
          <span aria-hidden>/</span>
          <span className="text-ink">{career.shortTitle}</span>
        </nav>

        <div className={art ? "grid gap-8 md:grid-cols-[1fr_minmax(0,400px)] md:items-center" : ""}>
        <div>
        <p className="text-sm font-semibold flex items-center gap-2" style={{ color: cluster.accent }}>
          <span className="w-2 h-2 rounded-full" style={{ background: cluster.accent }} aria-hidden />
          {clusterConfigs[career.cluster].title}
        </p>
        <h1 className="mt-2 font-display text-[2.5rem] sm:text-[3.25rem] leading-[1.08] tracking-[-0.01em] text-forest-deep">
          {career.title}
        </h1>
        <HandUnderline draw className="mt-1 h-3 w-40 text-marigold" />
        <p className="mt-4 text-lg text-ink-soft max-w-[600px] leading-[1.7]">
          {career.description}
        </p>

        <dl className="mt-7 grid sm:grid-cols-[auto_1fr] gap-x-10 gap-y-4 border-t border-sage pt-5 max-w-[720px]">
          <div>
            <dt className="text-sm text-ink-soft">{career.stats.salaryLabel ?? "Typical salary (US figure)"}</dt>
            <dd className="mt-0.5 font-semibold text-ink">{career.stats.avgSalary} a year</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-soft">Common starting roles</dt>
            <dd className="mt-0.5 font-semibold text-ink">{career.stats.topRoles.join(", ")}</dd>
            <dd><HandNote className="text-forest text-[1.2rem]">where most people begin</HandNote></dd>
          </div>
        </dl>
        </div>
        {art && (
          <div className="relative">
          {/* A soft wash of the career group's colour, like watercolour bleeding past the drawing. */}
          <div
            aria-hidden
            className="hero-wash"
            style={{ "--wash": cluster.accentLight } as React.CSSProperties}
          />
          <div className="hero-art relative aspect-[4/3]">
            <Image
              src={art.src}
              alt={art.alt}
              width={1200}
              height={900}
              priority
              sizes="(min-width: 768px) 400px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
