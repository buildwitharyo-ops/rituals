/**
 * Data contract for Rituals.
 *
 * camelCase TypeScript mirror of the SCHEMA §2 tables. The DB is snake_case;
 * the snake↔camel mapping lives only inside /lib/data (components see camelCase).
 *
 * Money is integer rupiah (`number`, but conceptually `bigint`) — never floats,
 * never strings, never formatted text. The `Rp` + dot grouping is presentation
 * only (see lib/format/idr.ts).
 */

// ─── String-literal unions (SCHEMA §3) ──────────────────────────────────────

export type ProductBadge =
  | "best_seller"
  | "new_arrival"
  | "recommended"
  | "bundle";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type OrderStatus =
  | "new"
  | "confirmed"
  | "processing"
  | "shipped"
  | "completed"
  | "cancelled";

export type PaymentStatus = "unpaid" | "paid" | "refunded";

export type DeliveryStatus = "pending" | "shipped" | "delivered";

// ─── Embedded JSON shapes ───────────────────────────────────────────────────

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

/**
 * Bean-only attributes. All optional. Empty object for gear products.
 * Display-only — no business logic depends on these.
 */
export interface ProductAttributes {
  origin?: string;
  process?: string;
  roast?: string;
  tastingNotes?: string;
  weight?: string;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string | null;
}

// ─── Tables (SCHEMA §2) ─────────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  description: string | null;
  /** Integer rupiah. No decimals, ever. */
  price: number;
  /** Original price; render struck-through ONLY when set AND > price. */
  compareAtPrice: number | null;
  categoryId: string | null;
  brandId: string | null;
  images: ProductImage[];
  specifications: ProductSpecification[];
  attributes: ProductAttributes;
  stockStatus: StockStatus;
  sku: string | null;
  badge: ProductBadge | null;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string | null;
  address: string | null;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryStatus: DeliveryStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Promotion {
  id: string;
  title: string;
  label: string | null;
  bannerImageUrl: string | null;
  productId: string | null;
  isActive: boolean;
  sortOrder: number;
  startsAt: string | null;
  endsAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SiteContent<TValue = unknown> {
  id: string;
  key: string;
  value: TValue;
  updatedAt: string;
}

// ─── Cart (MVP: client state only — SCHEMA §4) ──────────────────────────────

export interface CartLine {
  productId: string;
  quantity: number;
}

// ─── Filter / sort inputs ───────────────────────────────────────────────────

export type ProductSort =
  | "price_asc"
  | "price_desc"
  | "newest"
  | "best_seller";

export interface ProductFilters {
  /** Category slug. */
  category?: string;
  /** Brand slug. */
  brand?: string;
  /** Free-text query matched against name + brand name. */
  search?: string;
  sort?: ProductSort;
}

// ─── Strongly-typed SiteContent payloads ────────────────────────────────────

export interface HeroContent {
  title: string;
  subtitle: string;
  imageUrl: string | null;
  ctaLabel: string;
  ctaHref: string;
}

export interface BrandStoryContent {
  title: string;
  body: string;
  imageUrl: string | null;
}

export interface FeaturedCategoriesContent {
  /** Category slugs to surface on the homepage. Order = display order. */
  slugs: string[];
}

export interface FeaturedProductsContent {
  /** Product slugs to surface on the homepage. */
  slugs: string[];
}
