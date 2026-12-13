import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArticleMetadata } from "@/lib/articles";

export function ArticleCard({ article, index }: { article: ArticleMetadata; index?: number }) {
  const formattedIndex = index !== undefined ? String(index + 1).padStart(2, "0") : undefined;

  return (
    <article
      data-cursor="Read"
      className="group relative border border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] p-6 sm:p-8 rounded-2xl flex flex-col justify-between hover:border-[var(--color-hairline-strong)] hover:-translate-y-1 transition-all duration-300"
    >
      <div>
        {/* Eyebrow Meta */}
        <div className="flex items-center justify-between pb-4 hairline-b eyebrow text-[var(--color-subtle)]">
          <div className="flex items-center gap-2">
            {formattedIndex && (
              <>
                <span className="text-[var(--color-accent)] font-semibold">{formattedIndex}</span>
                <span>/</span>
              </>
            )}
            <time dateTime={article.date}>{article.date}</time>
          </div>
          {article.readTime && <span>{article.readTime}</span>}
        </div>

        {/* Title */}
        <Link href={`/articles/${article.slug}`} className="block pt-5">
          <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors leading-snug">
            {article.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-[var(--color-muted)] text-sm leading-relaxed mt-3 line-clamp-3">
          {article.excerpt}
        </p>
      </div>

      {/* Footer */}
      <div className="pt-6 mt-6 hairline-t flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[var(--color-hairline)] bg-[var(--color-bg)] text-[var(--color-muted)]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          href={`/articles/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors flex-shrink-0"
        >
          <span>Read</span>
          <ArrowUpRight className="w-4 h-4 text-[var(--color-accent)] group-hover:rotate-45 transition-transform duration-300" />
        </Link>
      </div>
    </article>
  );
}
