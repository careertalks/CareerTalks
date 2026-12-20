import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByCategory } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import NewsletterCTA from "@/components/NewsletterCTA";
import { HandUnderline } from "@/components/HandDrawn";


export const metadata: Metadata = {
  title: "Blog",
  description:
    "Career insights, industry trends, and practical advice for students and young professionals. Read our latest articles on future-proofing your career.",
  keywords: [
    "career blog",
    "career advice",
    "future careers",
    "Gen Z career tips",
    "career planning articles",
  ],
};

export default function BlogPage() {
  const articles = getArticlesByCategory("blog");

  return (
    <>
      {/* Header */}
      <section className="bg-paper border-b border-sage">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-14">
          <h1 className="font-display text-[2.75rem] sm:text-[3.5rem] leading-[1.05] text-forest-deep">
            Articles
          </h1>
          <HandUnderline draw className="mt-2 h-3 w-40 text-marigold" />
          <p className="mt-5 text-lg text-ink-soft max-w-2xl leading-[1.7]">
            Career trends, industry deep dives and practical advice, written in plain language.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 sm:py-16 bg-paper">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {articles.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-ink-soft">
                  {articles.length} articles, newest first
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
                            <h2 className="text-xl font-bold text-gray-900 mb-2">
                Articles coming soon!
              </h2>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                We&apos;re working on insightful career articles. Subscribe below to be the first to read them.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                &larr; Back to Career Paths
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-14 bg-paper border-t border-sage">
        <div className="max-w-2xl mx-auto px-5 sm:px-8">
          <NewsletterCTA />
        </div>
      </section>
    </>
  );
}
