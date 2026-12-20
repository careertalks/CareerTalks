import Link from "next/link";
import Image from "next/image";
import type { ArticleMeta } from "@/lib/articles";
import { careerConfigs } from "@/lib/career-config";
import type { CareerSlug } from "@/lib/career-config";

interface ArticleCardProps {
  article: ArticleMeta;
}

const typeLabels: Record<ArticleMeta["type"], string> = {
  article: "Article",
  guide: "Guide",
  interview: "Interview",
  resource: "Resource",
};

export default function ArticleCard({ article }: ArticleCardProps) {
  const isBlog = article.category === "blog";
  const href = isBlog
    ? `/blog/${article.slug}`
    : `/careers/${article.category}/${article.slug}`;

  const sectionLabel = isBlog
    ? "Blog"
    : careerConfigs[article.category as CareerSlug]?.shortTitle ?? typeLabels[article.type];

  return (
    <Link
      href={href}
      className="group flex flex-col rounded-lg overflow-hidden bg-white border border-sage hover:border-forest transition-colors"
    >
      {article.image && (
        <div className="relative h-44 overflow-hidden border-b border-sage">
          <Image
            src={article.image}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <p className="text-sm font-semibold text-forest">{sectionLabel}</p>
        <h3 className="mt-2 font-display text-[1.45rem] leading-[1.2] text-ink group-hover:text-forest-deep">
          <span className="ink-link">{article.title}</span>
        </h3>
        <p className="mt-3 text-ink-soft leading-relaxed line-clamp-3">{article.description}</p>
        <p className="mt-auto pt-5 text-sm text-ink-soft">
          {typeLabels[article.type]}, {article.readTime}
        </p>
      </div>
    </Link>
  );
}
