"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  X,
} from "lucide-react";
import type { Project } from "@/db/schema";
import { DEVELOPER_PROFILE, TECH_STACK } from "@/lib/profile";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  projects: Project[];
}

export function ResumeModal({ open, onClose, projects }: ResumeModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const handlePrintPdf = () => {
    const win = window.open("", "_blank", "width=900,height=1050");
    if (!win) {
      window.print();
      return;
    }

    const grouped = {
      Frontend: TECH_STACK.filter((t) => t.category === "Frontend")
        .map((t) => t.name)
        .join(", "),
      Backend: TECH_STACK.filter((t) => t.category === "Backend")
        .map((t) => t.name)
        .join(", "),
      Database: TECH_STACK.filter((t) => t.category === "Database")
        .map((t) => t.name)
        .join(", "),
      "Tools & Cloud": TECH_STACK.filter((t) => t.category === "Tools")
        .map((t) => t.name)
        .join(", "),
    };

    const projectRows = projects
      .slice(0, 6)
      .map(
        (p) => `
        <div class="proj">
          <div class="proj-head">
            <strong>${p.title}</strong>
            <span class="muted">${p.category} · ${p.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          </div>
          <p>${p.summary}</p>
          <div class="tags">${p.techStack.join(" · ")}</div>
        </div>`
      )
      .join("");

    win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${DEVELOPER_PROFILE.fullName} — Resume</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; color: #18181b; background: #fff; padding: 36px 42px; line-height: 1.45; font-size: 12px; }
    header { border-bottom: 2px solid #0f766e; padding-bottom: 14px; margin-bottom: 18px; }
    h1 { font-size: 24px; letter-spacing: -0.02em; color: #09090b; }
    .role { font-size: 13px; font-weight: 600; color: #0f766e; margin-top: 2px; }
    .meta { margin-top: 8px; color: #52525b; font-size: 11px; display: flex; flex-wrap: wrap; gap: 10px; }
    section { margin-bottom: 16px; }
    h2 { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #0f766e; border-bottom: 1px solid #e4e4e7; padding-bottom: 4px; margin-bottom: 8px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .skills p { margin-bottom: 4px; }
    .proj { margin-bottom: 10px; }
    .proj-head { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
    .muted { color: #71717a; font-size: 10.5px; }
    .tags { color: #0f766e; font-size: 10.5px; font-weight: 600; margin-top: 2px; }
    @media print { body { padding: 18px 24px; } }
  </style>
</head>
<body>
  <header>
    <h1>${DEVELOPER_PROFILE.fullName}</h1>
    <div class="role">${DEVELOPER_PROFILE.role}</div>
    <div class="meta">
      <span>${DEVELOPER_PROFILE.location}</span>
      <span>• ${DEVELOPER_PROFILE.email}</span>
      <span>• ${DEVELOPER_PROFILE.githubUrl}</span>
      <span>• ${DEVELOPER_PROFILE.facebookUrl}</span>
    </div>
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p>${DEVELOPER_PROFILE.tagline} Experienced in delivering live production portals, construction ERPs, AI-assisted systems, and mobile-first e-commerce platforms.</p>
  </section>

  <section>
    <h2>Education &amp; Certification</h2>
    <div class="grid2">
      <div>
        <strong>${DEVELOPER_PROFILE.education}</strong>
        <div class="muted">Software engineering, relational database design, and full-stack web systems.</div>
      </div>
      <div>
        <strong>${DEVELOPER_PROFILE.certification}</strong>
        <div class="muted">Responsive UI/UX layout ergonomics, visual hierarchy, and clean front-end delivery.</div>
      </div>
    </div>
  </section>

  <section class="skills">
    <h2>Technical Skills</h2>
    ${Object.entries(grouped)
      .map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`)
      .join("")}
  </section>

  <section>
    <h2>Selected Deployed Projects</h2>
    ${projectRows}
  </section>

  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`);
    win.document.close();
  };

  const skillGroups = [
    {
      label: "Frontend",
      items: TECH_STACK.filter((t) => t.category === "Frontend"),
    },
    {
      label: "Backend",
      items: TECH_STACK.filter((t) => t.category === "Backend"),
    },
    {
      label: "Database",
      items: TECH_STACK.filter((t) => t.category === "Database"),
    },
    {
      label: "Tools & Cloud",
      items: TECH_STACK.filter((t) => t.category === "Tools"),
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/50 backdrop-blur-sm dark:bg-black/75"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#12151C] sm:max-h-[88vh] sm:rounded-2xl"
          >
            {/* Mobile drag handle */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1.5 w-12 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800 sm:px-7 sm:py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-900 dark:bg-teal-950/60 dark:text-teal-400">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-xl"
                  >
                    Curriculum Vitae / Resume
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    ATS-ready summary · Auto-synced with live projects
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable CV Preview Body */}
            <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4 sm:px-7 sm:py-5">
              {/* Identity Header Card */}
              <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-[#0B0D11]/85 sm:flex-row sm:items-center">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
                  <img
                    src="/conybeare-real.png"
                    alt={DEVELOPER_PROFILE.fullName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {DEVELOPER_PROFILE.fullName}
                  </h4>
                  <p className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">
                    {DEVELOPER_PROFILE.role}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {DEVELOPER_PROFILE.location}
                    </span>
                    <span className="font-mono">{DEVELOPER_PROFILE.email}</span>
                  </div>
                </div>
              </div>

              {/* Credentials */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-[#0B0D11]/60">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {DEVELOPER_PROFILE.education}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-[#0B0D11]/60">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    <Award className="h-3.5 w-3.5" />
                    Certification
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {DEVELOPER_PROFILE.certification}
                  </p>
                </div>
              </div>

              {/* Skills Matrix */}
              <div>
                <h5 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Technical Stack
                </h5>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {skillGroups.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-xl border border-zinc-200 bg-zinc-50/75 p-3 dark:border-zinc-800 dark:bg-[#0B0D11]/70"
                    >
                      <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                        {group.label}
                      </p>
                      <p className="mt-1 font-mono text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {group.items.map((i) => i.name).join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Live Projects */}
              <div>
                <h5 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Selected Production Projects ({projects.length})
                </h5>
                <div className="space-y-2.5">
                  {projects.slice(0, 6).map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-[#0B0D11]/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {p.title}
                        </p>
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-teal-700 hover:underline dark:text-teal-400"
                        >
                          Live Demo
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {p.summary}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {p.techStack.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between gap-2 border-t border-zinc-200 bg-zinc-50/90 px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] dark:border-zinc-800 dark:bg-[#0B0D11]/90 sm:px-7 sm:py-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-800 transition active:scale-95 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:px-4 sm:text-sm"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition active:scale-95 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:flex-none sm:px-5 sm:text-sm"
              >
                <Download className="h-4 w-4" />
                <span>Save / Print PDF</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
