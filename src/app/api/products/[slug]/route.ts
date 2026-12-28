import { ok, withRoute } from "@/server/http/handler";
import { productService } from "@/server/container";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

/** GET /api/products/:slug */
export async function GET(request: Request, context: RouteContext) {
  return withRoute(request, async ({ requestId }) => {
    const { slug } = await context.params;
    const product = productService.getBySlug(slug);
    const related = productService.listRelated(product);
    return ok({ product, related }, { requestId });
  });
}
