import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { HeroSection } from "@/components/HeroSection";
import { FocusSection } from "@/components/FocusSection";
import { Marquee } from "@/components/Marquee";
import { SelectedWork } from "@/components/SelectedWork";
import { StatementSection } from "@/components/StatementSection";

export default async function HomePage() {
  const articles = await getAllArticles();
  const latestArticles = articles.slice(0, 2);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section (Kinetic Typography with Name Crossover Parallax) */}
      <HeroSection />

      {/* 2. About & Focus Areas — Healthcare AI / Responsible AI / Applied ML */}
      <FocusSection />

      {/* 3. Selected Work (Swipeable Stacked Card Deck) */}
      <SelectedWork />

      {/* 4. Statement Section (Pinned Scroll-Linked Word Illumination) */}
      <StatementSection />

      {/* 5. Articles & Writing Archive */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 eyebrow hairline-b pb-6 mb-12">
          <div>
            <span className="text-[var(--color-accent)] font-semibold mb-2 block">
              ● Writing // Insights
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--color-text)]">
              Technical Articles
            </h2>
          </div>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <span>View all articles ({articles.length})</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {latestArticles.map((article, idx) => (
            <ArticleCard key={article.slug} article={article} index={idx} />
          ))}
        </div>
      </section>

      {/* 6. Closing Signature Strip (relocated from under the hero) */}
      <Marquee />
    </div>
  );
}
