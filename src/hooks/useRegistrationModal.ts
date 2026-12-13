"use client";

import { useCallback, useState } from "react";

export function useRegistrationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedDesire, setPreselectedDesire] = useState<string>("");

  const openModal = useCallback((desireName = "") => {
    setPreselectedDesire(desireName);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    preselectedDesire,
    openModal,
    closeModal
  };
}
