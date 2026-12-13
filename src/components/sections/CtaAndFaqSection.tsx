import { Download } from "lucide-react";
import Link from "next/link";
import React from "react";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ScanTriggerButton } from "@/components/ui/ScanTriggerButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REGISTRATION_SEQUENCE } from "@/data/landing-content";

export function CtaAndFaqSection() {
  return (
    <>
      {/* SECTION 14: THE CALL TO ACTION */}
      <section className="py-20 sm:py-24" id="begin-scan">
        <div className="mx-auto w-[min(1180px,92vw)]">
          <div className="rounded-3xl border border-gold-400/35 bg-gradient-to-b from-gold-400/10 to-obsidian-800/90 p-7 shadow-card sm:p-12">
            <SectionHeading
              centered
              kicker="Section 14 · Begin Your Scan"
              title="Begin Your SAI Scan Today"
              intro="The SAI Scan Report is the foundation of your entire 108-day program. It is built from your birth details, your names, your photograph, and your one chosen desire. Here is what happens when you register:"
            />

            <ol className="mb-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {REGISTRATION_SEQUENCE.map((stepText, idx) => (
                <li
                  key={stepText}
                  className="flex items-start gap-3 rounded-xl border border-gold-400/15 bg-obsidian-950/60 p-4"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-400/20 font-mono text-xs font-semibold text-gold-300">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-slateSand">{stepText}</p>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap justify-center gap-4">
              <ScanTriggerButton
                label="👉 Register Now — Select Your Desire and Begin Your SAI Scan"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-semibold text-obsidian-950 shadow-glow transition hover:-translate-y-0.5 sm:text-base"
              />
              <Link
                href="/framework"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/35 px-7 py-3.5 text-sm font-semibold text-gold-300 transition hover:border-gold-400 hover:bg-gold-400/10 sm:text-base"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download the SAI Master Framework (PDF)</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: FAQ */}
      <section
        className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
        id="faq"
      >
        <div className="mx-auto w-[min(860px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 15 · FAQ"
            title="Frequently Asked Questions"
          />
          <FaqAccordion />
        </div>
      </section>

      {/* SECTION 16: FINAL CTA */}
      <section
        className="relative py-24 text-center"
        id="final-cta"
      >
        <div className="mx-auto w-[min(860px,92vw)]">
          <span className="mb-3 inline-block font-mono text-xs uppercase tracking-[0.18em] text-gold-400">
            Section 16 · The Decision
          </span>
          <h2 className="font-display text-3xl font-semibold text-alabaster sm:text-5xl">
            Stop Suffering. Start Enjoying. Start SAI.
          </h2>
          <div className="mx-auto mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-slateSand sm:text-lg">
            <p>You have one life. One set of desires. One cosmic blueprint.</p>
            <p>
              You can continue as you have been — sending wishes into a distance, forcing against
              the flow, repeating without crafting. You know where that road leads.
            </p>
            <p>
              Or you can choose one desire, provide your cosmic inputs, receive your personalized
              Scan Report, and begin a 108-day technology built entirely for you.
            </p>
            <p className="font-serif text-2xl text-gold-300">
              This is not another course. This is a craft. And it begins with a single decision.
            </p>
          </div>
          <div className="mt-8">
            <ScanTriggerButton
              label="👉 Register Now — Begin Your SAI Journey"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-8 py-4 text-sm font-semibold text-obsidian-950 shadow-glow transition hover:-translate-y-0.5 sm:text-base"
            />
          </div>
        </div>
      </section>
    </>
  );
}
