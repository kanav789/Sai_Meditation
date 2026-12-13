import Image from "next/image";
import React from "react";
import { RevealMotion } from "@/components/ui/RevealMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TripleWitnessDiagram } from "@/components/visualizations/TripleWitnessDiagram";
import { SITE_META, THREE_PILLARS, TRIPLE_WITNESS_ROWS } from "@/data/landing-content";

const PILLAR_ACCENT: Record<string, string> = {
  india: "border-t-ember-500",
  china: "border-t-jade-500",
  japan: "border-t-gold-400"
};

const BADGE_ACCENT: Record<string, string> = {
  india: "bg-ember-500/20 text-ember-300",
  china: "bg-jade-500/20 text-jade-300",
  japan: "bg-gold-400/20 text-gold-300"
};

export function ThreePillarsSection() {
  return (
    <>
      {/* SECTION 3: THE THREE PILLARS */}
      <section
        className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
        id="three-pillars"
      >
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 03 · The Three Pillars"
            title="Three Civilizations. One Complete Operating System."
            intro="SAI rests on three pillars — India, China, and Japan — each offering a complete science of consciousness."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {THREE_PILLARS.map((pillar, idx) => (
              <RevealMotion
                key={pillar.id}
                delay={idx * 0.08}
                className={`flex flex-col overflow-hidden rounded-2xl border border-gold-400/15 border-t-4 ${PILLAR_ACCENT[pillar.id]} bg-obsidian-800/80 shadow-card`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-gold-400/15">
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 31vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" aria-hidden="true">
                      {pillar.emoji}
                    </span>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-mist">
                        {pillar.tag}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-alabaster">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-2 text-sm italic text-slateSand">{pillar.subtitle}</p>

                  <ul className="my-5 flex-1 list-disc space-y-2 pl-5 text-sm text-alabaster">
                    {pillar.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="border-t border-gold-400/15 pt-4 text-sm text-slateSand">
                    {pillar.footerLead}
                    <strong className="text-gold-300">{pillar.footerEmphasis}</strong>
                  </div>
                </div>
              </RevealMotion>
            ))}
          </div>

          <RevealMotion className="mt-10 rounded-2xl border border-gold-400/35 bg-gradient-to-r from-gold-400/15 via-obsidian-800/90 to-jade-500/10 p-7 text-center shadow-glow">
            <span className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-gold-400">
              THE SAI FORMULA
            </span>
            <code className="break-words font-mono text-sm text-alabaster sm:text-lg">
              {SITE_META.formula}
            </code>
          </RevealMotion>
        </div>
      </section>

      {/* SECTION 4: THE TRIPLE WITNESS */}
      <section className="py-20 sm:py-24" id="triple-witness">
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionHeading
            centered
            kicker="Section 04 · The Triple Witness"
            title="Why Your Wish Has Never Been Fully Recognized"
            intro="Your wish has been incomplete because it was witnessed by only one part of reality. SAI corrects this with the Triple Witness — three witnesses standing between you and the cosmic processor, one from each civilization:"
          />

          <TripleWitnessDiagram />

          <div className="overflow-x-auto rounded-2xl border border-gold-400/15 bg-obsidian-800/80 shadow-card">
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="bg-gold-400/5 font-mono text-xs uppercase tracking-wider text-gold-400">
                  <th className="border-b border-gold-400/15 px-5 py-4">Witness</th>
                  <th className="border-b border-gold-400/15 px-5 py-4">Civilization</th>
                  <th className="border-b border-gold-400/15 px-5 py-4">Function</th>
                </tr>
              </thead>
              <tbody>
                {TRIPLE_WITNESS_ROWS.map((row) => (
                  <tr
                    key={row.witness}
                    className="border-b border-gold-400/10 last:border-none hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4 font-semibold text-alabaster">{row.witness}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${BADGE_ACCENT[row.pillarId]}`}
                      >
                        {row.civilization}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slateSand">{row.functionText}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center font-serif text-2xl text-alabaster">
            When all three recognize your wish, it is no longer a lonely thought.{" "}
            <span className="text-gold-300">
              It is a recognized intention — acknowledged across consciousness, flow, and lineage.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
