"use client";

import { upCloseItems } from "@/data/projects";

export function UpCloseSection() {
  return (
    <section className="py-20 sm:py-28 hairline-t hairline-b bg-[var(--color-bg)]">
      {/* Eyebrow Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-8 flex items-center justify-between eyebrow">
        <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-text)]">
          (Up close)
        </h2>
        <span className="text-[var(--color-label)]">Drag or scroll →</span>
      </div>

      {/* Horizontal Scroll Track */}
      <div className="up-close-scroll max-w-7xl mx-auto">
        {upCloseItems.map((item) => (
          <div
            key={item.number}
            className="group flex-shrink-0 w-[290px] sm:w-[360px] border border-[var(--color-hairline)] bg-[var(--color-surface)] rounded-xl overflow-hidden p-6 flex flex-col justify-between hover:border-[var(--color-hairline-strong)] transition-all duration-300 scroll-snap-align-start"
          >
            {/* Visual Screen Detail Card */}
            <div className="h-56 sm:h-64 rounded-lg bg-[#0d0d0e] border border-[var(--color-hairline)] p-5 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-300">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--color-label)]">
                  {item.number} // {item.tag}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>

              {/* Big Stat / Detail Callout */}
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-text)] font-mono">
                  {item.metricValue}
                </div>
                <div className="text-xs text-[var(--color-muted)] font-mono">
                  {item.metricLabel}
                </div>
              </div>

              <div className="hairline-t pt-3 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Architecture</span>
                <span className="text-[var(--color-accent)]">Verified</span>
              </div>
            </div>

            {/* Caption */}
            <div className="mt-4 flex items-center justify-between eyebrow pt-2">
              <span className="text-[var(--color-text)] font-medium">
                ({item.number}) {item.title}
              </span>
              <span className="text-[var(--color-label)]">{item.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
