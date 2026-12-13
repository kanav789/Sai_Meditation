import Image from "next/image";
import React from "react";
import { RevealMotion } from "@/components/ui/RevealMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PRESCRIPTION_LAYERS,
  REPORT_SECTIONS,
  SCAN_INPUTS
} from "@/data/landing-content";

export function ScanReportSection() {
  return (
    <section
      className="border-y border-gold-400/10 bg-obsidian-900/75 py-20 sm:py-24"
      id="scan-report"
    >
      <div className="mx-auto w-[min(1180px,92vw)]">
        <SectionHeading
          centered
          kicker="Section 05 · The Scan Report"
          title="Your Personal Cosmic Blueprint — The SAI Scan Report"
          intro="The SAI Scan Report is the heart of the entire program. It is a personalized diagnostic document built from five inputs, analysed through the lens of your one chosen desire:"
        />

        <div className="mb-12 grid items-center gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <RevealMotion className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold-400/25 shadow-card">
            <Image
              src="/images/scan-blueprint.avif"
              alt="Luminous golden astrolabe and five concentric aura and orbital resonance rings representing the five inputs of the SAI Scan Report"
              fill
              sizes="(max-width: 1024px) 92vw, 38vw"
              className="object-cover"
            />
          </RevealMotion>

          <div className="overflow-x-auto rounded-2xl border border-gold-400/15 bg-obsidian-800/80 shadow-card">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-gold-400/5 font-mono text-xs uppercase tracking-wider text-gold-400">
                  <th className="border-b border-gold-400/15 px-5 py-3.5">Input</th>
                  <th className="border-b border-gold-400/15 px-5 py-3.5">What It Reveals</th>
                </tr>
              </thead>
              <tbody>
                {SCAN_INPUTS.map((row) => (
                  <tr
                    key={row.input}
                    className="border-b border-gold-400/10 last:border-none hover:bg-white/[0.02]"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-alabaster">
                      {row.input}
                    </td>
                    <td className="px-5 py-3.5 text-slateSand">{row.reveals}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-6 text-center font-display text-xl text-gold-300 sm:text-2xl">
            The Report Contains Eight Sections
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REPORT_SECTIONS.map((sec) => (
              <div
                key={sec.number}
                className={`rounded-xl border p-5 ${
                  sec.highlight
                    ? "border-gold-400/40 bg-gold-400/10"
                    : "border-gold-400/15 bg-obsidian-800/75"
                }`}
              >
                <span className="font-mono text-xs text-gold-400">{sec.number}</span>
                <h4 className="mt-1 font-display text-base font-semibold text-alabaster">
                  {sec.title}
                </h4>
                <p className="mt-1.5 text-sm text-slateSand">{sec.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-6 text-center font-display text-xl text-gold-300 sm:text-2xl">
            The Prescription — Your Custom 108-Day Protocol
          </h3>
          <div className="grid gap-5 lg:grid-cols-3">
            {PRESCRIPTION_LAYERS.map((layer) => (
              <article
                key={layer.badge}
                className="rounded-2xl border border-gold-400/15 bg-obsidian-800/80 p-6 shadow-card"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-gold-400">
                  {layer.badge}
                </span>
                <h4 className="mt-1 font-display text-lg font-semibold text-alabaster">
                  {layer.title}
                </h4>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slateSand">
                  {layer.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
