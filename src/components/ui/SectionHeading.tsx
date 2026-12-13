import React from "react";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  intro?: React.ReactNode;
  centered?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  intro,
  centered = false
}: SectionHeadingProps) {
  return (
    <div
      className={
        centered
          ? "mx-auto mb-12 max-w-3xl text-center"
          : "mb-12"
      }
    >
      <span className="mb-3 inline-block font-mono text-xs uppercase tracking-[0.18em] text-gold-400">
        {kicker}
      </span>
      <h2 className="font-display text-3xl font-semibold leading-tight text-alabaster sm:text-4xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-base leading-relaxed text-slateSand sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
