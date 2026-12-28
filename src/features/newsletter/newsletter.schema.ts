import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address.").max(160, "Email is too long."),
});

export type NewsletterFormValues = z.input<typeof newsletterSchema>;
