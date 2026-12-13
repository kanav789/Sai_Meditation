"use client";

import { X } from "lucide-react";
import React, { useState } from "react";

type ModalKey = "contact" | "privacy" | "terms";

const MODAL_COPY: Record<
  ModalKey,
  { kicker: string; title: string; paragraphs: string[] }
> = {
  contact: {
    kicker: "Support & Guidance",
    title: "Contact SAI Meditation",
    paragraphs: [
      "Have questions before selecting your one desire or preparing your five cosmic inputs?",
      "Scan Report Turnaround: 48–72 hours after receiving your complete inputs (birth details, names, photograph, and 11 intake answers).",
      "Inquiries: guidance@saimeditation.org"
    ]
  },
  privacy: {
    kicker: "Strict Confidentiality",
    title: "Privacy Policy",
    paragraphs: [
      "All personal details, Scan Reports, and program materials are strictly confidential.",
      "Your birth details, family names, recent photograph, and 11 intake responses are used exclusively to generate your personalized SAI Scan Report and 108-day protocol."
    ]
  },
  terms: {
    kicker: "Scope & Integrity",
    title: "Terms of Service",
    paragraphs: [
      "SAI Meditation is a structured 108-day metaphysical and contemplative practice combining Indian, Chinese, and Japanese spiritual sciences.",
      "SAI does not claim instant wealth without effort, a guaranteed soulmate by a fixed date, or immunity from difficulty, and is not a replacement for medical, financial, or professional advice."
    ]
  }
};

export function FooterLegalButtons({ label, modalKey }: { label: string; modalKey: ModalKey }) {
  const [open, setOpen] = useState(false);
  const content = MODAL_COPY[modalKey];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-sm text-slateSand transition hover:text-gold-400"
      >
        {label}
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`info-title-${modalKey}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-gold-400/35 bg-[#0E1424] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close information modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold-400/20 bg-white/5 text-alabaster hover:border-gold-400"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-400">
              {content.kicker}
            </span>
            <h3 id={`info-title-${modalKey}`} className="mt-1 font-display text-xl text-alabaster">
              {content.title}
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slateSand">
              {content.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
