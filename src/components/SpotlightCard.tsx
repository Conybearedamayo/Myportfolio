"use client";

import React from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: "cyan" | "purple" | "emerald";
  delay?: number;
  id?: string;
}

export function SpotlightCard({
  children,
  className = "",
  id,
}: SpotlightCardProps) {
  return (
    <section
      id={id}
      className={`relative min-w-0 overflow-hidden rounded-2xl border border-zinc-200/85 bg-white/95 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-200 hover:border-zinc-300 hover:shadow-[0_6px_22px_rgba(15,23,42,0.06)] dark:border-zinc-800/85 dark:bg-[#11151E]/95 dark:shadow-none dark:hover:border-zinc-700 ${className}`}
    >
      <div className="relative z-10 min-w-0">{children}</div>
    </section>
  );
}
