import { mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { getDatabasePath } from "@/server/config/env";
import { logger } from "@/server/logger";
import { runMigrations } from "./migrate";
import { seedDatabase } from "./seed";

declare global {
  var __godPharmacyDb: Database.Database | undefined;
}

function createConnection(): Database.Database {
  const dbPath = getDatabasePath();
  mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.pragma("busy_timeout = 5000");

  runMigrations(db);
  seedDatabase(db);

  logger.info("Database ready", { path: dbPath });
  return db;
}

/**
 * Process-wide singleton. Cached on globalThis so Next.js dev hot-reloads do
 * not open a new SQLite handle on every module refresh.
 */
export function getDb(): Database.Database {
  if (!globalThis.__godPharmacyDb) {
    globalThis.__godPharmacyDb = createConnection();
  }
  return globalThis.__godPharmacyDb;
}

export function checkDatabase(): { ok: boolean; products: number } {
  try {
    const row = getDb().prepare("SELECT COUNT(*) AS count FROM products").get() as { count: number };
    return { ok: true, products: row.count };
  } catch (error) {
    logger.error("Database readiness check failed", { error: error instanceof Error ? error.message : "unknown" });
    return { ok: false, products: 0 };
  }
}

export function closeDatabase(): void {
  if (globalThis.__godPharmacyDb) {
    globalThis.__godPharmacyDb.close();
    globalThis.__godPharmacyDb = undefined;
  }
}
