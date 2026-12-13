import React from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CtaAndFaqSection } from "@/components/sections/CtaAndFaqSection";
import {
  DesiresSection,
  DesireTracksSection
} from "@/components/sections/DesiresAndTracksSection";
import { DiagnosticsSection } from "@/components/sections/DiagnosticsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection";
import { ScanReportSection } from "@/components/sections/ScanReportSection";
import { ThreePillarsSection } from "@/components/sections/ThreePillarsSection";
import { TrustAndPromiseSection } from "@/components/sections/TrustAndPromiseSection";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <ThreePillarsSection />
        <ScanReportSection />
        <DesiresSection />
        <JourneySection />
        <DiagnosticsSection />
        <DesireTracksSection />
        <TrustAndPromiseSection />
        <CtaAndFaqSection />
      </main>
      <Footer />
    </div>
  );
}
