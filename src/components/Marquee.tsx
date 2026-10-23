export function Marquee() {
  const words = [
    "Design",
    "Build",
    "Motion",
    "Architecture",
    "Next.js",
    "TypeScript",
    "Systems",
    "Full-Stack",
    "Craftsmanship",
    "Performance",
  ];

  return (
    <div className="w-full hairline-t hairline-b py-5 overflow-hidden bg-[var(--color-bg)] select-none">
      <div className="marquee-track">
        {/* Track 1 */}
        <div className="flex items-center gap-10 pr-10 whitespace-nowrap">
          {words.map((word, i) => (
            <div key={`w1-${i}`} className="flex items-center gap-10">
              <span className="text-[clamp(32px,5.5vw,72px)] font-bold italic tracking-tight text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors">
                {word}
              </span>
              <span className="marquee-diamond" />
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for smooth infinite scroll) */}
        <div className="flex items-center gap-10 pr-10 whitespace-nowrap" aria-hidden="true">
          {words.map((word, i) => (
            <div key={`w2-${i}`} className="flex items-center gap-10">
              <span className="text-[clamp(32px,5.5vw,72px)] font-bold italic tracking-tight text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors">
                {word}
              </span>
              <span className="marquee-diamond" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
