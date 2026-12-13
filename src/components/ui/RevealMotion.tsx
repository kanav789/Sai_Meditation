"use client";

import { motion, useReducedMotion } from "framer-motion";
import React from "react";

interface RevealMotionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealMotion({ children, className = "", delay = 0 }: RevealMotionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
