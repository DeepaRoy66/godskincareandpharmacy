import { z } from "zod";
import type { ProductQuery, ProductSort } from "./product.types";

const SORTS: ProductSort[] = ["featured", "price-asc", "price-desc", "rating", "newest"];

const productQuerySchema = z.object({
  category: z.string().trim().min(1).max(60).optional(),
  brand: z.string().trim().min(1).max(60).optional(),
  q: z.string().trim().max(80).optional(),
  featured: z.enum(["true", "false", "1", "0"]).optional(),
  bestseller: z.enum(["true", "false", "1", "0"]).optional(),
  sort: z.enum(SORTS as [ProductSort, ...ProductSort[]]).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
});

export type ProductQueryInput = z.input<typeof productQuerySchema>;

/** Parses URL search params into a safe, typed repository query. */
export function parseProductQuery(input: Record<string, string | string[] | undefined>): ProductQuery {
  const flat = Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value]),
  );
  const parsed = productQuerySchema.safeParse(flat);
  if (!parsed.success) return {};

  const { featured, bestseller, ...rest } = parsed.data;
  return {
    ...rest,
    featured: featured === "true" || featured === "1" ? true : undefined,
    bestseller: bestseller === "true" || bestseller === "1" ? true : undefined,
  };
}
