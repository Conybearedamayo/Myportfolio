import { desc } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import {
  guestbook,
  messages,
  projects,
  type ContactMessage,
  type GuestbookEntry,
  type Project,
} from "@/db/schema";
import { FALLBACK_GUESTBOOK, FALLBACK_PROJECTS } from "@/db/fallback-data";

export async function getProjectsData(): Promise<{
  items: Project[];
  isLiveDb: boolean;
  latencyMs: number;
}> {
  const db = getDb();
  if (!db) {
    return { items: FALLBACK_PROJECTS, isLiveDb: false, latencyMs: 0 };
  }

  const startedAt = performance.now();
  try {
    const rows = await db
      .select()
      .from(projects)
      .orderBy(desc(projects.featured), desc(projects.likes), desc(projects.createdAt));

    return {
      items: rows,
      isLiveDb: true,
      latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
    };
  } catch (error) {
    console.error("Failed to fetch projects from NeonDB:", error);
    return {
      items: FALLBACK_PROJECTS,
      isLiveDb: false,
      latencyMs: Math.round(performance.now() - startedAt),
    };
  }
}

export async function getGuestbookData(): Promise<{
  entries: GuestbookEntry[];
  isLiveDb: boolean;
}> {
  const db = getDb();
  if (!db) {
    return { entries: FALLBACK_GUESTBOOK, isLiveDb: false };
  }

  try {
    const rows = await db
      .select()
      .from(guestbook)
      .orderBy(desc(guestbook.createdAt))
      .limit(25);

    return {
      entries: rows,
      isLiveDb: true,
    };
  } catch (error) {
    console.error("Failed to fetch guestbook from NeonDB:", error);
    return { entries: FALLBACK_GUESTBOOK, isLiveDb: false };
  }
}

export async function getMessagesData(): Promise<{
  items: ContactMessage[];
  isLiveDb: boolean;
}> {
  const db = getDb();
  if (!db || !isDatabaseConfigured()) {
    return { items: [], isLiveDb: false };
  }

  try {
    const rows = await db
      .select()
      .from(messages)
      .orderBy(desc(messages.createdAt))
      .limit(30);
    return { items: rows, isLiveDb: true };
  } catch (error) {
    console.error("Failed to fetch messages from NeonDB:", error);
    return { items: [], isLiveDb: false };
  }
}
