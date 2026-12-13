import React from "react";
import { RevealMotion } from "@/components/ui/RevealMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROBLEM_CONTENT, SITE_META, SOLUTION_STEPS } from "@/data/landing-content";

export function ProblemSolutionSection() {
  return (
    <>
      {/* SECTION 1: THE PROBLEM */}
      <section
        className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
        id="about-sai"
      >
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            kicker="Section 01 · The Problem"
            title={PROBLEM_CONTENT.headline}
          />

          <div className="grid gap-7 lg:grid-cols-2">
            <RevealMotion className="rounded-2xl border border-gold-400/15 bg-obsidian-800/80 p-7 shadow-card">
              <p className="font-serif text-2xl leading-snug text-alabaster">
                {PROBLEM_CONTENT.lead}
              </p>
              <p className="mt-4 text-base text-slateSand">
                {PROBLEM_CONTENT.secondary}
              </p>
              <div className="mt-6 rounded-xl border border-gold-400/35 bg-gold-400/10 p-5">
                <span className="block font-mono text-xs uppercase tracking-widest text-gold-400">
                  {PROBLEM_CONTENT.truthLabel}
                </span>
                <p className="mt-1.5 font-display text-lg text-alabaster sm:text-xl">
                  {PROBLEM_CONTENT.truthStatement}
                </p>
              </div>
            </RevealMotion>

            <RevealMotion
              delay={0.08}
              className="rounded-2xl border border-gold-400/15 bg-obsidian-800/80 p-7 shadow-card"
            >
              <ul className="space-y-3">
                {PROBLEM_CONTENT.reasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-alabaster">
                    <span className="mt-1 text-xs text-gold-400" aria-hidden="true">
                      ◆
                    </span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-gold-400/15 pt-5 text-slateSand">
                <p>{PROBLEM_CONTENT.closingMuted}</p>
                <p className="mt-2 font-semibold text-gold-300">
                  {PROBLEM_CONTENT.closingStrong}
                </p>
              </div>
            </RevealMotion>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE SOLUTION */}
      <section className="py-20 sm:py-24" id="solution">
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 02 · The Solution"
            title="What SAI Meditation Is — Precisely"
            intro={
              <>
                <strong className="text-alabaster">SAI — {SITE_META.systemName}</strong> — is a
                scan-based, personalized, 108-day metaphysical technology. It works like this:
              </>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SOLUTION_STEPS.map((step, idx) => (
              <RevealMotion
                key={step.number}
                delay={idx * 0.05}
                className={`rounded-2xl border p-5 transition hover:-translate-y-1 ${
                  "highlight" in step && step.highlight
                    ? "border-gold-400/40 bg-gradient-to-br from-gold-400/15 to-obsidian-800/90"
                    : "border-gold-400/15 bg-obsidian-800/75"
                }`}
              >
                <span className="font-mono text-sm text-gold-400">{step.number}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-alabaster">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slateSand">
                  {step.description}
                </p>
              </RevealMotion>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center font-serif text-2xl text-alabaster">
            This is not a belief system. This is a technology —{" "}
            <span className="text-gold-300">precise, testable, and personalized.</span>
          </p>
        </div>
      </section>
    </>
  );
}
