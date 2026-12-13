"use client";

import { Printer } from "lucide-react";
import React from "react";

export function PrintFrameworkButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-obsidian-950 px-5 py-2.5 text-sm font-semibold text-alabaster transition hover:bg-obsidian-800"
    >
      <Printer className="h-4 w-4 text-gold-400" aria-hidden="true" />
      <span>Save / Print as PDF</span>
    </button>
  );
}
