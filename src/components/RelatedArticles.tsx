import Link from "next/link";
import { HandArrow, HandNote, HandUnderline } from "@/components/HandDrawn";
import { getArticlesByCategory } from "@/lib/articles";
import type { CareerSlug } from "@/lib/career-config";
import { careerConfigs, clusterConfigs } from "@/lib/career-config";

interface RelatedArticlesProps {
  career: CareerSlug;
  currentSlug: string;
}

export default function RelatedArticles({
  career,
  currentSlug,
}: RelatedArticlesProps) {
  const articles = getArticlesByCategory(career);
  const related = articles
    .filter((a) => a.slug !== currentSlug)
    .slice(0, 3);

  if (related.length === 0) return null;

  const config = careerConfigs[career];
  const cluster = clusterConfigs[config.cluster];

  return (
    <section className="py-14 border-t border-sage bg-sage-light">
      <div className="max-w-[720px] mx-auto px-5 sm:px-8">
        <HandNote className="text-forest block">read next</HandNote>
        <h2 className="font-display text-2xl text-forest-deep mb-5">
          More in {config.shortTitle}
        </h2>
        <ul className="border-t border-sage">
          {related.map((article) => (
            <li key={article.slug} className="border-b border-sage">
              <Link
                href={`/careers/${career}/${article.slug}`}
                className="group flex items-baseline justify-between gap-6 py-4"
              >
                <span className="ink-link font-semibold text-ink group-hover:text-forest-deep">
                  {article.title}
                </span>
                <span className="text-sm text-ink-soft whitespace-nowrap">{article.readTime}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={`/careers/${career}`}
          className="inline-block mt-6 ink-link font-semibold text-forest"
        >
          All {config.shortTitle} guides
        </Link>
      </div>
    </section>
  );
}
