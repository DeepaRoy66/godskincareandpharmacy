export const CONTACT_SUBJECTS = [
  "General enquiry",
  "Product availability",
  "Order support",
  "Feedback",
  "Partnership / brand enquiry",
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];
export type ContactStatus = "new" | "read" | "resolved";

export interface CreateContactInput {
  name: string;
  email: string;
  phone?: string;
  subject: ContactSubject;
  message: string;
}

export interface ContactMessage {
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
