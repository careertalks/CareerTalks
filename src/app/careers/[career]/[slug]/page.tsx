import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { careerArt } from "@/lib/career-art";
import { HandArrow, HandNote, HandUnderline } from "@/components/HandDrawn";
import type { Metadata } from "next";
import { getArticleBySlug, getArticlesByCategory } from "@/lib/articles";
import { careerConfigs, clusterConfigs } from "@/lib/career-config";
import type { CareerSlug } from "@/lib/career-config";
import NewsletterCTA from "@/components/NewsletterCTA";
import ShareButton from "@/components/ShareButton";

import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import RelatedArticles from "@/components/RelatedArticles";
import ArticleEnd from "@/components/sector/ArticleEnd";
import { sectors } from "@/lib/sectors";

export async function generateStaticParams() {
  const params: { career: string; slug: string }[] = [];

  for (const careerSlug of Object.keys(careerConfigs)) {
    const articles = getArticlesByCategory(careerSlug as CareerSlug);
    for (const article of articles) {
      params.push({ career: careerSlug, slug: article.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ career: string; slug: string }>;
}): Promise<Metadata> {
  const { career, slug } = await params;
  const article = await getArticleBySlug(career as CareerSlug, slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    keywords: article.tags,
    alternates: {
      canonical: `https://careertalks.space/careers/${career}/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.date,
      url: `https://careertalks.space/careers/${career}/${slug}`,
      ...(careerArt[career as CareerSlug] && {
        images: [
          {
            url: `https://careertalks.space${careerArt[career as CareerSlug]!.src}`,
            width: 1200,
            height: 900,
            alt: careerArt[career as CareerSlug]!.alt,
          },
        ],
      }),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ career: string; slug: string }>;
}) {
  const { career, slug } = await params;
  const careerConfig = careerConfigs[career as CareerSlug];

  if (!careerConfig) notFound();

  const article = await getArticleBySlug(career as CareerSlug, slug);
  if (!article) notFound();

  const cluster = clusterConfigs[careerConfig.cluster];
  const sector = sectors[career as CareerSlug];
  const articleUrl = `https://careertalks.space/careers/${career}/${slug}`;
  const art = careerArt[career as CareerSlug];

  return (
    <>
      <ArticleJsonLd
        title={article.title}
        description={article.description}
        url={articleUrl}
        datePublished={article.date}
        image={art ? `https://careertalks.space${art.src}` : undefined}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: careerConfig.title, href: `/careers/${career}` },
          { name: article.title, href: `/careers/${career}/${slug}` },
        ]}
      />

      <article className="bg-paper">
        {/* Article Header */}
        <header className="max-w-[720px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8 border-b border-sage">
          <nav className="flex items-center gap-2 text-sm text-ink-soft mb-8" aria-label="Breadcrumb">
            <Link href="/" className="ink-link hover:text-ink">Home</Link>
            <span aria-hidden>/</span>
            <Link href={`/careers/${career}`} className="ink-link hover:text-ink">
              {careerConfig.shortTitle}
            </Link>
          </nav>

          <p className="text-sm font-semibold flex items-center gap-2" style={{ color: cluster.accent }}>
            <span className="w-2 h-2 rounded-full" style={{ background: cluster.accent }} aria-hidden />
            {careerConfig.shortTitle}
          </p>

          <h1 className="mt-3 font-display text-[2.3rem] sm:text-[2.9rem] leading-[1.1] tracking-[-0.01em] text-forest-deep">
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

          {art && (
            <div className="mt-8 overflow-hidden rounded-lg border border-sage bg-sage-light aspect-[16/9]">
              <Image
                src={art.src}
                alt={art.alt}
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

          {article.tags.length > 0 && (
            <p className="mt-12 pt-6 border-t border-sage text-sm text-ink-soft">
              Topics: {article.tags.join(", ")}
            </p>
          )}
        </div>
      </article>

      {sector ? (
        <ArticleEnd sector={sector} />
      ) : (
        <>
          {/* Related Articles */}
          <RelatedArticles career={career as CareerSlug} currentSlug={slug} />

          {/* Newsletter CTA */}
          <section className="py-14 bg-paper">
            <div className="max-w-[720px] mx-auto px-5 sm:px-8">
              <NewsletterCTA careerSlug={career as CareerSlug} />
            </div>
          </section>
        </>
      )}
    </>
  );
}
