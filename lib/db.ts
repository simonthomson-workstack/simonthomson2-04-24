import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@shared/schema";

const globalForDb = globalThis as unknown as {
  __pgPool?: Pool;
  __drizzleDb?: NodePgDatabase<typeof schema>;
};

export function isDatabaseConfigured(): boolean {
  return !!process.env.DATABASE_URL;
}

export function getDb(): NodePgDatabase<typeof schema> {
  if (globalForDb.__drizzleDb) return globalForDb.__drizzleDb;
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }
  const pool = globalForDb.__pgPool ?? new Pool({ connectionString: process.env.DATABASE_URL });
  globalForDb.__pgPool = pool;
  const db = drizzle(pool, { schema });
  globalForDb.__drizzleDb = db;
  return db;
}
