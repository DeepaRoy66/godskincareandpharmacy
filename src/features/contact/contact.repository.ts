import { getDb } from "@/server/db/client";
import type { ContactMessage, ContactStatus } from "./contact.types";

export interface InsertContactMessage {
  reference: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
}

interface ContactRow {
  id: number;
  reference: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
}

const CONTACT_SELECT = `
  SELECT id, reference, name, email, phone, subject, message, status, created_at AS createdAt
  FROM contact_messages
`;

export class ContactRepository {
  create(input: InsertContactMessage): number {
    const result = getDb()
      .prepare(
        `INSERT INTO contact_messages (reference, name, email, phone, subject, message)
         VALUES (@reference, @name, @email, @phone, @subject, @message)`,
      )
      .run(input);
    return Number(result.lastInsertRowid);
  }

  findById(id: number): ContactMessage | null {
    const row = getDb().prepare(`${CONTACT_SELECT} WHERE id = ?`).get(id) as ContactRow | undefined;
    return row ?? null;
  }

  findRecent(limit = 50): ContactMessage[] {
    return getDb()
      .prepare(`${CONTACT_SELECT} ORDER BY id DESC LIMIT ?`)
      .all(Math.min(Math.max(limit, 1), 200)) as ContactRow[];
  }

  count(): number {
    const row = getDb().prepare("SELECT COUNT(*) AS count FROM contact_messages").get() as { count: number };
    return row.count;
  }
}
