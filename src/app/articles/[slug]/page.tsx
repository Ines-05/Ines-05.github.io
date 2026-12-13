import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles";
import { ReadingProgress } from "@/components/ReadingProgress";

export async function generateStaticParams() {
  const slugs = getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.title} | Ines Tchekpo`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-12">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 eyebrow text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Return to archive</span>
        </Link>
        <ReadingProgress />
      </div>

      {/* Article Header */}
      <header className="space-y-6 hairline-b pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 eyebrow hairline-b pb-4 text-[var(--color-subtle)]">
          <div className="flex items-center gap-2">
            <span className="text-[var(--color-accent)] font-semibold">● ARTICLE</span>
            <span>/</span>
            <time dateTime={article.date}>{article.date}</time>
          </div>
          {article.readTime && <span>{article.readTime}</span>}
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[var(--color-text)] leading-tight">
          {article.title}
        </h1>

        {article.excerpt && (
          <p className="text-[var(--color-muted)] text-lg sm:text-xl leading-relaxed italic border-l-2 border-[var(--color-accent)] pl-4">
            {article.excerpt}
          </p>
        )}

        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] text-[var(--color-muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Article Content Rendered from Markdown */}
      <div
        className="prose max-w-none pt-4"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />

      {/* Article Colophon / Bottom Bar */}
      <div className="hairline-t pt-10 mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 eyebrow">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all articles</span>
        </Link>

        <a
          href="#contact"
          className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:underline"
        >
          <span>Discuss this article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
