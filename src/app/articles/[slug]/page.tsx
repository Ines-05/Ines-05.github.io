import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles";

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
    title: `${article.title} | Technical Archive`,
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
    <article className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-20 space-y-12">
      {/* Back button */}
      <div>
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Return to archive</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-6 border-b border-zinc-800/80 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-zinc-500 border-b border-zinc-800/40 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-amber-400/90 font-semibold">● ARTICLE</span>
            <span>/</span>
            <time dateTime={article.date}>{article.date}</time>
          </div>
          {article.readTime && <span>{article.readTime}</span>}
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          {article.title}
        </h1>

        {article.excerpt && (
          <p className="text-zinc-300 text-lg sm:text-xl leading-relaxed italic border-l-2 border-amber-400/80 pl-4">
            {article.excerpt}
          </p>
        )}

        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded border border-zinc-800 bg-zinc-900/60 text-zinc-300"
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
      <div className="border-t border-zinc-800/80 pt-10 mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all articles</span>
        </Link>

        <a
          href="#contact"
          className="inline-flex items-center gap-1 text-amber-400 hover:underline"
        >
          <span>Discuss this article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
