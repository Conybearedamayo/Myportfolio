import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let cachedSql: NeonQueryFunction<false, false> | null = null;
let cachedDb: NeonHttpDatabase<typeof schema> | null = null;

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(
    url &&
      url.startsWith("postgres") &&
      !url.includes("username:password@ep-your-project")
  );
}

export function getSql(): NeonQueryFunction<false, false> | null {
  if (!isDatabaseConfigured()) {
    return null;
  }
  if (!cachedSql) {
    cachedSql = neon(process.env.DATABASE_URL!.trim());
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
