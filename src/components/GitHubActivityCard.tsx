"use client";

import React from "react";
import { ArrowUpRight, Flame, GitCommitHorizontal, Github } from "lucide-react";
import type { GitHubActivityData } from "@/lib/github";
import { DEVELOPER_PROFILE } from "@/lib/profile";
import { SpotlightCard } from "./SpotlightCard";

interface GitHubActivityCardProps {
  activity: GitHubActivityData;
}

const CELL_COLORS = [
  "bg-zinc-200/80 dark:bg-zinc-800/80",
  "bg-emerald-200 dark:bg-emerald-950",
  "bg-emerald-400 dark:bg-emerald-800",
  "bg-emerald-500 dark:bg-emerald-600",
  "bg-emerald-700 dark:bg-emerald-400",
];

export function GitHubActivityCard({ activity }: GitHubActivityCardProps) {
  return (
    <SpotlightCard delay={0.12} className="p-4 sm:p-5">
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Github className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              GitHub Activity
            </h2>
            <p className="truncate font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              @{activity.username}
            </p>
          </div>
        </div>

        <a
          href={DEVELOPER_PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Conybeare's GitHub Profile"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {/* Authentic GitHub-style Contribution Grid */}
      <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-[#0B0D11]/75">
        <div
          className="grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${activity.heatmap.length}, minmax(0, 1fr))`,
          }}
        >
          {activity.heatmap.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1">
              {week.map((level, dIdx) => (
                <span
                  key={`${wIdx}-${dIdx}`}
                  title={`Activity level ${level}/4`}
                  className={`aspect-square w-full rounded-[3px] ${
                    CELL_COLORS[level] ?? CELL_COLORS[0]
                  }`}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-500 dark:text-zinc-400">
          <span>Last 14 weeks</span>
          <div className="flex items-center gap-1">
            <span>Less</span>
            {CELL_COLORS.map((cls, i) => (
              <span key={i} className={`h-2.5 w-2.5 rounded-[2px] ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Compact stats row */}
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-2 py-2 dark:border-zinc-800 dark:bg-[#0B0D11]/75">
          <p className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">
            {activity.totalCommitsYear}
          </p>
          <p className="mt-0.5 flex items-center justify-center gap-1 text-[10px] text-zinc-500 dark:text-zinc-400">
            <GitCommitHorizontal className="h-3 w-3" />
            Commits
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-2 py-2 dark:border-zinc-800 dark:bg-[#0B0D11]/75">
          <p className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">
            {activity.publicRepos}
          </p>
          <p className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
            Repos
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-2 py-2 dark:border-zinc-800 dark:bg-[#0B0D11]/75">
          <p className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
            {activity.currentStreak}d
          </p>
          <p className="mt-0.5 flex items-center justify-center gap-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
            <Flame className="h-3 w-3 text-amber-500" />
            Streak
          </p>
        </div>
      </div>
    </SpotlightCard>
  );
}
