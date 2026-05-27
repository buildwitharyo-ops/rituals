import { cn } from "@/lib/utils";
import { badgeLabel } from "@/lib/format";
import type { ProductBadge } from "@/lib/data";

interface BadgeProps {
  badge: ProductBadge;
  className?: string;
}

/**
 * Tonal badge for the four ProductBadge values. Terracotta-led with subtle
 * variants so multiple badges in one viewport read as a small system rather
 * than four random colours.
 */
const tone: Record<ProductBadge, string> = {
  best_seller: "bg-terracotta text-primary-foreground",
  recommended: "bg-espresso text-cream-50",
  new_arrival: "bg-cream-200 text-espresso ring-1 ring-inset ring-terracotta/30",
  bundle: "bg-terracotta-700 text-primary-foreground",
};

export function Badge({ badge, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]",
        tone[badge],
        className
      )}
    >
      {badgeLabel(badge)}
    </span>
  );
}
