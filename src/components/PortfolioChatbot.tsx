"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, RotateCcw, Send, User, X } from "lucide-react";
import { CHAT_SUGGESTIONS } from "@/lib/profile";

function renderFormattedText(content: string) {
  const tokenRegex = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g;
  const parts = content.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (/^https?:\/\//.test(part)) {
      const cleaned = part.replace(/[.,!?;:]+$/, "");
      const trailing = part.slice(cleaned.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-teal-600/60 underline-offset-2 transition hover:text-teal-700 dark:decoration-teal-400/60 dark:hover:text-teal-300"
          >
            {cleaned.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </a>
          {trailing}
        </React.Fragment>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface PortfolioChatbotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi there! Ask me anything about Conybeare Amores Damayo's skills, BSIT & TESDA Creative Web Design background, or live projects — in English or Bisaya.",
};

export function PortfolioChatbot({
  open,
  onOpenChange,
}: PortfolioChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  // Lock background scroll on mobile full-screen sheet when open
  useEffect(() => {
    if (!open) return;
    const isMobile = window.innerWidth < 640;
    if (!isMobile) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      const assistantMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content:
          data.reply ||
          data.error ||
          "Sorry, I couldn't respond right now. Please try again.",
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === "AbortError";
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: timedOut
            ? "Request took a bit too long. Please try asking again!"
            : "Connection error. Please try again in a moment.",
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div
      className={
        open
          ? "fixed inset-0 z-50 flex flex-col items-end sm:inset-auto sm:bottom-5 sm:right-5"
          : "fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-3.5 z-50 flex flex-col items-end md:bottom-5 md:right-5"
      }
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-2xl dark:bg-[#12151C] sm:mb-3 sm:h-[520px] sm:w-[400px] sm:rounded-2xl sm:border sm:border-zinc-200 dark:sm:border-zinc-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] dark:border-zinc-800 dark:bg-[#0B0D11] sm:pt-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900">
                  <img
                    src="/conybeare-real.png"
                    alt="Conybeare"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0B0D11]" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Ask Conybeare
                  </h3>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Portfolio Assistant · English &amp; Bisaya
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setMessages([WELCOME_MESSAGE])}
                    disabled={loading}
                    title="Reset conversation"
                    aria-label="Reset conversation"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-zinc-500 transition hover:bg-zinc-200/70 hover:text-zinc-900 disabled:opacity-40 dark:hover:bg-zinc-800 dark:hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close assistant"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-zinc-500 transition hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <X className="h-5 w-5 sm:h-4 sm:w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3.5"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 ${
                      isUser ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-[11px] font-semibold ${
                        isUser
                          ? "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          : "border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900"
                      }`}
                    >
                      {isUser ? (
                        <User className="h-3.5 w-3.5" />
                      ) : (
                        <img
                          src="/conybeare-real.png"
                          alt="Conybeare"
                          className="h-full w-full scale-110 object-cover object-top"
                        />
                      )}
                    </span>

                    <div
                      className={`max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? "rounded-tr-sm bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                          : "rounded-tl-sm border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-200"
                      }`}
                    >
                      {isUser ? msg.content : renderFormattedText(msg.content)}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900">
                    <img
                      src="/conybeare-real.png"
                      alt="Conybeare"
                      className="h-full w-full scale-110 object-cover object-top"
                    />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-[#0B0D11]">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick question chips — single swipeable row on mobile */}
            <div className="border-t border-zinc-200 bg-zinc-50/70 px-3 py-2 dark:border-zinc-800 dark:bg-[#0B0D11]/70">
              <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto sm:flex-wrap sm:overflow-visible">
                {CHAT_SUGGESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(q)}
                    className="shrink-0 whitespace-nowrap rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-700 transition active:scale-95 hover:border-teal-600 hover:text-teal-800 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-teal-400 dark:hover:text-teal-300 sm:whitespace-normal sm:px-2.5 sm:py-1"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input — 16px on mobile to prevent iOS Safari auto-zoom */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-zinc-200 bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] dark:border-zinc-800 dark:bg-[#12151C] sm:pb-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask in English or Bisaya..."
                disabled={loading}
                className="min-h-[44px] flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#0B0D11] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:bg-[#11151E] sm:text-sm"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white transition active:scale-95 hover:bg-zinc-800 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean floating trigger — compact circular FAB on mobile, pill on sm+; hidden while full-screen mobile chat is open */}
      <motion.button
        type="button"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => onOpenChange(!open)}
        aria-label="Toggle Portfolio Assistant"
        className={`${
          open ? "hidden sm:inline-flex" : "inline-flex"
        } h-12 w-12 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-zinc-900 text-xs font-semibold text-white shadow-lg transition hover:bg-zinc-800 dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:h-auto sm:min-h-[48px] sm:w-auto sm:px-4 sm:py-2 sm:text-sm`}
      >
        <MessageCircle className="h-5 w-5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">
          {open ? "Close" : "Ask Conybeare"}
        </span>
      </motion.button>
    </div>
  );
}
