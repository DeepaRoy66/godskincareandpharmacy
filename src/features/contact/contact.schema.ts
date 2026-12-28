import { z } from "zod";
import { CONTACT_SUBJECTS } from "./contact.types";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80, "Name is too long."),
  email: z.email("Enter a valid email address.").max(160, "Email is too long."),
  phone: z.union([z.string().trim().max(24, "Phone number is too long."), z.literal("")]).optional(),
  subject: z.enum(CONTACT_SUBJECTS, { message: "Choose a subject." }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a little more detail (at least 10 characters).")
    .max(1200, "Please keep your message under 1200 characters."),
});

export type ContactFormValues = z.input<typeof contactSchema>;
