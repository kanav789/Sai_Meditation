"use client";

import { Plus } from "lucide-react";
import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/landing-content";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-xl border border-gold-400/15 bg-obsidian-800/80"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-alabaster transition hover:text-gold-300 sm:text-base"
            >
              <span>{item.question}</span>
              <Plus
                className={`h-5 w-5 shrink-0 text-gold-400 transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen ? (
              <div className="border-t border-gold-400/10 px-5 pb-4 pt-3 text-sm leading-relaxed text-slateSand">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
