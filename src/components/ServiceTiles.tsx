import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function ServiceTiles() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between eyebrow hairline-b pb-6 mb-12">
        <h2 className="text-sm font-semibold tracking-wider uppercase text-[var(--color-text)]">
          What I do // Capabilities
        </h2>
        <span className="text-[var(--color-label)]">Full-Stack Scope</span>
      </div>

      {/* 4-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {profile.services.map((service) => (
          <div
            key={service.number}
            className="group relative border border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[#1f1e1c] p-6 sm:p-8 rounded-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-hairline-strong)]"
          >
            {/* Tile Top */}
            <div>
              <div className="flex items-center justify-between eyebrow pb-6 hairline-b text-zinc-500">
                <span className="font-mono text-xs group-hover:text-[var(--color-accent)] transition-colors">
                  {service.number}
                </span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>

              <h3 className="mt-8 text-xl sm:text-2xl font-bold tracking-tight text-[var(--color-text)] group-hover:text-white transition-colors">
                {service.title}
              </h3>

              <p className="mt-4 text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Tile Bottom Tags */}
            <div className="pt-6 mt-8 hairline-t flex flex-wrap gap-1.5">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--color-bg)] text-zinc-400 border border-[var(--color-hairline)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
