export type OrderStatus = "pending" | "confirmed" | "ready" | "completed" | "cancelled";
export type Fulfillment = "pickup" | "delivery";

export interface OrderItemInput {
  productId: number;
  quantity: number;
}

export interface CreateOrderInput {
  customerName: string;
  phone: string;
  branchId: number;
  fulfillment: Fulfillment;
  note?: string;
  items: OrderItemInput[];
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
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
  items: OrderItem[];
}

export interface OrderConfirmation {
  reference: string;
  total: number;
  itemCount: number;
  status: OrderStatus;
  branchName: string;
  fulfillment: Fulfillment;
}
