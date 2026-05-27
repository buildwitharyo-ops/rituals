"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import type { Product } from "@/lib/data";
import { Badge } from "./badge";
import { PriceDisplay } from "./price-display";
import { StockPill } from "./stock-pill";

interface ProductCardProps {
  product: Product;
  /** Optional brand name resolved by the parent (we don't fetch here). */
  brandName?: string | null;
  className?: string;
  priority?: boolean;
}

/**
 * Catalogue card — image, badge, name (2-line clamp for Tokopedia-length
 * titles), brand, IDR price, and stock pill. Subtle Framer Motion lift on
 * hover; image scales softly via Tailwind for a coordinated effect.
 *
 * No add-to-cart here — that lives on the product detail page (Slice 5).
 */
export function ProductCard({
  product,
  brandName,
  className,
  priority = false,
}: ProductCardProps) {
  const primaryImage = product.images[0] ?? null;

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn("group h-full", className)}
    >
      <Link
        href={`/products/${product.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-lg bg-card outline-none ring-offset-background transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-cream-100 to-cream-200">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              priority={priority}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : null}

          {product.badge ? (
            <div className="absolute left-3 top-3">
              <Badge badge={product.badge} />
            </div>
          ) : null}

          {product.stockStatus !== "in_stock" ? (
            <div className="absolute right-3 top-3">
              <StockPill status={product.stockStatus} size="sm" />
            </div>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          {brandName ? (
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {brandName}
            </p>
          ) : null}

          <h3 className="line-clamp-2 font-serif text-base leading-snug text-foreground transition-colors group-hover:text-terracotta-700">
            {product.name}
          </h3>

          <div className="mt-auto pt-2">
            <PriceDisplay
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              size="md"
            />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
