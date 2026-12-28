import { getDb } from "@/server/db/client";

export interface AdminCounts {
  consultations: number;
  orders: number;
  messages: number;
  subscribers: number;
  products: number;
  orderRequestValue: number;
}

export class AdminRepository {
  counts(): AdminCounts {
    const db = getDb();
    const count = (table: string): number => {
      const row = db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get() as { count: number };
      return row.count;
    };
    const value = db
      .prepare("SELECT COALESCE(SUM(total), 0) AS total FROM orders WHERE status != 'cancelled'")
      .get() as { total: number };

    return {
      consultations: count("consultations"),
      orders: count("orders"),
      messages: count("contact_messages"),
      subscribers: count("newsletter_subscribers"),
      products: count("products"),
      orderRequestValue: value.total,
    };
  }
}
