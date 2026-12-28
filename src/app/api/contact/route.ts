import { contactSchema } from "@/features/contact/contact.schema";
import { created, readJson, withRoute } from "@/server/http/handler";
import { contactService } from "@/server/container";
import { parseOrThrow } from "@/server/validation";

export const dynamic = "force-dynamic";

/** POST /api/contact — send a message to the pharmacy team. */
export async function POST(request: Request) {
  return withRoute(
    request,
    async ({ requestId, logger }) => {
      const body = await readJson(request);
      const input = parseOrThrow(contactSchema.safeParse(body));
      const message = contactService.create(input);
      logger.info("Contact message received", { messageId: message.id, subject: message.subject });
      return created({ reference: message.reference }, requestId);
    },
    { rateLimit: { bucket: "contact", limit: 6, windowMs: 60_000 } },
  );
}
