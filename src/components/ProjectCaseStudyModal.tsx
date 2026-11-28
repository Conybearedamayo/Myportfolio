"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Heart,
  Layers,
  Target,
  X,
} from "lucide-react";
import type { Project } from "@/db/schema";

interface ProjectCaseStudyModalProps {
  project: Project | null;
  likes: number;
  hasUpvoted: boolean;
  onUpvote: (projectId: number) => void;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  likes,
  hasUpvoted,
  onUpvote,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/50 backdrop-blur-sm dark:bg-black/70"
          />

          {/* Modal container */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#12151C] sm:max-h-[88vh] sm:rounded-2xl"
          >
            {/* Mobile handle */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1.5 w-12 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-medium text-teal-800 dark:border-teal-900 dark:bg-teal-950/60 dark:text-teal-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    Case Study
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:space-y-5 sm:px-7 sm:py-5">
              {/* Live Screenshot Preview */}
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                <img
                  src={`/projects/${project.slug}.png`}
                  alt={`${project.title} preview screenshot`}
                  onError={(e) => {
                    e.currentTarget.parentElement!.style.display = "none";
                  }}
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>

              {/* Problem Statement */}
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-[#0B0D11]/80">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                  <Target className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  Problem Statement
                </div>
                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.problemStatement}
                </p>
              </div>

              {/* Architecture & Solution */}
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-[#0B0D11]/80">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                  <Layers className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  Architecture &amp; Solution
                </div>
                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.architectureSolution}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Key Features
                </div>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.keyFeatures.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-zinc-200 bg-white p-3 text-xs leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-[#0B0D11]/50 dark:text-zinc-300 sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                  <Cpu className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  Technologies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex items-center justify-between gap-2 border-t border-zinc-200 bg-zinc-50/90 px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] dark:border-zinc-800 dark:bg-[#0B0D11]/90 sm:px-7 sm:py-4">
              <button
                type="button"
                onClick={() => onUpvote(project.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition active:scale-95 sm:gap-2 sm:px-4 ${
                  hasUpvoted
                    ? "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-rose-300 hover:text-rose-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${hasUpvoted ? "fill-rose-500 text-rose-500" : ""}`}
                />
                <span className="font-mono text-xs sm:text-sm">{likes}</span>
                <span className="hidden sm:inline">Upvote</span>
              </button>

              <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <Github className="h-4 w-4" />
                    <span className="sm:hidden">Code</span>
                    <span className="hidden sm:inline">Source</span>
                  </a>
                )}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:flex-none sm:gap-2 sm:px-4 sm:text-sm"
                >
                  <span className="truncate sm:hidden">Live Site</span>
                  <span className="hidden sm:inline">Visit Live Site</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
