import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  DIAGNOSTIC_CHECKPOINTS,
  FAILURE_MODES,
  LAGGING_INDICATORS,
  LEADING_INDICATORS
} from "@/data/landing-content";

export function DiagnosticsSection() {
  return (
    <>
      {/* SECTION 8: THE FAILURE PROTOCOL */}
      <section className="py-20 sm:py-24" id="failure-protocol">
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 08 · The Failure Protocol"
            title="What Happens If It's Not Working — And How We Fix It"
            intro={`SAI is not a "set it and forget it" program. It is a living technology with built-in diagnostics. If your desire has not materialized, it is because of one of five failure modes:`}
          />

          <div className="overflow-x-auto rounded-2xl border border-gold-400/15 bg-obsidian-800/80 shadow-card">
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="bg-gold-400/5 font-mono text-xs uppercase tracking-wider text-gold-400">
                  <th className="border-b border-gold-400/15 px-5 py-3.5">#</th>
                  <th className="border-b border-gold-400/15 px-5 py-3.5">Failure Mode</th>
                  <th className="border-b border-gold-400/15 px-5 py-3.5">What It Means</th>
                </tr>
              </thead>
              <tbody>
                {FAILURE_MODES.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-gold-400/10 last:border-none hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs text-mist">{row.id}</td>
                    <td className="px-5 py-3.5 font-semibold text-alabaster">{row.mode}</td>
                    <td className="px-5 py-3.5 text-slateSand">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14">
            <h3 className="mb-6 text-center font-display text-xl text-gold-300 sm:text-2xl">
              The 30-60-90 Diagnostic
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-gold-400/15 bg-obsidian-800/80 shadow-card">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="bg-gold-400/5 font-mono text-xs uppercase tracking-wider text-gold-400">
                    <th className="border-b border-gold-400/15 px-5 py-3.5">Checkpoint</th>
                    <th className="border-b border-gold-400/15 px-5 py-3.5">If Working</th>
                    <th className="border-b border-gold-400/15 px-5 py-3.5">If Not Working</th>
                  </tr>
                </thead>
                <tbody>
                  {DIAGNOSTIC_CHECKPOINTS.map((row) => (
                    <tr
                      key={row.checkpoint}
                      className="border-b border-gold-400/10 last:border-none hover:bg-white/[0.02]"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-gold-300">
                        {row.checkpoint}
                      </td>
                      <td className="px-5 py-4 text-slateSand">{row.ifWorking}</td>
                      <td className="px-5 py-4 text-slateSand">{row.ifNotWorking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center font-serif text-2xl text-alabaster">
              You are never left alone with a failure.{" "}
              <span className="text-gold-300">The protocol has a fix for every block.</span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 9: THE MEASUREMENT SYSTEM */}
      <section
        className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
        id="measurement-system"
      >
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 09 · The Measurement System"
            title="How You'll Know It's Working — Before It Materializes"
            intro="SAI tracks two types of indicators:"
          />

          <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            <article className="rounded-2xl border border-gold-400/15 bg-obsidian-800/80 p-7 shadow-card">
              <span className="inline-block rounded-full bg-jade-500/20 px-3 py-1 text-xs font-semibold text-jade-300">
                Early Signals
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-alabaster">
                Leading Indicators (Before Materialization)
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slateSand">
                {LEADING_INDICATORS.map((item) => (
                  <li key={item.label}>
                    <strong className="text-alabaster">{item.label}</strong> — {item.description}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-gold-400/15 bg-obsidian-800/80 p-7 shadow-card">
              <span className="inline-block rounded-full bg-gold-400/20 px-3 py-1 text-xs font-semibold text-gold-300">
                Tangible Proof
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-alabaster">
                Lagging Indicators (Actual Materialization)
              </h3>
              <ul className="mt-4 grid gap-x-5 gap-y-2.5 text-sm text-slateSand sm:grid-cols-2">
                {LAGGING_INDICATORS.map((item) => (
                  <li key={item.label}>
                    <strong className="text-alabaster">{item.label}</strong> — {item.description}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
