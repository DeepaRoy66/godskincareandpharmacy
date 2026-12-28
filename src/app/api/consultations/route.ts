import { consultationSchema } from "@/features/consultations/consultation.schema";
import { created, readJson, withRoute } from "@/server/http/handler";
import { consultationService } from "@/server/container";
import { parseOrThrow } from "@/server/validation";

export const dynamic = "force-dynamic";

/** POST /api/consultations — book a pharmacist-led skin consultation. */
export async function POST(request: Request) {
  return withRoute(
    request,
    async ({ requestId, logger }) => {
      const body = await readJson(request);
      const input = parseOrThrow(consultationSchema.safeParse(body));
      const consultation = consultationService.create({
        ...input,
        email: input.email || undefined,
        preferredDate: input.preferredDate || undefined,
        preferredTime: input.preferredTime || undefined,
        message: input.message || undefined,
      });
      logger.info("Consultation booked", {
        consultationId: consultation.id,
        branchId: consultation.branchId,
        concern: consultation.concern,
      });
      return created({ consultation }, requestId);
    },
    { rateLimit: { bucket: "consultations", limit: 8, windowMs: 60_000 } },
  );
}
