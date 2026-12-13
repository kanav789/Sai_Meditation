import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import React from "react";
import { RevealMotion } from "@/components/ui/RevealMotion";
import { ScanTriggerButton } from "@/components/ui/ScanTriggerButton";
import { SacredMandalaSvg } from "@/components/visualizations/SacredMandalaSvg";
import { SITE_META } from "@/data/landing-content";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24" id="hero">
      <div className="mx-auto grid w-[min(1180px,92vw)] items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold text-gold-300">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            <span>{SITE_META.eyebrow}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.12] text-alabaster sm:text-5xl lg:text-[3.4rem]">
            {SITE_META.heroHeadlineMain}
            <span className="mt-1 block bg-gradient-to-r from-gold-300 via-ember-300 to-jade-300 bg-clip-text text-transparent">
              {SITE_META.heroHeadlineAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slateSand sm:text-lg">
            {SITE_META.heroSubheadline}
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <ScanTriggerButton
              label={SITE_META.heroCta}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-semibold text-obsidian-950 shadow-glow transition hover:-translate-y-0.5 sm:text-base"
            />
            <a
              href="#scan-report"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-alabaster transition hover:border-gold-400 hover:bg-gold-400/10 sm:text-base"
            >
              <span>Explore the Scan Report</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-6 max-w-xl border-l-2 border-gold-400 pl-4 text-sm leading-relaxed text-mist">
            {SITE_META.heroSupporting}
          </p>

          <div
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
            aria-label="SAI System Parameters"
          >
            {[
              { value: "1", label: "Chosen Desire" },
              { value: "3", label: "Civilizations" },
              { value: "5", label: "Cosmic Inputs" },
              { value: "108", label: "Days · 27m/Day" }
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-gold-400/15 bg-obsidian-800/75 px-3 py-3 text-center"
              >
                <strong className="block font-display text-xl text-gold-400">
                  {item.value}
                </strong>
                <span className="text-[11px] uppercase tracking-wider text-slateSand">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <RevealMotion className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-gold-400/30 bg-obsidian-900/90 p-5 shadow-card shadow-glow">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold-400/15">
              <Image
                src="/images/hero-cosmic.avif"
                alt="Luminous golden sacred lotus-yantra mandala intersected by orbital neutrino waves representing Indian, Chinese, and Japanese spiritual sciences"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian-950/20">
                <SacredMandalaSvg className="h-64 w-64 opacity-85 drop-shadow-[0_0_24px_rgba(232,201,122,0.3)] sm:h-72 sm:w-72" />
              </div>
            </div>

            <div className="mt-4 border-t border-gold-400/15 pt-4 text-center">
              <div className="mb-2 flex flex-wrap justify-center gap-2 text-xs font-semibold">
                <span className="rounded-full border border-ember-500/40 bg-ember-500/15 px-3 py-1 text-ember-300">
                  India · Mechanism
                </span>
                <span className="rounded-full border border-jade-500/40 bg-jade-500/15 px-3 py-1 text-jade-300">
                  China · Flow
                </span>
                <span className="rounded-full border border-gold-400/40 bg-gold-400/15 px-3 py-1 text-gold-300">
                  Japan · Practice
                </span>
              </div>
              <p className="font-mono text-xs text-slateSand">
                |Pure Heart + Golden Kosha| × Triple Witness × 7 Seconds
              </p>
            </div>
          </div>
        </RevealMotion>
      </div>
    </section>
  );
}
