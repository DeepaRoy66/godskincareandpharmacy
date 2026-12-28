import type { ContactMessage } from "@/features/contact/contact.types";
import type { ContactRepository } from "@/features/contact/contact.repository";
import type { Consultation } from "@/features/consultations/consultation.types";
import type { ConsultationRepository } from "@/features/consultations/consultation.repository";
import type { Order } from "@/features/orders/order.types";
import type { OrderRepository } from "@/features/orders/order.repository";
import type { AdminCounts, AdminRepository } from "./admin.repository";

export interface AdminSummary {
  stats: AdminCounts;
  consultations: Consultation[];
  orders: Order[];
  messages: ContactMessage[];
  generatedAt: string;
}

export class AdminService {
  constructor(
    private readonly admin: AdminRepository,
    private readonly consultations: ConsultationRepository,
    private readonly orders: OrderRepository,
    private readonly contacts: ContactRepository,
  ) {}

  summary(): AdminSummary {
    return {
      stats: this.admin.counts(),
      consultations: this.consultations.findRecent(25),
      orders: this.orders.findRecent(25),
      messages: this.contacts.findRecent(25),
      generatedAt: new Date().toISOString(),
    };
  }
}
