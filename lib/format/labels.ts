import type { ProductBadge, StockStatus } from "@/lib/data";

/**
 * Human-readable label for a stock_status value.
 * `low_stock` is a label only; CTA logic lives in the page that uses it.
 */
export function stockLabel(status: StockStatus): string {
  switch (status) {
    case "in_stock":
      return "In stock";
    case "low_stock":
      return "Low stock";
    case "out_of_stock":
      return "Out of stock";
  }
}

/**
 * Human-readable label for a product badge.
 * Only one badge per product (SCHEMA §2).
 */
export function badgeLabel(badge: ProductBadge): string {
  switch (badge) {
    case "best_seller":
      return "Best Seller";
    case "new_arrival":
      return "New Arrival";
    case "recommended":
      return "Recommended";
    case "bundle":
      return "Bundle";
  }
}
