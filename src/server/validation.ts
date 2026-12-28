import type { ZodError } from "zod";
import { ValidationError, type FieldError } from "@/server/errors";

/** Converts Zod issues into the API's consistent field-error shape. */
export function toFieldErrors(error: ZodError): FieldError[] {
  return error.issues.map((issue) => ({
    field: issue.path.join(".") || "form",
    message: issue.message,
  }));
}

export function parseOrThrow<T>(result: { success: true; data: T } | { success: false; error: ZodError }): T {
  if (!result.success) throw new ValidationError(toFieldErrors(result.error));
  return result.data;
}
