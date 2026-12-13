import React from "react";
import { RevealMotion } from "@/components/ui/RevealMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FOUR_PHASES, NINE_DAY_CYCLE } from "@/data/landing-content";

export function JourneySection() {
  return (
    <section
      className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
      id="program-108"
    >
      <div className="mx-auto w-[min(1180px,92vw)]">
        <SectionHeading
          centered
          kicker="Section 07 · The 108-Day Journey"
          title="Your 108-Day Transformation — Four Phases"
          intro="Your custom program follows a proven four-phase structure:"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_PHASES.map((phase, idx) => (
            <RevealMotion
              key={phase.phase}
              delay={idx * 0.06}
              className="rounded-2xl border border-gold-400/15 bg-obsidian-800/80 p-6 shadow-card"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-gold-400">
                  {phase.phase}
                </span>
                <span className="rounded-full bg-gold-400/15 px-2.5 py-0.5 font-mono text-xs text-gold-300">
                  Days {phase.days}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-alabaster">
                {phase.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slateSand">
                {phase.description}
              </p>
            </RevealMotion>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="text-center font-display text-xl text-gold-300 sm:text-2xl">
            The 9-Day Micro-Structure
          </h3>
          <p className="mt-2 text-center text-sm text-slateSand sm:text-base">
            Within each phase, you follow a 9-day cycle that repeats three times:
          </p>

          <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {NINE_DAY_CYCLE.map((item) => (
              <div
                key={item.day}
                className="rounded-xl border border-gold-400/15 bg-obsidian-800/75 p-4"
              >
                <span className="font-mono text-xs text-gold-400">{item.day}</span>
                <h4 className="mt-0.5 font-display text-base font-semibold text-alabaster">
                  {item.name}
                </h4>
                <p className="mt-1 text-sm text-slateSand">{item.action}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-gold-400/20 bg-obsidian-800/80 p-7 text-center shadow-card">
          <h3 className="font-display text-xl text-alabaster">Daily Time Commitment</h3>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <div className="min-w-[140px] rounded-xl border border-gold-400/15 bg-white/[0.03] px-5 py-3">
              <strong className="block font-display text-2xl text-gold-300">15 min</strong>
              <span className="text-xs text-slateSand">Morning Practice</span>
            </div>
            <span className="font-mono text-lg text-gold-400" aria-hidden="true">
              +
            </span>
            <div className="min-w-[140px] rounded-xl border border-gold-400/15 bg-white/[0.03] px-5 py-3">
              <strong className="block font-display text-2xl text-gold-300">2 min</strong>
              <span className="text-xs text-slateSand">Midday Check</span>
            </div>
            <span className="font-mono text-lg text-gold-400" aria-hidden="true">
              +
            </span>
            <div className="min-w-[140px] rounded-xl border border-gold-400/15 bg-white/[0.03] px-5 py-3">
              <strong className="block font-display text-2xl text-gold-300">10 min</strong>
              <span className="text-xs text-slateSand">Evening Practice</span>
            </div>
            <span className="font-mono text-lg text-gold-400" aria-hidden="true">
              =
            </span>
            <div className="min-w-[150px] rounded-xl border border-gold-400 bg-gold-400/15 px-5 py-3">
              <strong className="block font-display text-2xl text-gold-300">27 min</strong>
              <span className="text-xs text-alabaster">Total per day</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
