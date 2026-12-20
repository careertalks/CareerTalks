import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { careerArt } from "@/lib/career-art";
import { HandArrow, HandNote, HandUnderline } from "@/components/HandDrawn";
import type { Metadata } from "next";
import { getArticleBySlug, getArticlesByCategory } from "@/lib/articles";
import NewsletterCTA from "@/components/NewsletterCTA";
import ShareButton from "@/components/ShareButton";

import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  const articles = getArticlesByCategory("blog");
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug("blog", slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    keywords: article.tags,
    alternates: {
      canonical: `https://careertalks.space/blog/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.date,
      url: `https://careertalks.space/blog/${slug}`,
      ...(article.image && {
        images: [{ url: `https://careertalks.space${article.image}`, width: 1200, height: 900 }],
      }),
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug("blog", slug);

  if (!article) notFound();

  const articleUrl = `https://careertalks.space/blog/${slug}`;
  const imageAlt =
    Object.values(careerArt).find((a) => a?.src === article.image)?.alt ?? "";

  return (
    <>
      <ArticleJsonLd
        title={article.title}
        description={article.description}
        url={articleUrl}
        datePublished={article.date}
        image={article.image ? `https://careertalks.space${article.image}` : undefined}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: article.title, href: `/blog/${slug}` },
        ]}
      />

      <article className="bg-paper">
        <header className="max-w-[720px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8 border-b border-sage">
          <nav className="flex items-center gap-2 text-sm text-ink-soft mb-8" aria-label="Breadcrumb">
            <Link href="/" className="ink-link hover:text-ink">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="ink-link hover:text-ink">Articles</Link>
          </nav>

          <h1 className="font-display text-[2.3rem] sm:text-[2.9rem] leading-[1.1] tracking-[-0.01em] text-forest-deep">
            {article.title}
          </h1>
          <HandUnderline draw className="mt-2 h-3 w-36 text-marigold" />

          <p className="mt-5 text-xl text-ink-soft leading-[1.6]">{article.description}</p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-ink-soft">
              {article.readTime}, published{" "}
              {new Date(article.date).toLocaleDateString("en-GB", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <ShareButton
              title={article.title}
              description={article.description}
              url={articleUrl}
            />
          </div>

          {article.image && (
            <div className="mt-8 overflow-hidden rounded-lg border border-sage bg-sage-light aspect-[16/9]">
              <Image
                src={article.image}
                alt={imageAlt}
                width={1200}
                height={900}
                priority
                sizes="(min-width: 720px) 656px, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </header>

        {/* Article Content */}
        <div className="max-w-[720px] mx-auto px-5 sm:px-8 pt-10 pb-14">
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />
        </div>
      </article>

      {/* Newsletter CTA */}
      <section className="py-14 bg-paper border-t border-sage">
        <div className="max-w-[720px] mx-auto px-5 sm:px-8">
          <NewsletterCTA />
        </div>
      </section>
    </>
  );
}
