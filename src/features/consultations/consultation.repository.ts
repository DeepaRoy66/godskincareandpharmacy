import { getDb } from "@/server/db/client";
import type { Consultation, ConsultationStatus } from "./consultation.types";

interface ConsultationRow {
  id: number;
  reference: string;
  name: string;
  phone: string;
  email: string | null;
  branchId: number;
  branchName: string;
  concern: string;
  preferredDate: string | null;
  preferredTime: string | null;
  message: string | null;
  status: ConsultationStatus;
  createdAt: string;
}

export interface InsertConsultation {
  reference: string;
  name: string;
  phone: string;
  email: string | null;
  branchId: number;
  concern: string;
  preferredDate: string | null;
  preferredTime: string | null;
  message: string | null;
}

const CONSULTATION_SELECT = `
  SELECT c.id, c.reference, c.name, c.phone, c.email,
         c.branch_id AS branchId, b.name AS branchName,
         c.concern, c.preferred_date AS preferredDate, c.preferred_time AS preferredTime,
         c.message, c.status, c.created_at AS createdAt
  FROM consultations c
  JOIN branches b ON b.id = c.branch_id
`;

export class ConsultationRepository {
  create(input: InsertConsultation): number {
    const result = getDb()
      .prepare(
        `INSERT INTO consultations (reference, name, phone, email, branch_id, concern, preferred_date, preferred_time, message)
         VALUES (@reference, @name, @phone, @email, @branchId, @concern, @preferredDate, @preferredTime, @message)`,
      )
      .run(input);
    return Number(result.lastInsertRowid);
  }

  findById(id: number): Consultation | null {
    const row = getDb().prepare(`${CONSULTATION_SELECT} WHERE c.id = ?`).get(id) as ConsultationRow | undefined;
    return row ?? null;
  }

  findRecent(limit = 50): Consultation[] {
    return getDb()
      .prepare(`${CONSULTATION_SELECT} ORDER BY c.id DESC LIMIT ?`)
      .all(Math.min(Math.max(limit, 1), 200)) as ConsultationRow[];
  }

  count(): number {
    const row = getDb().prepare("SELECT COUNT(*) AS count FROM consultations").get() as { count: number };
    return row.count;
  }
}
