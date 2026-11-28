"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Command,
  FolderGit2,
  Home,
  Mail,
  MessageSquare,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const DESKTOP_NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "guestbook", label: "Guestbook", href: "#guestbook" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const MOBILE_TAB_LINKS = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "projects", label: "Projects", href: "#projects", icon: FolderGit2 },
  { id: "guestbook", label: "Notes", href: "#guestbook", icon: MessageSquare },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [activeId, setActiveId] = useState("home");
  const { theme, toggleTheme, mounted } = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = DESKTOP_NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.08, 0.25, 0.55],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Subtle Top Reading Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-teal-600 via-cyan-500 to-teal-400 dark:from-teal-400 dark:via-cyan-400 dark:to-emerald-400"
      />

      {/* Top Floating Header — Slim & uncluttered on mobile, full pill nav on md+ */}
      <header className="fixed inset-x-0 top-2.5 z-40 px-3 sm:top-3 sm:px-4">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-4xl items-center justify-between gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-2.5 py-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-zinc-800 dark:bg-[#12151C]/90 dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] sm:px-3"
        >
          {/* Brand — visible on mobile & desktop */}
          <a
            href="#home"
            onClick={() => setActiveId("home")}
            className="flex min-h-[44px] items-center gap-2 rounded-full px-1.5 text-xs font-semibold tracking-tight text-zinc-900 transition hover:text-teal-700 dark:text-zinc-100 dark:hover:text-teal-400 sm:px-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200/90 bg-zinc-100 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 md:h-7 md:w-7">
              <img
                src="/conybeare-real.png"
                alt="Conybeare Damayo"
                className="h-full w-full scale-110 object-cover object-top"
              />
            </span>
            <span className="text-sm font-bold md:text-xs md:font-semibold">
              Conybeare
            </span>
          </a>

          {/* Desktop Quick-jump navigation links (hidden on mobile; mobile uses thumb-friendly bottom dock) */}
          <div className="hidden items-center justify-center gap-1 md:flex">
            {DESKTOP_NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveId(link.id)}
                  className={`relative flex min-h-[44px] items-center justify-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-x-0.5 inset-y-1 rounded-full bg-zinc-900 dark:bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {link.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Right controls: Theme Toggle, Search / Command Palette, Admin */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
              title={
                mounted && theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition active:scale-95 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 transition active:scale-95 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden items-center gap-0.5 rounded border border-zinc-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-[#0B0D11] dark:text-zinc-400 md:inline-flex">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </button>

            <Link
              href="/admin"
              title="Admin Panel"
              aria-label="Admin Panel"
              className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white sm:flex"
            >
              <ShieldCheck className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Navigation Bar — Thumb-zone friendly native app dock */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200/90 bg-white/95 px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-zinc-800/90 dark:bg-[#11151E]/95 dark:shadow-[0_-8px_28px_rgba(0,0,0,0.4)] md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {MOBILE_TAB_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-medium transition-colors active:scale-95 ${
                  isActive
                    ? "text-teal-700 dark:text-teal-400"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-mobile-tab"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                    className="absolute inset-x-1.5 inset-y-0.5 rounded-xl bg-teal-50 dark:bg-teal-400/15"
                  />
                )}
                <Icon className="relative z-10 h-[18px] w-[18px]" />
                <span className="relative z-10 leading-none">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
