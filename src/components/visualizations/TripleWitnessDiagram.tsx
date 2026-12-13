import React from "react";

export function TripleWitnessDiagram() {
  return (
    <div className="mx-auto mb-10 max-w-2xl rounded-2xl border border-gold-400/20 bg-obsidian-800/70 p-6 shadow-card">
      <svg
        viewBox="0 0 640 240"
        className="h-auto w-full"
        role="img"
        aria-label="Triple Witness Resonance connecting Narada Muni, The Tao, and Kami / Ancestors around your sealed 7-second wish"
      >
        <defs>
          <linearGradient id="triLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D97742" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#E8C97A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#3FA890" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Resonance Triangle */}
        <polygon
          points="320,36 128,188 512,188"
          fill="rgba(232,201,122,0.04)"
          stroke="url(#triLine)"
          strokeWidth="1.6"
        />
        <line
          x1="320"
          y1="36"
          x2="320"
          y2="132"
          stroke="rgba(232,201,122,0.35)"
          strokeDasharray="4 4"
        />
        <line
          x1="128"
          y1="188"
          x2="320"
          y2="132"
          stroke="rgba(217,119,66,0.35)"
          strokeDasharray="4 4"
        />
        <line
          x1="512"
          y1="188"
          x2="320"
          y2="132"
          stroke="rgba(63,168,144,0.35)"
          strokeDasharray="4 4"
        />

        {/* Center Intention Core */}
        <circle
          cx="320"
          cy="132"
          r="34"
          fill="#0B0F1B"
          stroke="#E8C97A"
          strokeWidth="2"
        />
        <text
          x="320"
          y="128"
          textAnchor="middle"
          fill="#F5DE9C"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          7s SEAL
        </text>
        <text
          x="320"
          y="144"
          textAnchor="middle"
          fill="#B0B7C7"
          fontSize="9"
          fontFamily="sans-serif"
        >
          Recognized Wish
        </text>

        {/* Top Node: India */}
        <g transform="translate(320,36)">
          <rect
            x="-86"
            y="-22"
            width="172"
            height="44"
            rx="22"
            fill="#101626"
            stroke="#D97742"
            strokeWidth="1.5"
          />
          <text
            y="-2"
            textAnchor="middle"
            fill="#F4F1EA"
            fontSize="12"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            Narada Muni · India
          </text>
          <text
            y="13"
            textAnchor="middle"
            fill="#F2A97E"
            fontSize="10"
            fontFamily="monospace"
          >
            Conscious Witness
          </text>
        </g>

        {/* Bottom Left Node: Japan */}
        <g transform="translate(128,188)">
          <rect
            x="-96"
            y="-22"
            width="192"
            height="44"
            rx="22"
            fill="#101626"
            stroke="#E8C97A"
            strokeWidth="1.5"
          />
          <text
            y="-2"
            textAnchor="middle"
            fill="#F4F1EA"
            fontSize="12"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            Kami / Ancestors · Japan
          </text>
          <text
            y="13"
            textAnchor="middle"
            fill="#F5DE9C"
            fontSize="10"
            fontFamily="monospace"
          >
            Lineage Witness
          </text>
        </g>

        {/* Bottom Right Node: China */}
        <g transform="translate(512,188)">
          <rect
            x="-86"
            y="-22"
            width="172"
            height="44"
            rx="22"
            fill="#101626"
            stroke="#3FA890"
            strokeWidth="1.5"
          />
          <text
            y="-2"
            textAnchor="middle"
            fill="#F4F1EA"
            fontSize="12"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            The Tao · China
          </text>
          <text
            y="13"
            textAnchor="middle"
            fill="#83DEC9"
            fontSize="10"
            fontFamily="monospace"
          >
            Flow Witness
          </text>
        </g>
      </svg>
    </div>
  );
}
