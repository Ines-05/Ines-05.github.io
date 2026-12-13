import { profile } from "@/data/profile";

export function Marquee() {
  const words = profile.focusKeywords;

  const renderTrack = (prefix: string, ariaHidden?: boolean) => (
    <div className="flex items-center gap-10 pr-10 whitespace-nowrap" aria-hidden={ariaHidden}>
      {words.map((word, i) => (
        <div key={`${prefix}-${i}`} className="flex items-center gap-10">
          <span
            className={`font-serif text-[clamp(28px,4.5vw,56px)] leading-none tracking-tight ${
              i % 2 === 0
                ? "italic font-semibold text-[var(--color-text)]"
                : "font-bold uppercase marquee-outline"
            }`}
          >
            {word}
          </span>
          <span className="marquee-diamond" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full hairline-t hairline-b py-6 overflow-hidden bg-[var(--color-bg)] select-none">
      <div className="marquee-track">
        {renderTrack("t1")}
        {renderTrack("t2", true)}
      </div>
    </div>
  );
}
