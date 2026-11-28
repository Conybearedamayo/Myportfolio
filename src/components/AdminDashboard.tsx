"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Edit3,
  Eye,
  EyeOff,
  Heart,
  Lock,
  LogOut,
  Mail,
  Moon,
  Plus,
  ShieldCheck,
  Sun,
  Trash2,
} from "lucide-react";
import type { ContactMessage, Project } from "@/db/schema";
import {
  createProjectAction,
  deleteProjectAction,
  loginAdminAction,
  logoutAdminAction,
  updateProjectAction,
  type ProjectFormPayload,
} from "@/app/actions";
import { useTheme } from "./ThemeProvider";

interface AdminDashboardProps {
  authenticated: boolean;
  passwordConfigured: boolean;
  dbConfigured: boolean;
  initialProjects: Project[];
  messages: ContactMessage[];
  guestbookCount: number;
}

const EMPTY_FORM: ProjectFormPayload = {
  title: "",
  tagline: "",
  summary: "",
  problemStatement: "",
  architectureSolution: "",
  keyFeatures: [],
  techStack: ["Next.js", "Tailwind CSS", "NeonDB"],
  liveUrl: "",
  githubUrl: "",
  accentColor: "cyan",
  category: "Full-Stack Web App",
  featured: true,
};

export function AdminDashboard({
  authenticated,
  passwordConfigured,
  dbConfigured,
  initialProjects,
  messages,
  guestbookCount,
}: AdminDashboardProps) {
  const router = useRouter();
  const { theme, toggleTheme, mounted } = useTheme();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ProjectFormPayload>(EMPTY_FORM);
  const [featuresText, setFeaturesText] = useState("");
  const [techText, setTechText] = useState("Next.js, Tailwind CSS, NeonDB");
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    startTransition(async () => {
      const res = await loginAdminAction(password);
      if (!res.success) {
        setAuthError(res.error || "Authentication failed.");
        return;
      }
      setPassword("");
      router.refresh();
      window.location.href = "/admin";
    });
  };

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAdminAction();
      router.refresh();
    });
  };

  const startEdit = (project: Project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      tagline: project.tagline,
      summary: project.summary,
      problemStatement: project.problemStatement,
      architectureSolution: project.architectureSolution,
      keyFeatures: project.keyFeatures,
      techStack: project.techStack,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      accentColor: project.accentColor,
      category: project.category,
      featured: project.featured,
    });
    setFeaturesText(project.keyFeatures.join("\n"));
    setTechText(project.techStack.join(", "));
    setStatusMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFeaturesText("");
    setTechText("Next.js, Tailwind CSS, NeonDB");
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    const payload: ProjectFormPayload = {
      ...form,
      keyFeatures: featuresText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      techStack: techText
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    startTransition(async () => {
      if (editingId !== null) {
        const res = await updateProjectAction(editingId, payload);
        if (!res.success || !res.project) {
          setStatusMsg({
            type: "error",
            text: res.error || "Could not update project.",
          });
          return;
        }
        setProjects((prev) =>
          prev.map((p) => (p.id === editingId ? res.project! : p))
        );
        setStatusMsg({
          type: "success",
          text: `Updated "${res.project.title}" in NeonDB & refreshed home page.`,
        });
        resetForm();
      } else {
        const res = await createProjectAction(payload);
        if (!res.success || !res.project) {
          setStatusMsg({
            type: "error",
            text: res.error || "Could not create project.",
          });
          return;
        }
        setProjects((prev) => [res.project!, ...prev]);
        setStatusMsg({
          type: "success",
          text: `Published "${res.project.title}" live to NeonDB.`,
        });
        resetForm();
      }
      router.refresh();
    });
  };

  const handleDelete = (project: Project) => {
    setStatusMsg(null);
    startTransition(async () => {
      const res = await deleteProjectAction(project.id);
      if (!res.success) {
        setStatusMsg({
          type: "error",
          text: res.error || "Could not delete project.",
        });
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      if (editingId === project.id) resetForm();
      setStatusMsg({
        type: "success",
        text: `Deleted "${project.title}" from NeonDB.`,
      });
      router.refresh();
    });
  };

  const inputClass =
    "min-h-[44px] w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-xs";

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F9FA] px-4 py-12 dark:bg-[#0B0D11]">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#12151C] sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Admin Panel
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Conybeare Amores Damayo · Live NeonDB CMS
              </p>
            </div>
          </div>

          {!passwordConfigured && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
              Set <code className="font-mono font-bold">ADMIN_PASSWORD</code> in
              your <code className="font-mono">.env</code> file to unlock this
              route.
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter ADMIN_PASSWORD"
                  className="min-h-[44px] w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-3.5 pr-12 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-1 inline-flex min-w-[40px] items-center justify-center rounded-lg text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {authError && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              <ShieldCheck className="h-4 w-4" />
              {isPending ? "Verifying..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalLikes = projects.reduce((sum, p) => sum + p.likes, 0);

  return (
    <div className="min-h-screen bg-[#F8F9FA] px-4 py-8 dark:bg-[#0B0D11] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-[#12151C] sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Portfolio Admin
              </h1>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                NeonDB CRUD · Instant Home Revalidation
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              View Site
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isPending}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 text-xs font-medium text-rose-700 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </header>

        {!dbConfigured && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            <Database className="mr-1.5 inline h-4 w-4" />
            <strong>NeonDB not connected:</strong> Add{" "}
            <code className="font-mono">DATABASE_URL</code> in{" "}
            <code className="font-mono">.env</code> and run{" "}
            <code className="font-mono">npx drizzle-kit push</code>.
          </div>
        )}

        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#12151C]">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Live Projects
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {projects.length}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#12151C]">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Total Upvotes
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">
              {totalLikes}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#12151C]">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Guestbook Notes
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {guestbookCount}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#12151C]">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Inbox Messages
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-teal-700 dark:text-teal-400">
              {messages.length}
            </p>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
              statusMsg.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Form */}
          <form
            onSubmit={handleSaveProject}
            className="space-y-3.5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-[#12151C] lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-zinc-950 dark:text-zinc-50">
                <Plus className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                {editingId ? "Edit Project" : "Add New Project"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                >
                  Cancel
                </button>
              )}
            </div>

            <input
              type="text"
              required
              placeholder="Project Title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputClass}
            />

            <input
              type="text"
              required
              placeholder="Tagline (short subtitle) *"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className={inputClass}
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
              />
              <select
                value={form.accentColor}
                onChange={(e) =>
                  setForm({ ...form, accentColor: e.target.value })
                }
                className={inputClass}
              >
                <option value="cyan">Tint: Teal</option>
                <option value="purple">Tint: Indigo</option>
                <option value="emerald">Tint: Emerald</option>
              </select>
            </div>

            <textarea
              required
              rows={2}
              placeholder="Short Card Summary *"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className={`${inputClass} py-2.5`}
            />

            <textarea
              required
              rows={2}
              placeholder="Case Study: Problem Statement *"
              value={form.problemStatement}
              onChange={(e) =>
                setForm({ ...form, problemStatement: e.target.value })
              }
              className={`${inputClass} py-2.5`}
            />

            <textarea
              required
              rows={2}
              placeholder="Case Study: Architecture & Solution *"
              value={form.architectureSolution}
              onChange={(e) =>
                setForm({ ...form, architectureSolution: e.target.value })
              }
              className={`${inputClass} py-2.5`}
            />

            <textarea
              rows={3}
              placeholder="Key Features (one per line)"
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className={`${inputClass} py-2.5`}
            />

            <input
              type="text"
              placeholder="Tech Stack (comma separated)"
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              className={inputClass}
            />

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="url"
                placeholder="Live Demo URL"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                className={inputClass}
              />
              <input
                type="url"
                placeholder="GitHub Repo URL"
                value={form.githubUrl}
                onChange={(e) =>
                  setForm({ ...form, githubUrl: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              {isPending
                ? "Saving..."
                : editingId
                  ? "Save Updates"
                  : "Publish Project"}
            </button>
          </form>

          {/* Existing Projects + Contact Messages */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-[#12151C]">
              <h2 className="mb-4 text-base font-bold text-zinc-950 dark:text-zinc-50">
                Published Projects ({projects.length})
              </h2>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/75 p-4 dark:border-zinc-800 dark:bg-[#0B0D11]/75 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {project.title}
                        </h3>
                        <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-rose-600 dark:text-rose-400">
                          <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
                          {project.likes}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-600 dark:text-zinc-400">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(project)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:flex-none"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(project)}
                        disabled={isPending}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 text-xs font-medium text-rose-700 transition hover:bg-rose-100 disabled:opacity-50 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 sm:flex-none"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Inbox */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-[#12151C]">
              <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-zinc-950 dark:text-zinc-50">
                <Mail className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                Contact Inbox ({messages.length})
              </h2>
              {messages.length === 0 ? (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  No contact messages yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-xl border border-zinc-200 bg-zinc-50/75 p-3.5 dark:border-zinc-800 dark:bg-[#0B0D11]/75"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {msg.name}
                        </span>
                        <span className="font-mono text-[11px] text-teal-700 dark:text-teal-400">
                          {msg.email}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
