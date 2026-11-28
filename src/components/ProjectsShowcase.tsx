"use client";

import React, { useEffect, useOptimistic, useState, useTransition } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Heart,
} from "lucide-react";
import type { Project } from "@/db/schema";
import { upvoteProject } from "@/app/actions";
import { SpotlightCard } from "./SpotlightCard";
import { ProjectCaseStudyModal } from "./ProjectCaseStudyModal";

interface ProjectsShowcaseProps {
  initialProjects: Project[];
  isLiveDb: boolean;
}

const KNOWN_SCREENSHOTS = new Set([
  "jucoch-wellness-portal",
  "cets463-materials-inventory-erp",
  "gupit-ai-barbershop-kiosk",
  "cordova-cebu-tourism-portal",
  "abaynico-artisan-cake-studio",
  "jucoch-ai-mental-health-web",
  "underground-apparel-storefront",
  "dad-jokes-pwa-api",
]);

export function ProjectsShowcase({
  initialProjects,
  isLiveDb,
}: ProjectsShowcaseProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [upvotedIds, setUpvotedIds] = useState<Set<number>>(new Set());
  const [brokenImages, setBrokenImages] = useState<Set<string>>(new Set());
  const [, startTransition] = useTransition();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("conybeare-upvoted-projects");
      if (saved) {
        const parsed = JSON.parse(saved) as number[];
        if (Array.isArray(parsed)) setUpvotedIds(new Set(parsed));
      }
    } catch {}
  }, []);

  const [optimisticProjects, addOptimisticUpvote] = useOptimistic(
    projects,
    (current: Project[], projectId: number) =>
      current.map((p) =>
        p.id === projectId ? { ...p, likes: p.likes + 1 } : p
      )
  );

  const categories = [
    "All",
    ...Array.from(new Set(optimisticProjects.map((p) => p.category))),
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? optimisticProjects
      : optimisticProjects.filter((p) => p.category === selectedCategory);

  const handleUpvote = (projectId: number) => {
    if (upvotedIds.has(projectId)) return;

    setUpvotedIds((prev) => {
      const next = new Set(prev).add(projectId);
      try {
        window.localStorage.setItem(
          "conybeare-upvoted-projects",
          JSON.stringify(Array.from(next))
        );
      } catch {}
      return next;
    });

    startTransition(async () => {
      addOptimisticUpvote(projectId);
      const result = await upvoteProject(projectId);
      if (result.success) {
        setProjects((prev) =>
          prev.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  likes:
                    typeof result.likes === "number"
                      ? result.likes
                      : p.likes + 1,
                }
              : p
          )
        );
      }
    });
  };

  const activeModalProject = activeProject
    ? optimisticProjects.find((p) => p.id === activeProject.id) ?? activeProject
    : null;

  return (
    <div id="projects" className="min-w-0 scroll-mt-20 space-y-4 md:scroll-mt-24">
      <SpotlightCard className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <FolderGit2 className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-lg">
                Selected Projects
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {isLiveDb
                  ? "Synced live from NeonDB · Tap any card for case study"
                  : "Tap any project to read the case study"}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            {optimisticProjects.length} projects
          </span>
        </div>

        {/* Category Filter Tabs — swipeable single row on mobile */}
        <div className="no-scrollbar -mx-1 mt-3.5 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:mt-4 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3 text-xs font-medium transition active:scale-95 sm:min-h-[38px] ${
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
      </SpotlightCard>

      {/* Project Cards Grid with Real Website Screenshots */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredProjects.map((project, index) => {
          const isLiked = upvotedIds.has(project.id);
          const hasImage =
            KNOWN_SCREENSHOTS.has(project.slug) &&
            !brokenImages.has(project.slug);
          const cleanHost = project.liveUrl
            .replace(/^https?:\/\//, "")
            .replace(/\/$/, "");

          return (
            <article
              key={project.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white/95 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-teal-600/40 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-zinc-800/85 dark:bg-[#11151E]/95 dark:shadow-none dark:hover:border-teal-400/35 dark:hover:shadow-[0_12px_32px_rgba(20,184,166,0.08)]"
            >
              {/* Clickable Card Body */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                className="flex flex-1 cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                {/* Live Website Screenshot Preview */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                  {hasImage ? (
                    <img
                      src={`/projects/${project.slug}.png`}
                      alt={`${project.title} live website screenshot`}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      onError={() =>
                        setBrokenImages((prev) =>
                          new Set(prev).add(project.slug)
                        )
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-zinc-50 p-4 dark:bg-[#0B0D11]">
                      <span className="font-mono text-[11px] text-zinc-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="truncate font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200">
                          {cleanHost}
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-500">
                          Live deployment
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Subtle corner category tag */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 via-black/25 to-transparent px-3 pb-2.5 pt-8">
                    <span className="rounded-md bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-900 shadow-sm dark:bg-zinc-950/90 dark:text-zinc-100">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
                      {cleanHost.split(".")[0]}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>

                {/* Copy */}
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-teal-700 dark:text-zinc-50 dark:group-hover:text-teal-400">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {project.tagline}
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.summary}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 bg-zinc-50/70 px-3 py-2.5 dark:border-zinc-800/80 dark:bg-[#0B0D11]/55 sm:px-3.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleUpvote(project.id)}
                  aria-label={`Upvote ${project.title}`}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition sm:px-3 ${
                    isLiked
                      ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-rose-200 hover:text-rose-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isLiked
                        ? "fill-rose-500 text-rose-500"
                        : "text-zinc-500 dark:text-zinc-400"
                    }`}
                  />
                  <span className="font-mono">{project.likes}</span>
                </motion.button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-800 transition active:scale-95 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:px-3"
                  >
                    Details
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition active:scale-95 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live site`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-zinc-900 px-3 text-xs font-semibold text-white transition active:scale-95 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    <span>Visit</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <ProjectCaseStudyModal
        project={activeModalProject}
        likes={activeModalProject?.likes ?? 0}
        hasUpvoted={
          activeModalProject ? upvotedIds.has(activeModalProject.id) : false
        }
        onUpvote={handleUpvote}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
