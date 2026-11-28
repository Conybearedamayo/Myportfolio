import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { count, inArray } from "drizzle-orm";
import { guestbook, projects } from "./schema";
import {
  LEGACY_DEMO_SLUGS,
  SEED_GUESTBOOK,
  SEED_PROJECTS,
} from "./fallback-data";

async function seed() {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (!databaseUrl) {
    console.error(
      "Missing DATABASE_URL in environment. Copy .env.example to .env and add your NeonDB connection string."
    );
    process.exit(1);
  }

  const sql = neon(databaseUrl);
  const db = drizzle(sql);

  console.log("Syncing NeonDB with Conybeare Amores Damayo's 8 live projects...");

  // Remove earlier placeholder sample projects if present
  await db
    .delete(projects)
    .where(inArray(projects.slug, LEGACY_DEMO_SLUGS));

  for (const project of SEED_PROJECTS) {
    await db
      .insert(projects)
      .values(project)
      .onConflictDoUpdate({
        target: projects.slug,
        set: {
          title: project.title,
          tagline: project.tagline,
          summary: project.summary,
          problemStatement: project.problemStatement,
          architectureSolution: project.architectureSolution,
          keyFeatures: project.keyFeatures,
          techStack: project.techStack,
          liveUrl: project.liveUrl,
          githubUrl: project.githubUrl,
          accentColor: project.accentColor,
          category: project.category,
          featured: project.featured,
        },
      });
  }

  const [{ value: projectTotal }] = await db
    .select({ value: count() })
    .from(projects);
  console.log(`Projects table synced (${projectTotal} total records).`);

  const [{ value: guestbookTotal }] = await db
    .select({ value: count() })
    .from(guestbook);

  if (guestbookTotal === 0) {
    await db.insert(guestbook).values(SEED_GUESTBOOK);
    console.log(`Inserted ${SEED_GUESTBOOK.length} starter guestbook entries.`);
  } else {
    console.log(`Guestbook already has ${guestbookTotal} entries (kept).`);
  }

  console.log("Seed completed successfully!");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
