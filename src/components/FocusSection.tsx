import { profile } from "@/data/profile";

export function FocusSection() {
  return (
    <section className="hairline-t hairline-b py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left: framing statement */}
        <div className="lg:col-span-5">
          <span className="eyebrow text-[var(--color-accent)] font-semibold">
            ● About
          </span>
          <h2 className="font-serif mt-5 text-[clamp(26px,3.4vw,44px)] font-semibold tracking-tight leading-[1.15] text-[var(--color-text)]">
            AI, applied with care.
          </h2>
          <p className="mt-6 text-[var(--color-muted)] text-sm sm:text-base leading-relaxed max-w-md">
            {profile.aboutIntro}
          </p>
          <p className="mt-6 eyebrow text-[var(--color-label)]">
            {profile.status}
          </p>
        </div>

        {/* Right: focus pillars */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--color-hairline)] rounded-2xl overflow-hidden border border-[var(--color-hairline)]">
          {profile.focusAreas.map((area) => (
            <div
              key={area.number}
              className={`bg-[var(--color-surface)] p-6 sm:p-8 flex flex-col gap-4 ${
                area.number === "03" ? "sm:col-span-2" : ""
              }`}
            >
              <span className="font-mono text-xs text-[var(--color-accent)] font-semibold">
                {area.number}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--color-text)]">
                {area.title}
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {area.description}
              </p>
              <span className="mt-auto pt-3 hairline-t eyebrow text-[var(--color-label)]">
                {area.signal}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
