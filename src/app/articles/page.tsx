import { getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata = {
  title: "Articles & Editorial | Technical Archive",
  description: "In-depth explorations on architecture, Next.js, systems, and frontend engineering.",
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-20 space-y-12">
      {/* Editorial Header */}
      <div className="space-y-4 border-b border-zinc-800/80 pb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400/90">
          <span>● 02 // WRITING &amp; ARCHIVE</span>
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white uppercase">
          Articles &amp; Insights
        </h1>
        <p className="text-zinc-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          Technical essays, architectural breakdowns, performance case studies, and engineering workflows.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {articles.length === 0 ? (
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-wider col-span-2 py-16 text-center">
            No articles found in archive.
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
