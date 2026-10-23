import { getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata = {
  title: "Articles & Writing | Ines Tchekpo",
  description: "Notes on AI engineering, healthcare AI, and responsible AI practice.",
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-12">
      {/* Editorial Header */}
      <div className="space-y-4 hairline-b pb-8">
        <div className="eyebrow text-[var(--color-accent)] font-semibold">
          <span>● Archive // Notes</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[var(--color-text)]">
          Articles &amp; Writing
        </h1>
        <p className="text-[var(--color-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Notes on building AI systems, evaluating them honestly, and what healthcare AI asks of both.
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
