import { orderSchema } from "@/features/orders/order.schema";
import { created, readJson, withRoute } from "@/server/http/handler";
import { orderService } from "@/server/container";
import { parseOrThrow } from "@/server/validation";

export const dynamic = "force-dynamic";

/** POST /api/orders — submit an order request (pickup or home delivery). */
export async function POST(request: Request) {
  return withRoute(
    request,
    async ({ requestId, logger }) => {
      const body = await readJson(request);
      const input = parseOrThrow(orderSchema.safeParse(body));
      const order = orderService.create(input);
      logger.info("Order request created", {
        reference: order.reference,
        itemCount: order.itemCount,
        total: order.total,
        branchId: input.branchId,
        fulfillment: order.fulfillment,
      });
      return created({ order }, requestId);
    },
    { rateLimit: { bucket: "orders", limit: 8, windowMs: 60_000 } },
  );
}
