"use client";

import React from "react";
import {
  ArrowRight,
  Briefcase,
  Globe,
  Layout,
  Sparkles,
  Store,
} from "lucide-react";
import { SERVICES, type ServiceOffering } from "@/lib/profile";
import { SpotlightCard } from "./SpotlightCard";

interface ServicesSectionProps {
  projectCount: number;
}

const ICON_MAP: Record<ServiceOffering["icon"], React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  store: Store,
  sparkles: Sparkles,
  layout: Layout,
};

export function ServicesSection({ projectCount }: ServicesSectionProps) {
  const handleInquire = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:prefill-contact", {
        detail: { service: serviceTitle },
      })
    );
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <SpotlightCard
      id="services"
      className="scroll-mt-20 p-4 sm:p-6 md:scroll-mt-24"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Briefcase className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-lg">
              What I Can Build For You
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Freelance projects, capstone systems &amp; full-stack roles
            </p>
          </div>
        </div>

        {/* Compact Quick Impact Strip */}
        <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-2.5 py-1.5 text-center dark:border-zinc-800 dark:bg-[#0B0D11]/80 sm:px-3">
            <p className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400 sm:text-sm">
              {projectCount}+
            </p>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
              Live Apps
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-2.5 py-1.5 text-center dark:border-zinc-800 dark:bg-[#0B0D11]/80 sm:px-3">
            <p className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100 sm:text-sm">
              TESDA
            </p>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
              Certified
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-2.5 py-1.5 text-center dark:border-zinc-800 dark:bg-[#0B0D11]/80 sm:px-3">
            <p className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 sm:text-sm">
              24h
            </p>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
              Response
            </p>
          </div>
        </div>
      </div>

      {/* 4 Service Cards */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => {
          const Icon = ICON_MAP[service.icon];
          return (
            <div
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-zinc-50/75 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/40 hover:bg-white hover:shadow-sm dark:border-zinc-800 dark:bg-[#0B0D11]/75 dark:hover:border-teal-400/40 dark:hover:bg-[#121620]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-teal-700 transition group-hover:border-teal-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-teal-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                    {service.tagline}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap gap-1">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleInquire(service.title)}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-800 transition active:scale-[0.98] hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
                >
                  <span>Inquire</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </SpotlightCard>
  );
}
