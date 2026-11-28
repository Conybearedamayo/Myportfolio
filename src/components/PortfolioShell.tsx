"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Facebook,
  Github,
  Instagram,
  Mail,
  ShieldCheck,
} from "lucide-react";
import type { GuestbookEntry, Project } from "@/db/schema";
import type { NeonPingResult } from "@/app/actions";
import type { GitHubActivityData } from "@/lib/github";
import { DEVELOPER_PROFILE } from "@/lib/profile";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TechStackCard } from "./TechStackCard";
import { NeonMetricsCard } from "./NeonMetricsCard";
import { GitHubActivityCard } from "./GitHubActivityCard";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { GuestbookCard } from "./GuestbookCard";
import { ServicesSection } from "./ServicesSection";
import { AboutTimelineSection } from "./AboutTimelineSection";
import { ContactCard } from "./ContactCard";
import { CommandPalette } from "./CommandPalette";
import { PortfolioChatbot } from "./PortfolioChatbot";
import { ResumeModal } from "./ResumeModal";
import { AmbientBackground } from "./AmbientBackground";

interface PortfolioShellProps {
  projects: Project[];
  isLiveDb: boolean;
  guestbookEntries: GuestbookEntry[];
  initialPing: NeonPingResult;
  githubActivity: GitHubActivityData;
}

export function PortfolioShell({
  projects,
  isLiveDb,
  guestbookEntries,
  initialPing,
  githubActivity,
}: PortfolioShellProps) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F8F9FA] text-zinc-900 transition-colors duration-200 dark:bg-[#080B12] dark:text-zinc-100">
      <AmbientBackground />
      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main className="relative z-10 pb-28 md:pb-24">
        <HeroSection
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenChatbot={() => setChatbotOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          projectCount={projects.length}
        />

        {/* 3-Column Asymmetric Bento Grid — Projects appear first on mobile */}
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-12">
            {/* Left Column (2nd on mobile, Left on desktop): Tech Stack, NeonDB & GitHub */}
            <div className="order-2 flex min-w-0 flex-col gap-4 md:gap-6 lg:order-1 lg:col-span-3">
              <TechStackCard />
              <NeonMetricsCard initialPing={initialPing} />
              <GitHubActivityCard activity={githubActivity} />
            </div>

            {/* Center Column (1st on mobile, Center on desktop): Projects Showcase */}
            <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
              <ProjectsShowcase
                initialProjects={projects}
                isLiveDb={isLiveDb}
              />
            </div>

            {/* Right Column: Live Visitor Guestbook */}
            <div className="order-3 min-w-0 lg:col-span-3">
              <GuestbookCard initialEntries={guestbookEntries} />
            </div>
          </div>

          {/* Services / What I Can Build For You */}
          <div className="mt-4 md:mt-6">
            <ServicesSection projectCount={projects.length} />
          </div>

          {/* Bottom Row: About & Timeline + Working Contact Form */}
          <div className="mt-4 grid grid-cols-1 gap-4 md:mt-6 md:gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <AboutTimelineSection />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <ContactCard />
            </div>
          </div>

          {/* Minimalist Footer */}
          <footer className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-zinc-200/85 bg-white/95 px-5 py-5 text-center shadow-sm dark:border-zinc-800/85 dark:bg-[#11151E]/95 sm:flex-row sm:text-left">
            <div>
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 sm:text-sm">
                {DEVELOPER_PROFILE.fullName}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Full-Stack Web Developer · BSIT · TESDA Certified in Creative Web
                Design
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={DEVELOPER_PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-blue-400"
              >
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a
                href={DEVELOPER_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-pink-500/50 hover:text-pink-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-pink-400"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  DEVELOPER_PROFILE.email
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gmail"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-rose-500/50 hover:text-rose-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-rose-400"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/admin"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 font-mono text-[11px] text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin
              </Link>
              <a
                href="#home"
                aria-label="Back to top"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-3 font-mono text-[11px] text-zinc-600 transition active:scale-95 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Top
              </a>
            </div>
          </footer>
        </div>
      </main>

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenChatbot={() => setChatbotOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        projects={projects}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        projects={projects}
      />

      <PortfolioChatbot open={chatbotOpen} onOpenChange={setChatbotOpen} />
    </div>
  );
}
