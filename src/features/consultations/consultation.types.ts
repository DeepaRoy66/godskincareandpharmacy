export const CONSULTATION_CONCERNS = [
  "Acne & breakouts",
  "Pigmentation & dark spots",
  "Dullness & glow",
  "Dryness & barrier repair",
  "Sensitive skin",
  "Anti-ageing & fine lines",
  "Sunscreen & daily protection",
  "General skin check-in",
] as const;

export const CONSULTATION_TIMES = [
  "Morning (8:00 – 11:00 AM)",
  "Afternoon (11:00 AM – 4:00 PM)",
  "Evening (4:00 – 8:00 PM)",
] as const;

export type ConsultationConcern = (typeof CONSULTATION_CONCERNS)[number];
export type ConsultationTime = (typeof CONSULTATION_TIMES)[number];
export type ConsultationStatus = "new" | "confirmed" | "completed" | "cancelled";

export interface CreateConsultationInput {
  name: string;
  phone: string;
  email?: string;
  branchId: number;
  concern: ConsultationConcern;
  preferredDate?: string;
  preferredTime?: ConsultationTime;
  message?: string;
}

export interface Consultation {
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
