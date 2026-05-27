/**
 * THE data layer. The only module that pages and components are allowed to
 * import for data access. The mock arrays in `./mock/*` are private to this
 * folder and MUST NOT be imported anywhere else.
 *
 * Getters are `async` even though they currently return synchronous arrays —
 * so the signatures already match the Supabase queries the backend phase will
 * swap in. When that swap happens, only this file changes; consumers don't.
 *
 * Active filtering (`isActive = true`) is applied here, not in components, so
 * every consumer inherits it. Same for sort defaults.
 */

import { brandsSeed } from "./mock/brands";
import { categoriesSeed } from "./mock/categories";
import { ordersSeed } from "./mock/orders";
import { productsSeed } from "./mock/products";
import { promotionsSeed } from "./mock/promotions";
import { siteContentSeed } from "./mock/siteContent";
import type {
  Brand,
  Category,
  Order,
  Product,
  ProductFilters,
  ProductSort,
  Promotion,
  SiteContent,
} from "./types";

// ─── helpers (private) ──────────────────────────────────────────────────────

function byActive<T extends { isActive: boolean }>(rows: readonly T[]): T[] {
  return rows.filter((r) => r.isActive);
}

function applySort(products: Product[], sort: ProductSort | undefined): Product[] {
  // `sort` may be undefined or any of the four documented sorts. Default order
  // is "newest" — the most useful default for a catalogue first page.
  const effective: ProductSort = sort ?? "newest";
  const sorted = [...products];
  switch (effective) {
    case "price_asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "best_seller":
      // best_seller-badged products first, then newest within each bucket.
      sorted.sort((a, b) => {
        const aBest = a.badge === "best_seller" ? 0 : 1;
        const bBest = b.badge === "best_seller" ? 0 : 1;
        if (aBest !== bBest) return aBest - bBest;
        return b.createdAt.localeCompare(a.createdAt);
      });
      break;
    case "newest":
    default:
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }
  return sorted;
}

function matchesSearch(p: Product, query: string, brandNameById: Map<string, string>): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystacks = [
    p.name,
    p.shortDescription ?? "",
    p.sku ?? "",
    p.brandId ? brandNameById.get(p.brandId) ?? "" : "",
  ];
  return haystacks.some((h) => h.toLowerCase().includes(q));
}

// ─── categories ─────────────────────────────────────────────────────────────

export async function getCategories(): Promise<Category[]> {
  return byActive(categoriesSeed).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const c = categoriesSeed.find((row) => row.slug === slug && row.isActive);
  return c ?? null;
}

// ─── brands ─────────────────────────────────────────────────────────────────

export async function getBrands(): Promise<Brand[]> {
  return byActive(brandsSeed).sort((a, b) => a.name.localeCompare(b.name));
}

// ─── products ───────────────────────────────────────────────────────────────

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const { category, brand, search, sort } = filters;

  // Resolve slug filters → ids (so consumers can pass either slug or nothing).
  const categoryId = category
    ? categoriesSeed.find((c) => c.slug === category && c.isActive)?.id ?? null
    : null;
  const brandId = brand
    ? brandsSeed.find((b) => b.slug === brand && b.isActive)?.id ?? null
    : null;

  // If the caller asked for a category/brand that doesn't exist (or is
  // inactive), the result is empty — matching what an SQL JOIN would return.
  if (category && !categoryId) return [];
  if (brand && !brandId) return [];

  const brandNameById = new Map(brandsSeed.map((b) => [b.id, b.name]));

  const filtered = productsSeed.filter((p) => {
    if (!p.isActive) return false;
    if (categoryId && p.categoryId !== categoryId) return false;
    if (brandId && p.brandId !== brandId) return false;
    if (search && !matchesSearch(p, search, brandNameById)) return false;
    return true;
  });

  return applySort(filtered, sort);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const p = productsSeed.find((row) => row.slug === slug && row.isActive);
  return p ?? null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return productsSeed
    .filter((p) => p.isActive && p.isFeatured)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getBestSellers(): Promise<Product[]> {
  return productsSeed
    .filter((p) => p.isActive && p.badge === "best_seller")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getRelatedProducts(productId: string): Promise<Product[]> {
  const current = productsSeed.find((p) => p.id === productId);
  if (!current) return [];

  const sameCategory: Product[] = [];
  const sameBrandOnly: Product[] = [];

  for (const p of productsSeed) {
    if (!p.isActive) continue;
    if (p.id === current.id) continue;

    const matchCategory =
      current.categoryId !== null && p.categoryId === current.categoryId;
    const matchBrand =
      current.brandId !== null && p.brandId === current.brandId;

    if (matchCategory) {
      sameCategory.push(p);
    } else if (matchBrand) {
      sameBrandOnly.push(p);
    }
  }

  // Prefer same-category matches; fill the rest from same-brand. Cap at 4.
  return [...sameCategory, ...sameBrandOnly].slice(0, 4);
}

// ─── promotions ─────────────────────────────────────────────────────────────

export async function getPromotions(): Promise<Promotion[]> {
  return byActive(promotionsSeed).sort((a, b) => a.sortOrder - b.sortOrder);
}

// ─── site content ───────────────────────────────────────────────────────────

export async function getSiteContent<TValue = unknown>(
  key: string
): Promise<SiteContent<TValue> | null> {
  const row = siteContentSeed.find((r) => r.key === key);
  return (row as SiteContent<TValue> | undefined) ?? null;
}

// ─── orders (admin only) ────────────────────────────────────────────────────

export async function getOrders(): Promise<Order[]> {
  // Admin context — no `isActive` filter; sort newest first.
  return [...ordersSeed].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Re-export types so consumers can `import { Product, ... } from "@/lib/data"`.
export type {
  Brand,
  BrandStoryContent,
  CartLine,
  Category,
  DeliveryStatus,
  FeaturedCategoriesContent,
  FeaturedProductsContent,
  HeroContent,
  Order,
  OrderItemSnapshot,
  OrderStatus,
  PaymentStatus,
  Product,
  ProductAttributes,
  ProductBadge,
  ProductFilters,
  ProductImage,
  ProductSort,
  ProductSpecification,
  Promotion,
  SiteContent,
  StockStatus,
} from "./types";
