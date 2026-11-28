import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let cachedSql: NeonQueryFunction<false, false> | null = null;
let cachedDb: NeonHttpDatabase<typeof schema> | null = null;

function getCleanDatabaseUrl(): string | null {
  const raw = process.env.DATABASE_URL?.trim();
  if (!raw) return null;
  const url = raw.replace(/^["']|["']$/g, "").trim();
  if (!url.startsWith("postgres") || url.includes("username:password@ep-your-project")) {
    return null;
  }
  return url;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(getCleanDatabaseUrl());
}

export function getSql(): NeonQueryFunction<false, false> | null {
  const url = getCleanDatabaseUrl();
  if (!url) {
    return null;
  }
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

export function getDb(): NeonHttpDatabase<typeof schema> | null {
  const sql = getSql();
  if (!sql) {
    return null;
  }
  if (!cachedDb) {
    cachedDb = drizzle(sql, { schema });
  }
  return cachedDb;
}

export const db = getDb();
export { schema };
