import { z } from "zod";
import { CONSULTATION_CONCERNS, CONSULTATION_TIMES } from "./consultation.types";

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^(?:\+?977[-\s]?)?9[678]\d{8}$/, "Enter a valid Nepali mobile number, e.g. 9800000001.");

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80, "Name is too long."),
  phone: phoneSchema,
  email: z.union([z.email("Enter a valid email address."), z.literal("")]).optional(),
  branchId: z.coerce.number().int().positive("Choose a branch."),
  concern: z.enum(CONSULTATION_CONCERNS, { message: "Choose a skin concern." }),
  preferredDate: z
    .union([z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date."), z.literal("")])
    .optional(),
  preferredTime: z.union([z.enum(CONSULTATION_TIMES), z.literal("")]).optional(),
  message: z.string().trim().max(600, "Please keep this under 600 characters.").optional(),
});

export type ConsultationFormValues = z.input<typeof consultationSchema>;
