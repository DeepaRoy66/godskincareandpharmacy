import { getDb } from "@/server/db/client";
import type { NewsletterSubscriber } from "./newsletter.types";

export class NewsletterRepository {
  findByEmail(email: string): NewsletterSubscriber | null {
    const row = getDb()
      .prepare("SELECT id, email, created_at AS createdAt FROM newsletter_subscribers WHERE email = ? COLLATE NOCASE")
      .get(email) as NewsletterSubscriber | undefined;
    return row ?? null;
  }

  /** Returns true when a new row was inserted, false for an existing email. */
  insert(email: string): boolean {
    const result = getDb()
      .prepare("INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)")
      .run(email);
    return result.changes > 0;
  }

  count(): number {
    const row = getDb().prepare("SELECT COUNT(*) AS count FROM newsletter_subscribers").get() as { count: number };
    return row.count;
  }
}
