"use server";

import { revalidatePath } from "next/cache";
import { eq, sql as drizzleSql } from "drizzle-orm";
import { getDb, getSql, isDatabaseConfigured } from "@/db";
import {
  guestbook,
  messages,
  projects,
  type GuestbookEntry,
  type Project,
} from "@/db/schema";
import {
  clearAdminSession,
  createAdminSession,
  isAdminAuthenticated,
  verifyPassword,
} from "@/lib/admin-auth";

export interface NeonPingResult {
  connected: boolean;
  configured: boolean;
  latencyMs: number;
  statusLabel: string;
  driver: string;
  checkedAt: string;
}

export async function pingNeonDb(): Promise<NeonPingResult> {
  const checkedAt = new Date().toISOString();
  const sqlClient = getSql();

  if (!sqlClient || !isDatabaseConfigured()) {
    return {
      connected: false,
      configured: false,
      latencyMs: 0,
      statusLabel: "NeonDB: Demo Mode (Set DATABASE_URL)",
      driver: "@neondatabase/serverless",
      checkedAt,
    };
  }

  const startedAt = performance.now();
  try {
    await sqlClient`SELECT 1 AS ok`;
    const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
    return {
      connected: true,
      configured: true,
      latencyMs,
      statusLabel: "NeonDB Connection: Active",
      driver: "@neondatabase/serverless",
      checkedAt,
    };
  } catch (error) {
    console.error("NeonDB ping failed:", error);
    return {
      connected: false,
      configured: true,
      latencyMs: Math.round(performance.now() - startedAt),
      statusLabel: "NeonDB Connection: Reconnecting",
      driver: "@neondatabase/serverless",
      checkedAt,
    };
  }
}

export async function upvoteProject(projectId: number): Promise<{
  success: boolean;
  likes?: number;
  persisted: boolean;
  error?: string;
}> {
  if (!Number.isInteger(projectId) || projectId <= 0) {
    return { success: false, persisted: false, error: "Invalid project ID." };
  }

  const db = getDb();
  if (!db) {
    return { success: true, persisted: false };
  }

  try {
    const updated = await db
      .update(projects)
      .set({ likes: drizzleSql`${projects.likes} + 1` })
      .where(eq(projects.id, projectId))
      .returning({ likes: projects.likes });

    if (updated.length === 0) {
      return { success: false, persisted: false, error: "Project not found." };
    }

    revalidatePath("/");
    revalidatePath("/admin");
    return {
      success: true,
      likes: updated[0].likes,
      persisted: true,
    };
  } catch (error) {
    console.error("Upvote error:", error);
    return {
      success: false,
      persisted: false,
      error: "Could not save upvote right now.",
    };
  }
}

export async function addGuestbookEntry(input: {
  name: string;
  role?: string;
  message: string;
}): Promise<{
  success: boolean;
  entry?: GuestbookEntry;
  persisted: boolean;
  error?: string;
}> {
  const name = input.name.trim().slice(0, 60);
  const role = (input.role?.trim() || "Visitor").slice(0, 40);
  const message = input.message.trim().slice(0, 280);

  if (name.length < 2) {
    return {
      success: false,
      persisted: false,
      error: "Please enter your name (at least 2 characters).",
    };
  }
  if (message.length < 3) {
    return {
      success: false,
      persisted: false,
      error: "Please write a short message (at least 3 characters).",
    };
  }

  const db = getDb();
  if (!db) {
    return {
      success: true,
      persisted: false,
      entry: {
        id: Date.now(),
        name,
        role,
        message,
        createdAt: new Date(),
      },
    };
  }

  try {
    const [inserted] = await db
      .insert(guestbook)
      .values({ name, role, message })
      .returning();

    revalidatePath("/");
    return {
      success: true,
      entry: inserted,
      persisted: true,
    };
  } catch (error) {
    console.error("Guestbook insert error:", error);
    return {
      success: false,
      persisted: false,
      error: "Could not post your note to NeonDB. Please try again.",
    };
  }
}

export async function submitContactMessage(input: {
  name: string;
  email: string;
  message: string;
}): Promise<{
  success: boolean;
  persisted: boolean;
  feedback: string;
}> {
  const name = input.name.trim().slice(0, 80);
  const email = input.email.trim().slice(0, 120);
  const message = input.message.trim().slice(0, 1500);

  if (name.length < 2) {
    return {
      success: false,
      persisted: false,
      feedback: "Please enter your name.",
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      success: false,
      persisted: false,
      feedback: "Please enter a valid email address.",
    };
  }

  if (message.length < 10) {
    return {
      success: false,
      persisted: false,
      feedback: "Please share a message of at least 10 characters.",
    };
  }

  const db = getDb();
  if (!db) {
    return {
      success: true,
      persisted: false,
      feedback:
        "Message validated! Connect DATABASE_URL in .env to persist messages directly in NeonDB.",
    };
  }

  try {
    await db.insert(messages).values({ name, email, message });
    revalidatePath("/admin");
    return {
      success: true,
      persisted: true,
      feedback:
        "Message saved to NeonDB! Conybeare will get back to you shortly.",
    };
  } catch (error) {
    console.error("Contact form error:", error);
    return {
      success: false,
      persisted: false,
      feedback: "Failed to save message. Please try again.",
    };
  }
}

