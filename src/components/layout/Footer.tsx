import React from "react";
import { FooterLegalButtons } from "@/components/layout/FooterLegalButtons";
import { FOOTER_LINKS, SITE_META } from "@/data/landing-content";

export function Footer() {
  return (
    <footer className="border-t border-gold-400/15 bg-[#05070C] py-12">
      <div className="mx-auto flex w-[min(1180px,92vw)] flex-col justify-between gap-8 md:flex-row md:items-start">
        <div className="max-w-md space-y-1.5">
          <p className="font-display text-base font-semibold text-gold-300">
            {SITE_META.brand} — {SITE_META.systemName}
          </p>
          <p className="text-sm text-slateSand">
            One Desire. 108 Days. A Personalized Metaphysical Technology for Fulfilment.
          </p>
          <p className="font-mono text-xs text-mist">
            India&apos;s Mechanism • China&apos;s Flow • Japan&apos;s Practice
          </p>
        </div>

        <nav aria-label="Footer Links" className="flex max-w-lg flex-wrap gap-x-5 gap-y-3">
          {FOOTER_LINKS.map((item) =>
            item.kind === "anchor" ? (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-slateSand transition hover:text-gold-400"
              >
                {item.label}
              </a>
            ) : (
              <FooterLegalButtons
                key={item.label}
                label={item.label}
                modalKey={item.modalKey}
              />
            )
          )}
        </nav>
      </div>
    </footer>
  );
}
