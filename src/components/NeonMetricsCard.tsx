"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Activity, Database, RefreshCw } from "lucide-react";
import { pingNeonDb, type NeonPingResult } from "@/app/actions";
import { SpotlightCard } from "./SpotlightCard";

interface NeonMetricsCardProps {
  initialPing: NeonPingResult;
}

export function NeonMetricsCard({ initialPing }: NeonMetricsCardProps) {
  const [ping, setPing] = useState<NeonPingResult>(initialPing);
  const [history, setHistory] = useState<number[]>(() =>
    initialPing.latencyMs > 0
      ? [
          Math.max(12, initialPing.latencyMs + 14),
          Math.max(10, initialPing.latencyMs - 6),
          Math.max(14, initialPing.latencyMs + 5),
          initialPing.latencyMs,
        ]
      : [42, 36, 48, 34]
  );
  const [loading, setLoading] = useState(false);

  const runPing = useCallback(async () => {
    setLoading(true);
    try {
      const res = await pingNeonDb();
      setPing(res);
      if (res.latencyMs > 0) {
        setHistory((prev) => [...prev.slice(-7), res.latencyMs]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handler = () => {
      void runPing();
    };
    window.addEventListener("portfolio:ping-neon", handler);
    return () => window.removeEventListener("portfolio:ping-neon", handler);
  }, [runPing]);

  const maxBar = Math.max(...history, 100);

  return (
    <SpotlightCard delay={0.08} className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Database className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Database Status
            </h2>
            <p className="truncate font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              {ping.driver}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={runPing}
          disabled={loading}
          aria-label="Ping NeonDB now"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {/* Status Row */}
      <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-[#0B0D11]/80">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                ping.connected ? "bg-emerald-500" : "bg-amber-400"
              }`}
            />
            <span
              className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                ping.connected ? "bg-emerald-600 dark:bg-emerald-400" : "bg-amber-500"
              }`}
            />
          </span>
          <span className="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">
            {ping.connected ? "NeonDB Connection: Active" : ping.statusLabel}
          </span>
        </div>

        <span className="shrink-0 font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">
          {ping.connected ? `${ping.latencyMs}ms` : "DEMO"}
        </span>
      </div>

      {/* Latency History Bars */}
      <div className="mt-3.5">
        <div className="mb-1.5 flex items-center justify-between text-[10px] text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1 font-mono">
            <Activity className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            SELECT 1 RTT
          </span>
          <span className="font-mono">
            {ping.connected ? "PostgreSQL Serverless" : "Local fallback"}
          </span>
        </div>
        <div className="flex h-10 items-end gap-1.5 rounded-xl border border-zinc-200/70 bg-zinc-50 px-2.5 py-2 dark:border-zinc-800 dark:bg-[#0B0D11]/70">
          {history.map((ms, idx) => {
            const pct = Math.max(
              20,
              Math.min(100, Math.round((ms / maxBar) * 100))
            );
            const isLatest = idx === history.length - 1;
            return (
              <div
                key={`${idx}-${ms}`}
                title={`${ms} ms`}
                style={{ height: `${pct}%` }}
                className={`flex-1 rounded-sm transition-all duration-300 ${
                  isLatest
                    ? "bg-teal-700 dark:bg-teal-400"
                    : "bg-zinc-300 dark:bg-zinc-700"
                }`}
              />
            );
          })}
        </div>
      </div>
    </SpotlightCard>
  );
}
