import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { getAllArticles } from "@/lib/articles";
import { ProjectCard } from "@/components/ProjectCard";
import { ArticleCard } from "@/components/ArticleCard";
import { Marquee } from "@/components/Marquee";

export default async function HomePage() {
  const articles = await getAllArticles();
  const latestArticles = articles.slice(0, 2);
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 sm:pt-20 pb-8 space-y-12">
        {/* Eyebrow Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-zinc-400 border-b border-zinc-800/80 pb-4">
          <span>( Portfolio / ©2026 )</span>
          <span className="hidden sm:inline text-zinc-500 font-sans">/</span>
          <span>{profile.role}</span>
          <span className="hidden sm:inline text-zinc-500 font-sans">/</span>
          <span className="text-amber-400/90">{profile.location}</span>
        </div>

        {/* Large Architectural Display Name & Headline */}
        <div className="space-y-6">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white uppercase leading-[0.9]">
            <span>{profile.name}</span>
            <br />
            <span className="text-zinc-500 hover:text-zinc-300 transition-colors">
              {profile.surname}
            </span>
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-zinc-300 font-medium max-w-3xl leading-snug tracking-tight pt-2">
            {profile.tagline}
          </p>
        </div>

        {/* Hero Bottom Row: Statement Bio & Quick CTAs */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-white bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-mono uppercase font-semibold tracking-wider transition-colors"
            >
              <span>See the work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 text-zinc-300 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Read articles</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400/90" />
            </Link>
          </div>
        </div>
      </section>

      {/* Infinite Marquee Ticker */}
      <Marquee />

      {/* Selected Work Section (01) */}
      <section id="work" className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400/90">
              <span>● 01 // SELECTED WORK ({String(featuredProjects.length).padStart(2, "0")})</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
              Featured Systems
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-sm font-mono uppercase tracking-wider">
            2024 — 2026 Archive
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </section>

      {/* Articles & Insights Section (02) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400/90">
              <span>● 02 // WRITING &amp; ARTICLES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
              Technical Writing
            </h2>
          </div>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
          >
            <span>View all articles ({articles.length})</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-amber-400/90" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {latestArticles.map((article, idx) => (
            <ArticleCard key={article.slug} article={article} index={idx} />
          ))}
        </div>
      </section>

      {/* Capabilities & Stack Section (03) */}
      <section id="capabilities" className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10 scroll-mt-24">
        <div className="space-y-2 border-b border-zinc-800/80 pb-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400/90">
            <span>● 03 // CAPABILITIES &amp; STACK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
            Engineering Toolset
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profile.skills.map((group) => (
            <div
              key={group.category}
              className="border border-zinc-800/80 bg-zinc-900/30 p-6 sm:p-8 space-y-6 hover:border-zinc-700 transition-colors"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-amber-400/90 font-semibold border-b border-zinc-800/60 pb-3">
                {group.category}
              </h3>
              <ul className="space-y-3 font-mono text-xs text-zinc-300">
                {group.items.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <span className="text-zinc-600">▪</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
