"use client";

import React from "react";
import { useScanModalContext } from "@/components/ui/ScanModalProvider";

interface ScanTriggerButtonProps {
  label: string;
  desireName?: string;
  className?: string;
}

export function ScanTriggerButton({
  label,
  desireName = "",
  className = ""
}: ScanTriggerButtonProps) {
  const { openScanModal } = useScanModalContext();

  return (
    <button
      type="button"
      onClick={() => openScanModal(desireName)}
      className={className}
    >
      {label}
    </button>
  );
}
