import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArticleMetadata } from "@/lib/articles";

export function ArticleCard({ article, index }: { article: ArticleMetadata; index?: number }) {
  const formattedIndex = index !== undefined ? String(index + 1).padStart(2, "0") : undefined;

  return (
    <article className="group border border-zinc-800/80 bg-zinc-900/30 hover:bg-zinc-900/60 p-6 sm:p-8 flex flex-col justify-between hover:border-zinc-700 transition-all duration-300">
      <div>
        {/* Eyebrow Meta */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800/60 font-mono text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            {formattedIndex && (
              <>
                <span className="text-amber-400/90 font-semibold">{formattedIndex}</span>
                <span>/</span>
              </>
            )}
            <time dateTime={article.date}>{article.date}</time>
          </div>
          {article.readTime && <span>{article.readTime}</span>}
        </div>

        {/* Title */}
        <Link href={`/articles/${article.slug}`} className="block pt-5 group-hover:text-amber-400 transition-colors">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 group-hover:text-white leading-snug">
            {article.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-zinc-400 text-sm leading-relaxed mt-3 line-clamp-3">
          {article.excerpt}
        </p>
      </div>

      {/* Footer */}
      <div className="pt-6 mt-6 border-t border-zinc-800/60 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-zinc-800 bg-zinc-950/80 text-zinc-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          href={`/articles/${article.slug}`}
          className="inline-flex items-center gap-1 text-xs font-mono uppercase font-semibold text-zinc-300 group-hover:text-white transition-colors"
        >
          <span>Read</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-amber-400/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
