"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Briefcase,
  FileText,
  FolderGit2,
  Home,
  Mail,
  MessageCircle,
  MessageSquare,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  Terminal,
  User,
  X,
} from "lucide-react";
import type { Project } from "@/db/schema";
import { DEVELOPER_PROFILE, TECH_STACK } from "@/lib/profile";
import { useTheme } from "./ThemeProvider";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenChatbot: () => void;
  onOpenResume: () => void;
  projects: Project[];
}

export function CommandPalette({
  open,
  onOpenChange,
  onOpenChatbot,
  onOpenResume,
  projects,
}: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [terminalOutput, setTerminalOutput] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const jumpTo = (sectionId: string) => {
    onOpenChange(false);
    setTerminalOutput(null);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const runTerminalCommand = (
    cmd: "whoami" | "stack" | "projects" | "contact"
  ) => {
    if (cmd === "whoami") {
      setTerminalOutput(
        `$ whoami\n${DEVELOPER_PROFILE.fullName} — ${DEVELOPER_PROFILE.role}\nEducation: ${DEVELOPER_PROFILE.education}\nCredential: ${DEVELOPER_PROFILE.certification}`
      );
    } else if (cmd === "stack") {
      setTerminalOutput(
        `$ stack --list\n${TECH_STACK.map((t) => `[${t.name}]`).join(" ")}`
      );
    } else if (cmd === "projects") {
      setTerminalOutput(
        `$ ls ./projects (${projects.length} live)\n` +
          projects
            .map((p, i) => `0${i + 1}. ${p.title} (${p.likes} upvotes)`)
            .join("\n")
      );
    } else if (cmd === "contact") {
      setTerminalOutput(
        `$ contact --info\nEmail: ${DEVELOPER_PROFILE.email}\nGitHub: ${DEVELOPER_PROFILE.githubUrl}\nTip: Jump to #contact to send a message directly to NeonDB.`
      );
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-4 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-zinc-950/45 backdrop-blur-sm dark:bg-black/70"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#12151C]"
          >
            <Command className="flex flex-col" label="Portfolio Command Menu">
              {/* Search header */}
              <div className="flex items-center gap-2 border-b border-zinc-200 px-3.5 py-2 dark:border-zinc-800 sm:px-4 sm:py-2.5">
                <Search className="h-4 w-4 shrink-0 text-zinc-400" />
                <Command.Input
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Search commands or sections..."
                  className="min-h-[44px] w-full bg-transparent text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close command menu"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Interactive Terminal Output */}
              {terminalOutput && (
                <div className="border-b border-zinc-200 bg-zinc-950 px-4 py-3 font-mono text-xs leading-relaxed text-zinc-100 dark:border-zinc-800 dark:bg-[#080A0E]">
                  <div className="mb-1 flex items-center justify-between text-[10px] text-zinc-400">
                    <span>conybeare@portfolio:~</span>
                    <button
                      type="button"
                      onClick={() => setTerminalOutput(null)}
                      className="min-h-[32px] px-2 hover:text-white"
                    >
                      clear
                    </button>
                  </div>
                  <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap break-words font-mono text-xs text-teal-300">
                    {terminalOutput}
                  </pre>
                </div>
              )}

              <Command.List className="max-h-[60dvh] overflow-y-auto overscroll-contain p-2 sm:max-h-[55vh]">
                <Command.Empty className="py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
                  No matching command. Try &quot;whoami&quot;, &quot;stack&quot;,
                  or &quot;theme&quot;.
                </Command.Empty>

                <Command.Group
                  heading="Terminal Commands"
                  className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  <Command.Item
                    value="whoami bio profile"
                    onSelect={() => runTerminalCommand("whoami")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Terminal className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                    <span className="font-mono">whoami</span>
                    <span className="ml-auto hidden text-[11px] text-zinc-400 sm:inline">
                      Profile &amp; credentials
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="stack skills tech"
                    onSelect={() => runTerminalCommand("stack")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Terminal className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                    <span className="font-mono">stack</span>
                    <span className="ml-auto hidden text-[11px] text-zinc-400 sm:inline">
                      List tech stack
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="projects list builds"
                    onSelect={() => runTerminalCommand("projects")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Terminal className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                    <span className="font-mono">projects</span>
                    <span className="ml-auto hidden text-[11px] text-zinc-400 sm:inline">
                      List NeonDB builds
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="contact email hire"
                    onSelect={() => runTerminalCommand("contact")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Terminal className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                    <span className="font-mono">contact</span>
                    <span className="ml-auto hidden text-[11px] text-zinc-400 sm:inline">
                      Direct contact info
                    </span>
                  </Command.Item>
                </Command.Group>

                <Command.Group
                  heading="Actions"
                  className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  <Command.Item
                    value="toggle theme light mode dark mode appearance"
                    onSelect={() => {
                      toggleTheme();
                      onOpenChange(false);
                    }}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-4 w-4 text-amber-500" />
                    ) : (
                      <Moon className="h-4 w-4 text-zinc-600" />
                    )}
                    <span>
                      Switch to {theme === "dark" ? "Light Mode" : "Dark Mode"}
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="view resume cv download pdf"
                    onSelect={() => {
                      onOpenChange(false);
                      onOpenResume();
                    }}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <FileText className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                    <span>View Resume / CV (PDF)</span>
                  </Command.Item>

                  <Command.Item
                    value="ask conybeare assistant chat"
                    onSelect={() => {
                      onOpenChange(false);
                      onOpenChatbot();
                    }}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <MessageCircle className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                    <span>Open Portfolio Assistant</span>
                  </Command.Item>

                  <Command.Item
                    value="ping neondb database status"
                    onSelect={() => {
                      onOpenChange(false);
                      window.dispatchEvent(new Event("portfolio:ping-neon"));
                    }}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Activity className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Ping NeonDB Now</span>
                  </Command.Item>

                  <Command.Item
                    value="admin dashboard cms panel"
                    onSelect={() => {
                      onOpenChange(false);
                      router.push("/admin");
                    }}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <ShieldCheck className="h-4 w-4 text-zinc-500" />
                    <span>Open Admin Panel</span>
                    <span className="ml-auto font-mono text-[10px] text-zinc-400">
                      /admin
                    </span>
                  </Command.Item>
                </Command.Group>

                <Command.Group
                  heading="Navigation"
                  className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  <Command.Item
                    value="home top"
                    onSelect={() => jumpTo("home")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Home className="h-4 w-4 text-zinc-400" />
                    <span>Home</span>
                  </Command.Item>
                  <Command.Item
                    value="projects showcase"
                    onSelect={() => jumpTo("projects")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <FolderGit2 className="h-4 w-4 text-zinc-400" />
                    <span>Projects</span>
                  </Command.Item>
                  <Command.Item
                    value="guestbook feed"
                    onSelect={() => jumpTo("guestbook")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <MessageSquare className="h-4 w-4 text-zinc-400" />
                    <span>Guestbook</span>
                  </Command.Item>
                  <Command.Item
                    value="services freelance hire what i build"
                    onSelect={() => jumpTo("services")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Briefcase className="h-4 w-4 text-zinc-400" />
                    <span>Services</span>
                  </Command.Item>
                  <Command.Item
                    value="about timeline"
                    onSelect={() => jumpTo("about")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <User className="h-4 w-4 text-zinc-400" />
                    <span>About &amp; Timeline</span>
                  </Command.Item>
                  <Command.Item
                    value="contact form"
                    onSelect={() => jumpTo("contact")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-3 text-xs font-medium text-zinc-700 transition dark:text-zinc-300"
                  >
                    <Mail className="h-4 w-4 text-zinc-400" />
                    <span>Contact</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
