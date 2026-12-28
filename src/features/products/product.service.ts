import { NotFoundError } from "@/server/errors";
import type { ProductRepository } from "./product.repository";
import type {
  BrandDetail,
  BrandSummary,
  CategorySummary,
  ProductDetail,
  ProductQuery,
  ProductSummary,
} from "./product.types";

export class ProductService {
  constructor(private readonly products: ProductRepository) {}

  list(query: ProductQuery = {}): ProductSummary[] {
    return this.products.findMany(query);
  }

  getBySlug(slug: string): ProductDetail {
    const product = this.products.findBySlug(slug);
    if (!product) throw new NotFoundError("Product", slug);
    return product;
  }

  listCategories(): CategorySummary[] {
    return this.products.findCategories();
  }

  listBrands(): BrandSummary[] {
    return this.products.findBrands();
  }

  getBrand(slug: string): BrandDetail {
    const brand = this.products.findBrands().find((item) => item.slug === slug);
    if (!brand) throw new NotFoundError("Brand", slug);
    return { ...brand, products: this.products.findMany({ brand: slug, sort: "featured" }) };
  }

  listRelated(product: ProductDetail, limit = 4): ProductSummary[] {
    const sameCategory = this.products
      .findMany({ category: product.categorySlug, sort: "featured" })
      .filter((item) => item.id !== product.id);

    if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

    const sameBrand = this.products
      .findMany({ brand: product.brandSlug, sort: "featured" })
      .filter((item) => item.id !== product.id && !sameCategory.some((p) => p.id === item.id));

    return [...sameCategory, ...sameBrand].slice(0, limit);
  }
}
