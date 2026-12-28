import type Database from "better-sqlite3";
import { logger } from "@/server/logger";
import { migrations } from "./migrations";

interface AppliedRow {
  id: string;
}

/**
 * Applies every pending migration once, in order, inside a transaction.
 * Each migration is recorded in `schema_migrations`.
 */
export function runMigrations(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const applied = new Set(
    (db.prepare("SELECT id FROM schema_migrations").all() as AppliedRow[]).map((row) => row.id),
  );

  for (const migration of migrations) {
    if (applied.has(migration.id)) continue;

    const apply = db.transaction(() => {
      db.exec(migration.up);
      db.prepare("INSERT INTO schema_migrations (id) VALUES (?)").run(migration.id);
    });

    apply();
    logger.info("Database migration applied", { migration: migration.id });
  }
}
