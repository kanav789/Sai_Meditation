import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { PrintFrameworkButton } from "@/components/ui/PrintFrameworkButton";
import {
  FAILURE_MODES,
  FOUR_PHASES,
  NINE_DAY_CYCLE,
  SITE_META,
  THREE_PILLARS,
  TRIPLE_WITNESS_ROWS,
  TWELVE_DESIRES
} from "@/data/landing-content";

export const metadata: Metadata = {
  title: "SAI Master Framework — Supreme Alternative Intensity System",
  description:
    "Printable reference framework for the 108-day scan-based SAI Meditation protocol combining Indian, Chinese, and Japanese spiritual sciences.",
  alternates: {
    canonical: "/framework"
  }
};

export default function FrameworkPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] px-4 py-8 text-[#141824] print:bg-white print:p-0">
      <div className="no-print mx-auto mb-5 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#d8d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#141824] hover:border-[#9a7420]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to SAI Meditation</span>
        </Link>
        <PrintFrameworkButton />
      </div>

      <main className="mx-auto max-w-4xl border border-[#d8d2c5] bg-white p-8 shadow-sm sm:p-12 print:border-none print:p-2 print:shadow-none">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7420]">
          SAI Meditation · Master Reference Framework
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#141824]">
          {SITE_META.systemName}
        </h1>
        <p className="mt-2 text-sm text-[#4b5568]">
          <strong>One Desire. 108 Days. A Personalized Metaphysical Technology for Fulfilment.</strong>{" "}
          · India&apos;s Mechanism • China&apos;s Flow • Japan&apos;s Practice
        </p>

        <div className="my-6 border border-[#dfd3b8] bg-[#f6f2e9] px-5 py-4 text-center font-mono text-sm">
          {SITE_META.formula}
        </div>

        <section className="mt-8">
          <h2 className="border-b border-[#d8d2c5] pb-2 font-display text-xl font-semibold">
            1. The Three Pillars
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {THREE_PILLARS.map((p) => (
              <div key={p.id} className="border border-[#d8d2c5] bg-[#fcfbf8] p-4">
                <h3 className="font-display text-base font-semibold">
                  {p.emoji} {p.title}
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#4b5568]">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="border-b border-[#d8d2c5] pb-2 font-display text-xl font-semibold">
            2. The Triple Witness
          </h2>
          <table className="mt-3 w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#f6f2e9]">
                <th className="border border-[#d8d2c5] p-2.5">Witness</th>
                <th className="border border-[#d8d2c5] p-2.5">Civilization</th>
                <th className="border border-[#d8d2c5] p-2.5">Function</th>
              </tr>
            </thead>
            <tbody>
              {TRIPLE_WITNESS_ROWS.map((row) => (
                <tr key={row.witness}>
                  <td className="border border-[#d8d2c5] p-2.5 font-semibold">{row.witness}</td>
                  <td className="border border-[#d8d2c5] p-2.5">{row.civilization}</td>
                  <td className="border border-[#d8d2c5] p-2.5 text-[#4b5568]">
                    {row.functionText}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-8">
          <h2 className="border-b border-[#d8d2c5] pb-2 font-display text-xl font-semibold">
            3. The 108-Day Four-Phase Architecture (27 Minutes/Day)
          </h2>
          <table className="mt-3 w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#f6f2e9]">
                <th className="border border-[#d8d2c5] p-2.5">Phase</th>
                <th className="border border-[#d8d2c5] p-2.5">Days</th>
                <th className="border border-[#d8d2c5] p-2.5">Name</th>
                <th className="border border-[#d8d2c5] p-2.5">What Happens</th>
              </tr>
            </thead>
            <tbody>
              {FOUR_PHASES.map((p) => (
                <tr key={p.phase}>
                  <td className="border border-[#d8d2c5] p-2.5 font-semibold">{p.phase}</td>
                  <td className="border border-[#d8d2c5] p-2.5">{p.days}</td>
                  <td className="border border-[#d8d2c5] p-2.5">{p.name}</td>
                  <td className="border border-[#d8d2c5] p-2.5 text-[#4b5568]">{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-[#4b5568]">
            <strong>9-Day Micro-Structure (repeats 3× per phase):</strong>{" "}
            {NINE_DAY_CYCLE.map((d) => `${d.day} ${d.name}`).join(" · ")}
          </p>
          <p className="mt-1 text-sm text-[#4b5568]">
            <strong>Daily Commitment:</strong> Morning 15m + Midday 2m + Evening 10m ={" "}
            <strong>27 minutes/day</strong>.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="border-b border-[#d8d2c5] pb-2 font-display text-xl font-semibold">
            4. Twelve 108-Day Tracks &amp; Failure Protocol
          </h2>
          <p className="mt-3 text-sm text-[#4b5568]">
            {TWELVE_DESIRES.map((d) => `${d.id}. ${d.programName}`).join(" · ")}
          </p>
          <p className="mt-2 text-sm text-[#4b5568]">
            <strong>Five Failure Modes (30-60-90 Diagnostic):</strong>{" "}
            {FAILURE_MODES.map((f) => `${f.id}. ${f.mode}`).join(" · ")}
          </p>
        </section>
      </main>
    </div>
  );
}
