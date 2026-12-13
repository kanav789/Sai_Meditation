"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { ScanTriggerButton } from "@/components/ui/ScanTriggerButton";
import { NAV_LINKS } from "@/data/landing-content";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/15 bg-obsidian-950/85 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex min-h-[74px] w-[min(1220px,94vw)] items-center justify-between gap-4"
      >
        <Link
          href="#top"
          className="flex items-center gap-3 text-alabaster transition hover:text-gold-300"
          aria-label="SAI Meditation Home"
        >
          <svg
            viewBox="0 0 48 48"
            className="h-9 w-9 shrink-0 text-gold-400"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              opacity="0.55"
            />
            <polygon
              points="24,6 39,34 9,34"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <polygon
              points="24,42 39,14 9,14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              opacity="0.65"
            />
            <circle cx="24" cy="24" r="4.5" fill="currentColor" />
          </svg>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-[0.12em] sm:text-base">
              SAI MEDITATION
            </span>
            <span className="text-[11px] tracking-wide text-mist">
              Supreme Alternative Intensity
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="primary-nav-menu"
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-gold-400/20 p-2 text-alabaster lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div
          id="primary-nav-menu"
          className={`${
            mobileOpen ? "flex" : "hidden"
          } absolute left-0 right-0 top-[74px] flex-col items-start gap-4 border-b border-gold-400/15 bg-obsidian-950/95 p-6 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          <ul className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center lg:gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-slateSand transition hover:text-gold-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ScanTriggerButton
            label="Begin Your SAI Scan"
            className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-5 py-2.5 text-xs font-semibold text-obsidian-950 shadow-glow transition hover:-translate-y-0.5 sm:text-sm"
          />
        </div>
      </nav>
    </header>
  );
}
