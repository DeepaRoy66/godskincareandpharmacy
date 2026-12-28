import { z } from "zod";
import { phoneSchema } from "@/features/consultations/consultation.schema";

export const orderItemSchema = z.object({
  productId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().min(1, "Minimum quantity is 1.").max(10, "Maximum 10 per product."),
});

export const orderSchema = z.object({
  customerName: z.string().trim().min(2, "Please tell us your name.").max(80, "Name is too long."),
  phone: phoneSchema,
  branchId: z.coerce.number().int().positive("Choose a pickup branch."),
  fulfillment: z.enum(["pickup", "delivery"], { message: "Choose pickup or home delivery." }),
  note: z.string().trim().max(500, "Please keep the note under 500 characters.").optional(),
  items: z.array(orderItemSchema).min(1, "Your bag is empty.").max(30, "Too many items in one request."),
});

export type OrderFormValues = z.input<typeof orderSchema>;