/* ==================== ADMIN ACTIONS ==================== */

export async function loginAdminAction(password: string): Promise<{
  success: boolean;
  error?: string;
}> {
  const result = verifyPassword(password);
  if (!result.configured) {
    return {
      success: false,
      error: "ADMIN_PASSWORD is not configured in your environment variables.",
    };
  }
  if (!result.ok) {
    return {
      success: false,
      error: "Invalid admin password. Please try again.",
    };
  }
  await createAdminSession();
  revalidatePath("/admin");
  return { success: true };
}

export async function logoutAdminAction(): Promise<void> {
  await clearAdminSession();
  revalidatePath("/admin");
}

export interface ProjectFormPayload {
  title: string;
  tagline: string;
  summary: string;
  problemStatement: string;
  architectureSolution: string;
  keyFeatures: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  accentColor: string;
  category: string;
  featured: boolean;
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 64) || `project-${Date.now()}`
  );
}

function sanitizeProjectPayload(payload: ProjectFormPayload) {
  const title = payload.title.trim();
  const tagline = payload.tagline.trim();
  const summary = payload.summary.trim();
  const problemStatement = payload.problemStatement.trim();
  const architectureSolution = payload.architectureSolution.trim();
  const liveUrl = payload.liveUrl.trim() || "https://vercel.com";
  const githubUrl = payload.githubUrl.trim();
  const category = payload.category.trim() || "Full-Stack Web App";
  const accentColor = ["cyan", "purple", "emerald"].includes(
    payload.accentColor
  )
    ? payload.accentColor
    : "cyan";
  const keyFeatures = payload.keyFeatures
    .map((f) => f.trim())
    .filter(Boolean);
  const techStack = payload.techStack.map((t) => t.trim()).filter(Boolean);

  return {
    title,
    tagline,
    summary,
    problemStatement,
    architectureSolution,
    liveUrl,
    githubUrl,
    category,
    accentColor,
    keyFeatures,
    techStack,
    featured: Boolean(payload.featured),
  };
}

export async function createProjectAction(
  payload: ProjectFormPayload
): Promise<{
  success: boolean;
  project?: Project;
  error?: string;
}> {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return { success: false, error: "Unauthorized. Please sign in again." };
  }

  const db = getDb();
  if (!db) {
    return {
      success: false,
      error: "DATABASE_URL is not configured. Connect NeonDB to create projects.",
    };
  }

  const clean = sanitizeProjectPayload(payload);
  if (!clean.title || !clean.summary) {
    return {
      success: false,
      error: "Project title and summary are required.",
    };
  }

  try {
    const slug = `${slugify(clean.title)}-${Math.random().toString(36).slice(2, 6)}`;
    const [created] = await db
      .insert(projects)
      .values({
        slug,
        ...clean,
        likes: 1,
      })
      .returning();

    revalidatePath("/");
    revalidatePath("/admin");
    return { success: true, project: created };
  } catch (error) {
    console.error("Create project failed:", error);
    return {
      success: false,
      error: "Failed to create project in NeonDB.",
    };
  }
}

export async function updateProjectAction(
  id: number,
  payload: ProjectFormPayload
): Promise<{
  success: boolean;
  project?: Project;
  error?: string;
}> {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return { success: false, error: "Unauthorized. Please sign in again." };
  }

  const db = getDb();
  if (!db) {
    return {
      success: false,
      error: "DATABASE_URL is not configured.",
    };
  }

  const clean = sanitizeProjectPayload(payload);
  if (!clean.title || !clean.summary) {
    return {
      success: false,
      error: "Project title and summary are required.",
    };
  }

  try {
    const [updated] = await db
      .update(projects)
      .set(clean)
      .where(eq(projects.id, id))
      .returning();

    if (!updated) {
      return { success: false, error: "Project not found." };
    }

    revalidatePath("/");
    revalidatePath("/admin");
    return { success: true, project: updated };
  } catch (error) {
    console.error("Update project failed:", error);
    return {
      success: false,
      error: "Failed to update project in NeonDB.",
    };
  }
}

export async function deleteProjectAction(id: number): Promise<{
  success: boolean;
  error?: string;
}> {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return { success: false, error: "Unauthorized. Please sign in again." };
  }

  const db = getDb();
  if (!db) {
    return {
      success: false,
      error: "DATABASE_URL is not configured.",
    };
  }

  try {
    await db.delete(projects).where(eq(projects.id, id));
    revalidatePath("/");
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Delete project failed:", error);
    return {
      success: false,
      error: "Failed to delete project from NeonDB.",
    };
  }
}
