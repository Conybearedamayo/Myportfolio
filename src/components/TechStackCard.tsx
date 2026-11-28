"use client";

import React, { useState } from "react";
import { Layers } from "lucide-react";
import { TECH_STACK, type TechItem } from "@/lib/profile";
import { SpotlightCard } from "./SpotlightCard";

const CATEGORIES: Array<"All" | TechItem["category"]> = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

const DOT_STYLES: Record<TechItem["category"], string> = {
  Frontend: "bg-teal-600 dark:bg-teal-400",
  Backend: "bg-indigo-600 dark:bg-indigo-400",
  Database: "bg-emerald-600 dark:bg-emerald-400",
  Tools: "bg-zinc-500 dark:bg-zinc-400",
};

export function TechStackCard() {
  const [filter, setFilter] = useState<"All" | TechItem["category"]>("All");
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  const visibleItems =
    filter === "All"
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === filter);

  return (
    <SpotlightCard className="p-4 sm:p-5">
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Tech Stack
            </h2>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Core tools &amp; frameworks
            </p>
          </div>
        </div>
        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          {TECH_STACK.length}
        </span>
      </div>

      {/* Category filter tabs — single swipeable row on mobile */}
      <div className="no-scrollbar -mx-1 mb-3.5 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:flex-wrap sm:gap-1 sm:overflow-visible sm:px-0 sm:pb-0">
        {CATEGORIES.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 text-[11px] font-medium transition active:scale-95 sm:min-h-[34px] sm:px-2.5 ${
                active
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Tactile tech badges */}
      <div className="flex flex-wrap gap-1.5">
        {visibleItems.map((tech) => {
          const isSelected = selectedTech?.name === tech.name;
          return (
            <button
              key={tech.name}
              type="button"
              onClick={() => setSelectedTech(isSelected ? null : tech)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition active:scale-95 sm:min-h-[36px] ${
                isSelected
                  ? "border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-200"
                  : "border-zinc-200 bg-zinc-50/90 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[tech.category]}`}
              />
              {tech.name}
            </button>
          );
        })}
      </div>

      {/* Subtle readout */}
      <div className="mt-3.5 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2.5 text-xs dark:border-zinc-800 dark:bg-[#0B0D11]/75">
        {selectedTech ? (
          <div>
            <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">
              {selectedTech.name}
            </span>
            <span className="mx-1.5 text-zinc-400">—</span>
            <span className="text-zinc-700 dark:text-zinc-300">
              {selectedTech.tagline}
            </span>
          </div>
        ) : (
          <p className="text-zinc-500 dark:text-zinc-400">
            Select a technology to see how I use it in production.
          </p>
        )}
      </div>
    </SpotlightCard>
  );
}
