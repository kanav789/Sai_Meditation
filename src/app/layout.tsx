import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans
} from "next/font/google";
import React from "react";
import { ScanModalProvider } from "@/components/ui/ScanModalProvider";
import { buildLandingMetadata, buildStructuredData } from "@/lib/metadata";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const metadata: Metadata = {
  ...buildLandingMetadata(),
  icons: {
    icon: "/icons/sai-mark.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = buildStructuredData();

  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased selection:bg-gold-400/30 selection:text-gold-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-28 -top-40 h-[520px] w-[520px] rounded-full bg-gold-400/15 blur-[120px]" />
          <div className="absolute -left-40 top-[42%] h-[460px] w-[460px] rounded-full bg-jade-500/10 blur-[120px]" />
          <div className="absolute -bottom-44 right-[12%] h-[480px] w-[480px] rounded-full bg-ember-500/10 blur-[120px]" />
          <div className="cosmic-grid-overlay absolute inset-0" />
        </div>
        <ScanModalProvider>{children}</ScanModalProvider>
      </body>
    </html>
  );
}
