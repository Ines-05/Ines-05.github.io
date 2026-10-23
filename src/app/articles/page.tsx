import { getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata = {
  title: "Articles & Editorial | Technical Archive",
  description: "In-depth explorations on architecture, Next.js, systems, and frontend engineering.",
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-12">
      {/* Editorial Header */}
      <div className="space-y-4 hairline-b pb-8">
        <div className="eyebrow text-[var(--color-accent)] font-semibold">
          <span>● Archive // Engineering Notes</span>
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[var(--color-text)] uppercase">
          Articles &amp; Writing
        </h1>
        <p className="text-[var(--color-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Technical breakdowns, system architecture explorations, performance case studies, and modern frontend workflows.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.length === 0 ? (
          <p className="text-[var(--color-label)] font-mono text-xs uppercase tracking-wider col-span-2 py-16 text-center">
            No articles found in archive. Add .md files to content/articles!
          </p>
        ) : (
          articles.map((article, idx) => (
            <ArticleCard key={article.slug} article={article} index={idx} />
          ))
        )}
      </div>
    </div>
  );
}
