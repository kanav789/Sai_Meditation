"use client";

import React from "react";
import { useScanModalContext } from "@/components/ui/ScanModalProvider";
import { TWELVE_DESIRES } from "@/data/landing-content";

export function DesireSelectorGrid() {
  const { openScanModal } = useScanModalContext();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {TWELVE_DESIRES.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => openScanModal(item.desire)}
          className="group flex flex-col rounded-2xl border border-gold-400/15 bg-obsidian-800/75 p-5 text-left transition hover:-translate-y-1 hover:border-gold-400 hover:bg-obsidian-700/80"
        >
          <span className="font-mono text-xs text-gold-400">
            {String(item.id).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-display text-base font-semibold text-alabaster">
            {item.desire}
          </h3>
          <p className="mt-2 flex-1 text-sm text-slateSand">{item.promise}</p>
          <span className="mt-4 text-xs font-semibold text-gold-300 transition group-hover:translate-x-0.5">
            Select for SAI Scan →
          </span>
        </button>
      ))}
    </div>
  );
}
