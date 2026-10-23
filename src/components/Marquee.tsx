import { profile } from "@/data/profile";

export function Marquee() {
  const words = profile.focusKeywords;

  return (
    <div className="w-full hairline-t hairline-b py-4 overflow-hidden bg-[var(--color-bg)] select-none">
      <div className="marquee-track">
        {/* Track 1 */}
        <div className="flex items-center gap-8 pr-8 whitespace-nowrap">
          {words.map((word, i) => (
            <div key={`w1-${i}`} className="flex items-center gap-8">
              <span className="eyebrow text-[var(--color-label)]">
                {word}
              </span>
              <span className="marquee-diamond scale-50" />
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for smooth infinite scroll) */}
        <div className="flex items-center gap-8 pr-8 whitespace-nowrap" aria-hidden="true">
          {words.map((word, i) => (
            <div key={`w2-${i}`} className="flex items-center gap-8">
              <span className="eyebrow text-[var(--color-label)]">
                {word}
              </span>
              <span className="marquee-diamond scale-50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
