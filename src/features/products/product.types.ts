export interface ProductSummary {
  id: number;
  slug: string;
  name: string;
  brandId: number;
  brandName: string;
  brandSlug: string;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  price: number;
  compareAtPrice: number | null;
  size: string;
  skinConcern: string;
  image: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured: boolean;
  isBestseller: boolean;
}

export interface ProductDetail extends ProductSummary {
  description: string;
  keyIngredients: string[];
  howToUse: string;
  brandTagline: string;
  brandDescription: string;
  brandOrigin: string;
}

export type ProductSort = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

export interface ProductQuery {
  category?: string;
  brand?: string;
  q?: string;
  featured?: boolean;
  bestseller?: boolean;
  sort?: ProductSort;
  limit?: number;
}

export interface CategorySummary {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface BrandSummary {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  origin: string;
  productCount: number;
}

export interface BrandDetail extends BrandSummary {
  products: ProductSummary[];
}
