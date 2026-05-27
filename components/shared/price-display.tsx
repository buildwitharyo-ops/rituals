import { cn } from "@/lib/utils";
import { discountPercent, idr } from "@/lib/format";

interface PriceDisplayProps {
  price: number;
  compareAtPrice?: number | null;
  /** Show the "-NN%" pill beside the prices when a real discount exists. */
  showDiscountBadge?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { current: "text-sm", original: "text-xs", gap: "gap-1.5" },
  md: { current: "text-base", original: "text-sm", gap: "gap-2" },
  lg: { current: "text-2xl", original: "text-base", gap: "gap-2.5" },
} as const;

/**
 * Renders an IDR price. Strikes through `compareAtPrice` ONLY when it's
 * present AND strictly greater than `price` (SCHEMA §5, CLAUDE.md gotcha #6).
 * Discount % is derived at render time and never stored.
 */
export function PriceDisplay({
  price,
  compareAtPrice,
  showDiscountBadge = false,
  size = "md",
  className,
}: PriceDisplayProps) {
  const discount = discountPercent(price, compareAtPrice);
  const hasDiscount = discount !== null;
  const sizes = sizeMap[size];

  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-baseline",
        sizes.gap,
        className
      )}
    >
      <span
        className={cn(
          "font-semibold tracking-tight text-foreground",
          sizes.current
        )}
      >
        {idr(price)}
      </span>
      {hasDiscount ? (
        <span
          className={cn(
            "text-muted-foreground line-through decoration-1",
            sizes.original
          )}
        >
          {idr(compareAtPrice!)}
        </span>
      ) : null}
      {hasDiscount && showDiscountBadge ? (
        <span className="inline-flex items-center rounded-full bg-terracotta/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-terracotta-700">
          -{discount}%
        </span>
      ) : null}
    </div>
  );
}
