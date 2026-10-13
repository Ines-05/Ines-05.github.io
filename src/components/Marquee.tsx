export function Marquee() {
  const items = [
    "Full-Stack Engineering",
    "Next.js App Router",
    "Editorial Design",
    "TypeScript",
    "Static Architecture",
    "Open Source",
    "System Design",
    "Motion & Interactions",
    "Zero-Bloat Code",
  ];

  return (
    <div className="w-full border-y border-zinc-800/80 bg-zinc-950/60 overflow-hidden py-3 font-mono text-xs uppercase tracking-widest text-zinc-400 select-none">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {/* Loop 1 */}
        <div className="flex items-center gap-8 px-4">
          {items.map((item, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-8">
              <span className="hover:text-zinc-100 transition-colors">{item}</span>
              <span className="text-amber-500/70 text-[10px]">◆</span>
            </div>
          ))}
        </div>
        {/* Loop 2 (identical for seamless loop) */}
        <div className="flex items-center gap-8 px-4" aria-hidden="true">
          {items.map((item, idx) => (
            <div key={`m2-${idx}`} className="flex items-center gap-8">
              <span className="hover:text-zinc-100 transition-colors">{item}</span>
              <span className="text-amber-500/70 text-[10px]">◆</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
