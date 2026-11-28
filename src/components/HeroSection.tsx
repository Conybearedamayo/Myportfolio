"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  Check,
  Copy,
  Facebook,
  FileText,
  Github,
  GraduationCap,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "@/lib/profile";

interface HeroSectionProps {
  onOpenCommandPalette: () => void;
  onOpenChatbot: () => void;
  onOpenResume: () => void;
  projectCount: number;
}

export function HeroSection({
  onOpenChatbot,
  onOpenResume,
  projectCount,
}: HeroSectionProps) {
  const [hovered, setHovered] = useState(false);
  const [toggledReal, setToggledReal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const showReal = hovered || toggledReal;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-8 pt-20 sm:pb-12 sm:pt-24 lg:pb-14 lg:pt-28"
    >
      {/* Subtle architectural dot pattern */}
      <div
        aria-hidden="true"
        className="hero-subtle-grid pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Editorial Stage Wrapper */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/80 px-4 pb-5 pt-6 shadow-[0_8px_36px_rgba(15,23,42,0.05)] ring-1 ring-inset ring-white/60 dark:border-zinc-800/85 dark:bg-[#11151E]/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.4)] dark:ring-white/5 sm:px-8 sm:pb-8 sm:pt-8 lg:px-10 lg:pb-0 lg:pt-10">
          {/* Giant Layered Background Typography (Editorial Poster Style) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-5 z-0 flex select-none flex-col items-center overflow-hidden text-center sm:top-6 lg:top-8"
          >
            <motion.p
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap text-[14.5vw] font-black uppercase leading-[0.86] tracking-[-0.045em] text-zinc-900/[0.08] dark:text-white/[0.08] sm:text-[11vw] lg:text-[7.25rem]"
            >
              CONYBEARE
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="whitespace-nowrap text-[13vw] font-black uppercase leading-[0.88] tracking-[-0.04em] text-teal-700/[0.11] dark:text-teal-400/[0.10] sm:text-[10vw] lg:text-[6.5rem]"
            >
              DAMAYO
            </motion.p>
          </div>

          {/* Main Grid: Mobile Portrait First → Intro Card Below; Desktop Intro Left + Portrait Right */}
          <div className="relative z-10 grid grid-cols-1 items-end gap-0 lg:grid-cols-12 lg:gap-8">
            {/* Interactive 3D-to-Real Cutout Portrait Stage */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 flex flex-col items-center justify-end lg:order-2 lg:col-span-6"
            >
              <button
                type="button"
                onClick={() => {
                  setHovered(false);
                  setToggledReal((prev) => !prev);
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHovered(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setHovered(false);
                }}
                aria-pressed={showReal}
                aria-label={
                  showReal
                    ? "Showing real photo of Conybeare. Activate to switch back to 3D avatar."
                    : "Showing 3D avatar of Conybeare. Activate to reveal real photo."
                }
                className="group relative flex h-[280px] w-[280px] cursor-pointer select-none items-end justify-center transition-transform duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:h-[360px] sm:w-[360px] lg:h-[470px] lg:w-[470px]"
              >
                {/* Ambient Rim Glow behind shoulders (makes dark navy suit pop in Dark Mode) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-4 h-52 w-52 rounded-full blur-3xl transition-all duration-500 sm:h-64 sm:w-64 lg:h-80 lg:w-80 ${
                    showReal
                      ? "bg-teal-500/20 dark:bg-teal-400/20"
                      : "bg-sky-400/15 dark:bg-indigo-500/20"
                  }`}
                />

                {/* Layer 1: Default 3D Stylized Avatar */}
                <img
                  src="/conybeare-3d.png"
                  alt="Conybeare Amores Damayo 3D Avatar"
                  draggable={false}
                  fetchPriority="high"
                  decoding="async"
                  className={`pointer-events-none relative z-10 h-full w-full select-none object-contain object-bottom drop-shadow-[0_18px_28px_rgba(15,23,42,0.22)] transition-all duration-300 ease-out dark:drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] ${
                    showReal
                      ? "scale-[0.985] opacity-0"
                      : "scale-100 opacity-100"
                  }`}
                />

                {/* Layer 2: Real Photo Cutout (Crossfades smoothly on hover/tap) */}
                <img
                  src="/conybeare-real.png"
                  alt="Conybeare Amores Damayo Portrait"
                  draggable={false}
                  decoding="async"
                  className={`pointer-events-none absolute inset-0 z-10 h-full w-full select-none object-contain object-bottom drop-shadow-[0_18px_28px_rgba(15,23,42,0.24)] transition-all duration-300 ease-out dark:drop-shadow-[0_18px_36px_rgba(0,0,0,0.7)] ${
                    showReal
                      ? "scale-[1.015] opacity-100"
                      : "scale-95 opacity-0"
                  }`}
                />

                {/* Interactive Floating Reveal Cue Pill — centered cleanly on mobile so it never overlaps card badge */}
                <span
                  className={`absolute bottom-9 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold shadow-md backdrop-blur-md transition-all duration-300 sm:text-[11px] lg:bottom-5 lg:left-auto lg:right-4 lg:translate-x-0 ${
                    showReal
                      ? "border-teal-500/40 bg-teal-950/90 text-teal-200 dark:border-teal-400/40 dark:bg-teal-950/90 dark:text-teal-300"
                      : "border-zinc-200/90 bg-white/95 text-zinc-700 group-hover:border-teal-500/50 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-200"
                  }`}
                >
                  {showReal ? (
                    <>
                      <UserCheck className="h-3.5 w-3.5 text-teal-400" />
                      <span className="lg:hidden">Real · Tap for 3D</span>
                      <span className="hidden lg:inline">Real Conybeare</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                      <span className="lg:hidden">Tap to reveal</span>
                      <span className="hidden lg:inline">Hover or click me</span>
                    </>
                  )}
                </span>
              </button>
            </motion.div>

            {/* Frosted-Glass Editorial Intro Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-20 order-2 -mt-6 lg:order-1 lg:col-span-6 lg:mb-10 lg:mt-0"
            >
              <div className="relative rounded-2xl border border-zinc-200/90 bg-white/90 p-5 shadow-[0_12px_36px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-zinc-800/90 dark:bg-[#121620]/90 dark:shadow-[0_14px_40px_rgba(0,0,0,0.5)] sm:p-7">
                {/* Floating accent badge (inspired by editorial reference) */}
                <div
                  aria-hidden="true"
                  className="absolute -right-2.5 -top-3.5 flex h-10 w-10 rotate-12 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-950 sm:-right-3.5 sm:-top-4 sm:h-11 sm:w-11 sm:rounded-2xl"
                >
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                {/* Status pill */}
                <div className="mb-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-300 sm:text-xs">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  </span>
                  <span className="leading-snug">
                    {DEVELOPER_PROFILE.availability}
                  </span>
                </div>

                {/* Editorial Display Heading */}
                <h1 className="text-2xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
                  Hi, I&apos;m{" "}
                  <span className="text-teal-700 dark:text-teal-400">
                    Conybeare
                  </span>
                  .
                </h1>

                {/* Role Subtitle */}
                <p className="mt-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 sm:text-xs">
                  Full-Stack Web Developer
                </p>

                {/* Grounded Bio */}
                <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
                  I&apos;m{" "}
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {DEVELOPER_PROFILE.fullName}
                  </strong>
                  . I design and build reliable, mobile-first web applications
                  with{" "}
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">
                    Next.js, React, Vue/Quasar, Laravel, Express.js
                  </span>
                  , and{" "}
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">
                    MySQL, PostgreSQL &amp; NeonDB
                  </span>
                  .
                </p>

                {/* Credentials Strip */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-600 dark:text-zinc-400 sm:gap-2 sm:text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 dark:border-zinc-800 dark:bg-[#0B0D11]">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                    BSIT Background
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 dark:border-zinc-800 dark:bg-[#0B0D11]">
                    <Award className="h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
                    TESDA Certified
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 dark:border-zinc-800 dark:bg-[#0B0D11]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                    {projectCount} Featured Builds
                  </span>
                </div>

                {/* High-contrast action buttons — thumb-friendly grid on mobile */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                  <a
                    href="#projects"
                    className="col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:col-span-1 sm:min-h-[44px]"
                  >
                    View Projects
                    <ArrowDownRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-800 transition active:scale-[0.98] hover:border-teal-600/50 hover:bg-teal-50/60 hover:text-teal-800 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-200 dark:hover:border-teal-400/50 dark:hover:text-teal-300 sm:min-h-[44px] sm:px-4 sm:text-sm"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                    <span>Resume / CV</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenChatbot}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-800 transition active:scale-[0.98] hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-200 dark:hover:border-zinc-700 sm:min-h-[44px] sm:px-4 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                    <span>Ask AI</span>
                  </button>
                </div>

                {/* Quick Social & One-Tap Copy Email Row — balanced edge-to-edge on mobile */}
                <div className="mt-4 flex flex-col gap-2 border-t border-zinc-200/80 pt-3.5 dark:border-zinc-800/80 sm:flex-row sm:items-center sm:justify-between">
                  <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-1.5">
                    <a
                      href={DEVELOPER_PROFILE.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Conybeare on Facebook"
                      title="Facebook"
                      className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition active:scale-95 hover:border-blue-500/50 hover:text-blue-600 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-400 dark:hover:border-blue-400/50 dark:hover:text-blue-400 sm:w-10"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                    <a
                      href={DEVELOPER_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Conybeare on Instagram"
                      title="Instagram"
                      className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition active:scale-95 hover:border-pink-500/50 hover:text-pink-600 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-400 dark:hover:border-pink-400/50 dark:hover:text-pink-400 sm:w-10"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                    <a
                      href={DEVELOPER_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Conybeare on GitHub"
                      title="GitHub"
                      className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition active:scale-95 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-400 dark:hover:text-white sm:w-10"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        DEVELOPER_PROFILE.email
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Email Conybeare via Gmail"
                      title="Compose in Gmail"
                      className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition active:scale-95 hover:border-rose-500/50 hover:text-rose-600 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-400 dark:hover:border-rose-400/50 dark:hover:text-rose-400 sm:w-10"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 font-mono text-[11px] font-medium text-zinc-600 transition active:scale-[0.98] hover:border-teal-600/50 hover:text-teal-700 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-400 dark:hover:border-teal-400/50 dark:hover:text-teal-300 sm:w-auto"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied Gmail!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate sm:hidden">
                          {DEVELOPER_PROFILE.email}
                        </span>
                        <span className="hidden sm:inline">Copy Gmail</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
