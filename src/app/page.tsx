import React from "react";
import { isDatabaseConfigured } from "@/db";
import { getGuestbookData, getProjectsData } from "@/lib/data";
import { getGitHubActivity } from "@/lib/github";
import type { NeonPingResult } from "./actions";
import { PortfolioShell } from "@/components/PortfolioShell";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projectsData, guestbookData, githubActivity] = await Promise.all([
    getProjectsData(),
    getGuestbookData(),
    getGitHubActivity(),
  ]);

  const initialPing: NeonPingResult = {
    connected: projectsData.isLiveDb,
    configured: isDatabaseConfigured(),
    latencyMs: projectsData.latencyMs,
    statusLabel: projectsData.isLiveDb
      ? "NeonDB Connection: Active"
      : "NeonDB: Demo Mode (Set DATABASE_URL)",
    driver: "@neondatabase/serverless",
    checkedAt: new Date().toISOString(),
  };

  return (
    <PortfolioShell
      projects={projectsData.items}
      isLiveDb={projectsData.isLiveDb}
      guestbookEntries={guestbookData.entries}
      initialPing={initialPing}
      githubActivity={githubActivity}
    />
  );
}
