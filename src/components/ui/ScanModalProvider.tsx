"use client";

import dynamic from "next/dynamic";
import React, { createContext, useContext } from "react";
import { useRegistrationModal } from "@/hooks/useRegistrationModal";

const RegistrationModal = dynamic(() => import("@/components/ui/RegistrationModal"), {
  ssr: false
});

interface ScanModalContextValue {
  openScanModal: (desireName?: string) => void;
}

const ScanModalContext = createContext<ScanModalContextValue | null>(null);

export function ScanModalProvider({ children }: { children: React.ReactNode }) {
  const { isOpen, preselectedDesire, openModal, closeModal } = useRegistrationModal();

  return (
    <ScanModalContext.Provider value={{ openScanModal: openModal }}>
      {children}
      {isOpen ? (
        <RegistrationModal
          isOpen={isOpen}
          preselectedDesire={preselectedDesire}
          onClose={closeModal}
        />
      ) : null}
    </ScanModalContext.Provider>
  );
}

export function useScanModalContext() {
  const ctx = useContext(ScanModalContext);
  if (!ctx) {
    throw new Error("useScanModalContext must be used inside ScanModalProvider");
  }
  return ctx;
}
