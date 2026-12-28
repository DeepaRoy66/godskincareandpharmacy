import { ok, withRoute } from "@/server/http/handler";
import { productService } from "@/server/container";

export const dynamic = "force-dynamic";

/** GET /api/brands — brands with product counts. */
export async function GET(request: Request) {
  return withRoute(request, async ({ requestId }) => {
    const brands = productService.listBrands();
    return ok(brands, { meta: { count: brands.length }, requestId });
  });
}
