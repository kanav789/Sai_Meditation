import { CheckCircle2, XCircle } from "lucide-react";
import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CLAIMED_AND_BACKED,
  FOR_YOU_IF,
  NOT_CLAIMED,
  NOT_FOR_YOU_IF,
  PROMISE_GAINS
} from "@/data/landing-content";

export function TrustAndPromiseSection() {
  return (
    <>
      {/* SECTION 11: WHAT MAKES SAI DIFFERENT */}
      <section
        className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
        id="difference"
      >
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 11 · Integrity & Precision"
            title="Why This Is Not Another Misleading Claim"
            intro="We understand your skepticism. You have been misled before."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-gold-400/15 border-t-4 border-t-ember-500 bg-obsidian-800/80 p-7 shadow-card">
              <h3 className="font-display text-xl font-semibold text-alabaster">
                What SAI Does Not Claim
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slateSand sm:text-base">
                {NOT_CLAIMED.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-ember-300" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-gold-400/15 border-t-4 border-t-jade-500 bg-obsidian-800/80 p-7 shadow-card">
              <h3 className="font-display text-xl font-semibold text-alabaster">
                What SAI Does Claim — And Stands Behind
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slateSand sm:text-base">
                {CLAIMED_AND_BACKED.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-jade-300"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center font-serif text-2xl text-alabaster">
            SAI does not ask for blind faith.{" "}
            <span className="text-gold-300">
              It asks for practice — and offers the tools to verify your own results.
            </span>
          </p>
        </div>
      </section>

      {/* SECTION 12: WHO THIS IS FOR */}
      <section className="py-20 sm:py-24" id="who-it-is-for">
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 12 · Qualification"
            title="Is SAI Right for You?"
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-gold-400/15 border-t-4 border-t-jade-500 bg-obsidian-800/80 p-7 shadow-card">
              <h3 className="font-display text-xl font-semibold text-alabaster">
                SAI is for you if:
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slateSand sm:text-base">
                {FOR_YOU_IF.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-jade-300"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-gold-400/15 border-t-4 border-t-ember-500 bg-obsidian-800/80 p-7 shadow-card">
              <h3 className="font-display text-xl font-semibold text-alabaster">
                SAI is not for you if:
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slateSand sm:text-base">
                {NOT_FOR_YOU_IF.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-ember-300" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 13: THE PROMISE */}
      <section
        className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
        id="the-promise"
      >
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 13 · The Promise"
            title="What You Will Gain in 108 Days"
            intro="By the end of your 108-day SAI program, you will have:"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {PROMISE_GAINS.map((gain, idx) => (
              <div
                key={gain.label}
                className={`flex items-start gap-3 rounded-xl border p-5 ${
                  idx === PROMISE_GAINS.length - 1
                    ? "border-gold-400/35 bg-gold-400/10 sm:col-span-2"
                    : "border-gold-400/15 bg-obsidian-800/75"
                }`}
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-400"
                  aria-hidden="true"
                />
                <p className="text-sm text-slateSand sm:text-base">
                  <strong className="text-alabaster">{gain.label}</strong> — {gain.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center font-serif text-2xl text-alabaster">
            This is not a transaction. This is a technology.{" "}
            <span className="text-gold-300">And it begins with a single decision.</span>
          </p>
        </div>
      </section>
    </>
  );
}
