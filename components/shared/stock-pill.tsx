import { cn } from "@/lib/utils";
import { stockLabel } from "@/lib/format";
import type { StockStatus } from "@/lib/data";

interface StockPillProps {
  status: StockStatus;
  className?: string;
  /** Compact variant for ProductCard slots. */
  size?: "sm" | "md";
}

const tone: Record<StockStatus, string> = {
  in_stock:
    "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-600/15",
  low_stock:
    "bg-amber-50 text-amber-900 ring-1 ring-inset ring-amber-600/20",
  out_of_stock:
    "bg-muted text-muted-foreground ring-1 ring-inset ring-border",
};

const dot: Record<StockStatus, string> = {
  in_stock: "bg-emerald-600",
  low_stock: "bg-amber-500",
  out_of_stock: "bg-muted-foreground/50",
};

export function StockPill({ status, className, size = "md" }: StockPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs",
        tone[status],
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dot[status])} aria-hidden />
      {stockLabel(status)}
    </span>
  );
}
