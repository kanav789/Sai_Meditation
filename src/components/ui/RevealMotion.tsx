"use client";

import { domAnimation, LazyMotion, m, useReducedMotion } from "framer-motion";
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
    <LazyMotion features={domAnimation} strict>
      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
