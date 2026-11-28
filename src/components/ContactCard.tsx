"use client";

import React, { useEffect, useRef, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { submitContactMessage } from "@/app/actions";
import { DEVELOPER_PROFILE } from "@/lib/profile";
import { SpotlightCard } from "./SpotlightCard";

export function ContactCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [prefillBadge, setPrefillBadge] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ service?: string }>;
      const service = custom.detail?.service;
      if (!service) return;
      setMessage(
        `Hi Conybeare! I'd like to inquire about "${service}". Here are a few details about what I need:`
      );
      setPrefillBadge(service);
      window.setTimeout(() => nameInputRef.current?.focus(), 450);
    };
    window.addEventListener("portfolio:prefill-contact", handler);
    return () =>
      window.removeEventListener("portfolio:prefill-contact", handler);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard denied
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToast(null);

    startTransition(async () => {
      const res = await submitContactMessage({ name, email, message });
      setToast({
        type: res.success ? "success" : "error",
        text: res.feedback,
      });

      if (res.success) {
        setName("");
        setEmail("");
        setMessage("");
        setPrefillBadge(null);
      }
    });
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    DEVELOPER_PROFILE.email
  )}&su=${encodeURIComponent("Portfolio Inquiry — Conybeare Damayo")}`;

  return (
    <SpotlightCard
      id="contact"
      delay={0.1}
      className="flex h-full scroll-mt-20 flex-col justify-between p-4 sm:p-6 md:scroll-mt-24"
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Mail className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Get in Touch
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Send a message directly to my NeonDB inbox
            </p>
          </div>
        </div>

        {/* One-Tap Copy Email Strip */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-zinc-200/85 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-[#0B0D11]/80">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Direct Gmail
            </p>
            <p className="truncate font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200">
              {DEVELOPER_PROFILE.email}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition active:scale-95 hover:border-teal-600 hover:text-teal-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {prefillBadge && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-2 text-xs text-teal-800 dark:border-teal-900 dark:bg-teal-950/50 dark:text-teal-300">
            <span className="truncate">
              Inquiring about: <strong>{prefillBadge}</strong>
            </span>
            <button
              type="button"
              onClick={() => setPrefillBadge(null)}
              className="shrink-0 font-mono text-[10px] underline"
            >
              clear
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              Your Name
            </label>
            <input
              ref={nameInputRef}
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="min-h-[44px] w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="min-h-[44px] w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, team, or role..."
              className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Send className="h-4 w-4" />
            {isPending ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Confirmation toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              role="status"
              className={`mt-3.5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-medium ${
                toast.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                  : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <span>{toast.text}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Direct Social & Messaging Channels */}
      <div className="mt-5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
        <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Connect Directly
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <a
            href={DEVELOPER_PROFILE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 transition active:scale-95 hover:border-blue-500/50 hover:bg-blue-50/70 hover:text-blue-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-blue-400/50 dark:hover:text-blue-400"
          >
            <Facebook className="h-3.5 w-3.5 shrink-0" />
            Facebook
          </a>
          <a
            href={DEVELOPER_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 transition active:scale-95 hover:border-pink-500/50 hover:bg-pink-50/70 hover:text-pink-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-pink-400/50 dark:hover:text-pink-400"
          >
            <Instagram className="h-3.5 w-3.5 shrink-0" />
            Instagram
          </a>
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 transition active:scale-95 hover:border-rose-500/50 hover:bg-rose-50/70 hover:text-rose-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-rose-400/50 dark:hover:text-rose-400"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            Gmail
          </a>
          <a
            href={DEVELOPER_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 transition active:scale-95 hover:border-zinc-400 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            <Github className="h-3.5 w-3.5 shrink-0" />
            GitHub
          </a>
          <a
            href={DEVELOPER_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 transition active:scale-95 hover:border-sky-500/50 hover:bg-sky-50/70 hover:text-sky-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400 sm:col-span-2"
          >
            <Linkedin className="h-3.5 w-3.5 shrink-0" />
            LinkedIn
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}
