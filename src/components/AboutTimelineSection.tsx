"use client";

import React, { useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  Code2,
  GraduationCap,
} from "lucide-react";
import { DEVELOPER_PROFILE, TIMELINE_MILESTONES } from "@/lib/profile";
import { SpotlightCard } from "./SpotlightCard";

export function AboutTimelineSection() {
  const [activeId, setActiveId] = useState<string>(TIMELINE_MILESTONES[0].id);

  return (
    <SpotlightCard
      id="about"
      delay={0.08}
      className="scroll-mt-20 p-4 sm:p-6 md:scroll-mt-24"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <Code2 className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            About &amp; Background
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            BSIT Foundation · TESDA Creative Web Design · Full-Stack Workflow
          </p>
        </div>
      </div>

      {/* Education & Credential cards */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 dark:border-zinc-800 dark:bg-[#0B0D11]/75">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            <GraduationCap className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
            Education
          </div>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {DEVELOPER_PROFILE.education}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Software engineering fundamentals, relational database modeling, and
            full-stack web systems.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 dark:border-zinc-800 dark:bg-[#0B0D11]/75">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400">
            <Award className="h-4 w-4" />
            Certification
          </div>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {DEVELOPER_PROFILE.certification}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Focused on responsive layout ergonomics, visual hierarchy, and clean
            design-to-code delivery.
          </p>
        </div>
      </div>

      {/* Interactive Vertical Milestone Timeline */}
      <div className="mt-6">
        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Milestone Timeline
        </p>

        <div className="relative space-y-3 pl-6 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
          {TIMELINE_MILESTONES.map((item) => {
            const isOpen = activeId === item.id;
            return (
              <div key={item.id} className="relative">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-4 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-white transition-colors dark:bg-[#12151C] ${
                    isOpen
                      ? "border-teal-700 dark:border-teal-400"
                      : "border-zinc-300 dark:border-zinc-700"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isOpen
                        ? "bg-teal-700 dark:bg-teal-400"
                        : "bg-zinc-300 dark:bg-zinc-600"
                    }`}
                  />
                </span>

                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    isOpen
                      ? "border-zinc-300 bg-zinc-50/90 dark:border-zinc-700 dark:bg-[#0B0D11]/90"
                      : "border-zinc-200/80 bg-white hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-[#12151C] dark:hover:border-zinc-700"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-teal-700 dark:text-teal-400">
                      {item.period}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        {item.badge}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-teal-600 dark:text-teal-400" : ""
                        }`}
                      />
                    </div>
                  </div>

                  <h3 className="mt-1.5 text-sm font-bold text-zinc-900 dark:text-zinc-100 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.organization}
                  </p>

                  {isOpen && (
                    <div className="mt-3 space-y-2.5 border-t border-zinc-200 pt-3 dark:border-zinc-800">
                      <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-sm">
                        {item.summary}
                      </p>
                      <ul className="space-y-1.5">
                        {item.highlights.map((hl, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </SpotlightCard>
  );
}
