/**
 * Deletes the local SQLite database so it is recreated and re-seeded on the
 * next request. Only touches files inside this project's ./data directory.
 * Run with: npm run db:reset
 */
import { rm, readdir } from "node:fs/promises";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");

try {
  const entries = await readdir(dataDir);
  let removed = 0;

  for (const entry of entries) {
    if (/^god-pharmacy\.db(-shm|-wal)?$/.test(entry)) {
      await rm(path.join(dataDir, entry), { force: true });
      removed += 1;
    }
  }

  console.log(removed > 0 ? `Removed ${removed} database file(s). They will be recreated on next run.` : "No database files found.");
} catch (error) {
  if (error && error.code === "ENOENT") {
    console.log("No data directory yet — nothing to reset.");
  } else {
    throw error;
  }
}
