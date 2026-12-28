import { newsletterSchema } from "@/features/newsletter/newsletter.schema";
import { created, readJson, withRoute } from "@/server/http/handler";
import { newsletterService } from "@/server/container";
import { parseOrThrow } from "@/server/validation";

export const dynamic = "force-dynamic";

/** POST /api/newsletter — subscribe an email to skin notes. */
export async function POST(request: Request) {
  return withRoute(
    request,
    async ({ requestId, logger }) => {
      const body = await readJson(request);
      const input = parseOrThrow(newsletterSchema.safeParse(body));
      const result = newsletterService.subscribe(input.email);
      logger.info("Newsletter signup", { alreadySubscribed: result.alreadySubscribed });
      return created({ subscription: result }, requestId);
    },
    { rateLimit: { bucket: "newsletter", limit: 8, windowMs: 60_000 } },
  );
}
