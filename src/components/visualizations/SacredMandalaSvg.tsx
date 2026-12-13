import React from "react";

export function SacredMandalaSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      className={className}
      role="img"
      aria-label="SAI Sacred Resonance Geometry combining Heart Chakra, Vijnanamaya Kosha, and Triple Witness"
    >
      <defs>
        <radialGradient id="saiCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8C97A" stopOpacity="0.35" />
          <stop offset="55%" stopColor="#D97742" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#07090F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="210" r="195" fill="url(#saiCoreGlow)" />
      <circle
        cx="210"
        cy="210"
        r="186"
        fill="none"
        stroke="rgba(232,201,122,0.28)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="210"
        cy="210"
        r="146"
        fill="none"
        stroke="rgba(63,168,144,0.34)"
        strokeWidth="1.2"
      />
      <circle
        cx="210"
        cy="210"
        r="104"
        fill="none"
        stroke="rgba(232,201,122,0.5)"
        strokeWidth="1.4"
      />
      <polygon
        points="210,56 343,286 77,286"
        fill="none"
        stroke="rgba(232,201,122,0.58)"
        strokeWidth="1.4"
      />
      <polygon
        points="210,364 343,134 77,134"
        fill="none"
        stroke="rgba(217,119,66,0.45)"
        strokeWidth="1.3"
      />
      <path
        d="M 210 138 A 72 72 0 1 1 168 152"
        fill="none"
        stroke="#F4F1EA"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.82"
      />
      <circle
        cx="210"
        cy="210"
        r="34"
        fill="rgba(12,16,28,0.9)"
        stroke="#E8C97A"
        strokeWidth="2"
      />
      <circle cx="210" cy="210" r="10" fill="#E8C97A" />
    </svg>
  );
}
