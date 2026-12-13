import React from "react";
import { DesireSelectorGrid } from "@/components/sections/DesireSelectorGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TRACK_COMPONENTS, TWELVE_DESIRES } from "@/data/landing-content";

export function DesiresSection() {
  return (
    <section className="py-20 sm:py-24" id="twelve-desires">
      <div className="mx-auto w-[min(1180px,92vw)]">
        <SectionHeading
          centered
          kicker="Section 06 · The Twelve Desires"
          title="Choose Your One Desire"
          intro="At registration, you select ONE desire from twelve life domains. Your entire 108-day program is then built exclusively for that desire."
        />

        <DesireSelectorGrid />

        <p className="mx-auto mt-10 max-w-2xl text-center font-serif text-2xl text-alabaster">
          You pick ONE.{" "}
          <span className="text-gold-300">The entire program is built for that ONE.</span>
        </p>
      </div>
    </section>
  );
}

export function DesireTracksSection() {
  return (
    <section className="py-20 sm:py-24" id="desire-tracks">
      <div className="mx-auto w-[min(1180px,92vw)]">
        <SectionHeading
          centered
          kicker="Section 10 · The 12 Desire Tracks"
          title="Twelve Complete 108-Day Programs — One for Each Desire"
          intro="Each desire gets its own complete 108-day protocol — same core SAI method, but the wish, purification, alignment, practices, and proof are all specific to that desire."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="overflow-x-auto rounded-2xl border border-gold-400/15 bg-obsidian-800/80 shadow-card">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-gold-400/5 font-mono text-xs uppercase tracking-wider text-gold-400">
                  <th className="border-b border-gold-400/15 px-5 py-3.5">#</th>
                  <th className="border-b border-gold-400/15 px-5 py-3.5">Desire</th>
                  <th className="border-b border-gold-400/15 px-5 py-3.5">
                    108-Day Program Name
                  </th>
                </tr>
              </thead>
              <tbody>
                {TWELVE_DESIRES.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-gold-400/10 last:border-none hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-3 font-mono text-xs text-mist">{row.id}</td>
                    <td className="px-5 py-3 text-slateSand">{row.desire}</td>
                    <td className="px-5 py-3 font-semibold text-gold-300">
                      {row.programName}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="rounded-2xl border border-gold-400/20 bg-obsidian-800/80 p-6 shadow-card">
            <h3 className="font-display text-lg font-semibold text-gold-300">
              Each Track Contains
            </h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-slateSand">
              {TRACK_COMPONENTS.map((item) => (
                <li key={item.label}>
                  <strong className="text-alabaster">{item.label}</strong> — {item.description}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
