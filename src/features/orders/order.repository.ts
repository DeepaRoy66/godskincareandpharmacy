import { getDb } from "@/server/db/client";
import type { Fulfillment, Order, OrderItem, OrderStatus } from "./order.types";

interface OrderRow {
  id: number;
  reference: string;
  customerName: string;
  phone: string;
  branchId: number;
  branchName: string;
  fulfillment: Fulfillment;
  note: string | null;
  total: number;
  itemCount: number;
  status: OrderStatus;
  createdAt: string;
}

interface OrderItemRow {
  id: number;
  orderId: number;
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface InsertOrder {
  reference: string;
  customerName: string;
  phone: string;
  branchId: number;
  fulfillment: Fulfillment;
  note: string | null;
  total: number;
  itemCount: number;
}

export interface InsertOrderItem {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

const ORDER_SELECT = `
  SELECT o.id, o.reference, o.customer_name AS customerName, o.phone,
         o.branch_id AS branchId, b.name AS branchName, o.fulfillment, o.note,
         o.total, o.item_count AS itemCount, o.status, o.created_at AS createdAt
  FROM orders o
  JOIN branches b ON b.id = o.branch_id
`;

export class OrderRepository {
  /** Inserts the order and its line items atomically. */
  createWithItems(order: InsertOrder, items: InsertOrderItem[]): number {
    const db = getDb();

    const transaction = db.transaction(() => {
      const result = db
        .prepare(
          `INSERT INTO orders (reference, customer_name, phone, branch_id, fulfillment, note, total, item_count)
           VALUES (@reference, @customerName, @phone, @branchId, @fulfillment, @note, @total, @itemCount)`,
        )
        .run(order);

      const orderId = Number(result.lastInsertRowid);
      const insertItem = db.prepare(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total)
         VALUES (@orderId, @productId, @productName, @unitPrice, @quantity, @lineTotal)`,
      );

      for (const item of items) {
        insertItem.run({ ...item, orderId });
      }

      return orderId;
    });

    return transaction();
  }

  findById(id: number): Order | null {
    const db = getDb();
    const row = db.prepare(`${ORDER_SELECT} WHERE o.id = ?`).get(id) as OrderRow | undefined;
    if (!row) return null;

    const items = db
      .prepare(
        `SELECT id, product_id AS productId, product_name AS productName, unit_price AS unitPrice,
                quantity, line_total AS lineTotal
         FROM order_items WHERE order_id = ? ORDER BY id ASC`,
      )
      .all(id) as Omit<OrderItemRow, "orderId">[];

    return { ...row, items };
  }

  /** Two queries total — avoids N+1 when loading the admin feed. */
  findRecent(limit = 50): Order[] {
    const db = getDb();
    const safeLimit = Math.min(Math.max(limit, 1), 200);
    const orders = db.prepare(`${ORDER_SELECT} ORDER BY o.id DESC LIMIT ?`).all(safeLimit) as OrderRow[];
    if (orders.length === 0) return [];

    const placeholders = orders.map(() => "?").join(", ");
    const itemRows = db
      .prepare(
        `SELECT id, order_id AS orderId, product_id AS productId, product_name AS productName,
                unit_price AS unitPrice, quantity, line_total AS lineTotal
         FROM order_items WHERE order_id IN (${placeholders}) ORDER BY id ASC`,
      )
      .all(...orders.map((order) => order.id)) as OrderItemRow[];

    const itemsByOrder = new Map<number, OrderItem[]>();
    for (const { orderId, ...item } of itemRows) {
      const list = itemsByOrder.get(orderId) ?? [];
      list.push(item);
      itemsByOrder.set(orderId, list);
    }

    return orders.map((order) => ({ ...order, items: itemsByOrder.get(order.id) ?? [] }));
  }

  count(): number {
    const row = getDb().prepare("SELECT COUNT(*) AS count FROM orders").get() as { count: number };
    return row.count;
  }

  revenue(): number {
    const row = getDb()
      .prepare("SELECT COALESCE(SUM(total), 0) AS total FROM orders WHERE status != 'cancelled'")
      .get() as { total: number };
    return row.total;
  }
}
