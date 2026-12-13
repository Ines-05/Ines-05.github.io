"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Activity, Cpu } from "lucide-react";
import { profile } from "@/data/profile";

export function FocusSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = profile.focusAreas[activeIdx];

  return (
    <section
      id="focus"
      className="hairline-t hairline-b py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Editorial Framing + Interactive Lens Selector */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <span className="eyebrow text-[var(--color-accent)] font-semibold">
              ● Practice // Three Lenses
            </span>
            <h2 className="font-serif mt-4 text-[clamp(30px,3.8vw,48px)] font-semibold tracking-tight leading-[1.1] text-[var(--color-text)]">
              AI, applied with <span className="italic text-[var(--color-accent)]">care</span>.
            </h2>
            <p className="mt-4 text-[var(--color-muted)] text-sm sm:text-base leading-relaxed max-w-lg">
              {profile.aboutIntro}
            </p>
          </div>

          {/* Interactive 01 / 02 / 03 Lens Switcher */}
          <div className="divide-y divide-[var(--color-hairline)] hairline-t hairline-b">
            {profile.focusAreas.map((area, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={area.number}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  data-cursor="Inspect"
                  className={`w-full text-left py-5 px-2 transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer group ${
                    isSelected ? "opacity-100" : "opacity-55 hover:opacity-90"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs font-semibold transition-colors ${
                        isSelected ? "text-[var(--color-accent)]" : "text-[var(--color-subtle)]"
                      }`}
                    >
                      {area.number}
                    </span>
                    <span
                      className={`font-serif text-xl sm:text-2xl font-semibold transition-transform duration-300 ${
                        isSelected ? "translate-x-2 text-[var(--color-text)]" : "text-[var(--color-text)]"
                      }`}
                    >
                      {area.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-all duration-300 ${
                      isSelected
                        ? "text-[var(--color-accent)] translate-x-0"
                        : "text-[var(--color-subtle)] -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Diagnostic & Systems Console */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(23,25,22,0.16)] space-y-6">
            {/* Console Header */}
            <div className="flex items-center justify-between eyebrow pb-4 hairline-b">
              <span className="text-[var(--color-accent)] font-semibold">
                LENS {active.number} {"//"} DIAGNOSTIC VIEW
              </span>
              <span className="text-[var(--color-label)]">{active.signal}</span>
            </div>

            {/* Active Narrative */}
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--color-text)]">
                {active.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[var(--color-muted)] leading-relaxed">
                {active.description}
              </p>
            </div>

            {/* Interactive Visual Schematic per Lens */}
            <div className="rounded-xl border border-[var(--color-hairline)] bg-[var(--color-bg)] p-5 space-y-4">
              {activeIdx === 0 && (
                <div className="space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between text-[var(--color-accent)]">
                    <span className="flex items-center gap-2 font-semibold">
                      <Activity className="w-4 h-4" /> Clinical Reasoning Trace
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-accent-soft)]">
                      HUMAN-IN-LOOP
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
                    <div className="p-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-hairline)]">
                      <span className="text-[var(--color-subtle)] block mb-1">01 INPUT</span>
                      <span className="text-[var(--color-text)] font-medium">Vitals + Triage Note</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-accent)]/40">
                      <span className="text-[var(--color-accent)] block mb-1">02 EVIDENCE</span>
                      <span className="text-[var(--color-text)] font-medium">Span Attribution</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-hairline)]">
                      <span className="text-[var(--color-signal)] block mb-1">03 CLINICIAN</span>
                      <span className="text-[var(--color-text)] font-medium">Verify &amp; Override</span>
                    </div>
                  </div>
                </div>
              )}

              {activeIdx === 1 && (
                <div className="space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between text-[var(--color-accent)]">
                    <span className="flex items-center gap-2 font-semibold">
                      <ShieldCheck className="w-4 h-4" /> Subgroup Parity Check
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-accent-soft)]">
                      PRE-DEPLOY GATE
                    </span>
                  </div>

                  <div className="space-y-3 text-[11px]">
                    {[
                      { label: "Age Cohorts", score: "0.96", width: "96%" },
                      { label: "Sex / Gender", score: "0.94", width: "94%" },
                      { label: "Calibration Drift", score: "0.98", width: "98%" },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1">
                        <div className="flex justify-between text-[var(--color-muted)]">
                          <span>{row.label}</span>
                          <span className="text-[var(--color-text)] font-semibold">{row.score}</span>
                        </div>
                        <div className="h-1.5 w-full bg-[var(--color-surface)] rounded-full overflow-hidden border border-[var(--color-hairline)]">
                          <div
                            className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-500"
                            style={{ width: row.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeIdx === 2 && (
                <div className="space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between text-[var(--color-accent)]">
                    <span className="flex items-center gap-2 font-semibold">
                      <Cpu className="w-4 h-4" /> Production ML Loop
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-accent-soft)]">
                      CONTINUOUS EVAL
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    {["Schema Contract", "Feature Pipeline", "Eval Harness", "Guarded Serving"].map(
                      (step, sIdx) => (
                        <div key={step} className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--color-surface)] border border-[var(--color-hairline)] text-[var(--color-text)]">
                            <CheckCircle2 className="w-3 h-3 text-[var(--color-accent)]" />
                            {step}
                          </span>
                          {sIdx < 3 && <span className="text-[var(--color-subtle)]">→</span>}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
