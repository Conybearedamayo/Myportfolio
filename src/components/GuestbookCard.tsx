"use client";

import React, { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquarePlus, Send } from "lucide-react";
import type { GuestbookEntry } from "@/db/schema";
import { addGuestbookEntry } from "@/app/actions";
import { SpotlightCard } from "./SpotlightCard";

interface GuestbookCardProps {
  initialEntries: GuestbookEntry[];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatRelativeTime(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

const AVATAR_TONES = [
  "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950",
  "bg-teal-700 text-white dark:bg-teal-500 dark:text-zinc-950",
  "bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200",
  "bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950",
];

export function GuestbookCard({ initialEntries }: GuestbookCardProps) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(initialEntries);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    startTransition(async () => {
      const res = await addGuestbookEntry({ name, role, message });
      if (!res.success || !res.entry) {
        setFeedback({
          type: "error",
          text: res.error || "Could not post your guestbook note.",
        });
        return;
      }

      setEntries((prev) => [res.entry!, ...prev]);
      setName("");
      setRole("");
      setMessage("");
      setFeedback({
        type: "success",
        text: res.persisted
          ? "Saved to NeonDB!"
          : "Added to feed (connect NeonDB to persist).",
      });
    });
  };

  return (
    <SpotlightCard
      id="guestbook"
      delay={0.1}
      className="flex h-full scroll-mt-20 flex-col p-4 sm:p-5 md:scroll-mt-24"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <MessageSquarePlus className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Visitor Guestbook
            </h2>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Leave a quick note
            </p>
          </div>
        </div>
        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          {entries.length}
        </span>
      </div>

      {/* Sign Form — text-base on mobile to prevent iOS auto-zoom */}
      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name *"
            required
            maxLength={60}
            className="min-h-[44px] w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-xs"
          />
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Role (e.g. Developer, Recruiter)"
            maxLength={40}
            className="min-h-[44px] w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-xs"
          />
        </div>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Say hello or leave feedback..."
          required
          rows={2}
          maxLength={280}
          className="min-h-[68px] w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-xs"
        />

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
        >
          <Send className="h-3.5 w-3.5" />
          {isPending ? "Posting..." : "Sign Guestbook"}
        </button>

        {feedback && (
          <p
            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
              feedback.type === "success"
                ? "border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                : "border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
            }`}
          >
            {feedback.text}
          </p>
        )}
      </form>

      {/* Activity Feed — avoids nested scroll trap on mobile, keeps scroll panel on lg+ */}
      <div className="mt-4 flex-1 space-y-2.5 lg:max-h-[460px] lg:overflow-y-auto lg:pr-0.5">
        <AnimatePresence initial={false}>
          {entries.map((entry, idx) => {
            const hiddenOnMobile = !showAllMobile && idx >= 4;
            const avatarTone =
              AVATAR_TONES[entry.id % AVATAR_TONES.length] ??
              AVATAR_TONES[idx % AVATAR_TONES.length];
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className={`${
                  hiddenOnMobile ? "hidden lg:block" : ""
                } rounded-xl border border-zinc-200/80 bg-zinc-50/75 p-3 dark:border-zinc-800 dark:bg-[#0B0D11]/70`}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${avatarTone}`}
                  >
                    {getInitials(entry.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {entry.name}
                      </p>
                      <span
                        suppressHydrationWarning
                        className="shrink-0 font-mono text-[10px] text-zinc-400 dark:text-zinc-500"
                      >
                        {formatRelativeTime(entry.createdAt)}
                      </span>
                    </div>
                    <p className="text-[10px] font-medium text-teal-700 dark:text-teal-400">
                      {entry.role || "Visitor"}
                    </p>
                    <p className="mt-1.5 break-words text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {entry.message}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {entries.length > 4 && (
          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-700 transition active:scale-[0.98] hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 lg:hidden"
          >
            {showAllMobile
              ? "Show fewer notes"
              : `Show all ${entries.length} notes`}
          </button>
        )}
      </div>
    </SpotlightCard>
  );
}
