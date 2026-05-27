import * as React from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTAButtonProps extends Omit<ButtonProps, "variant"> {
  /** primary = terracotta solid · secondary = espresso outline */
  tone?: "primary" | "secondary";
}

/**
 * Marketing-grade CTA. Thin wrapper around the shadcn Button that locks down
 * size + variant for hero / section / card CTAs so they're visually consistent
 * everywhere (without anyone reaching for the wrong Button preset).
 */
export const CTAButton = React.forwardRef<HTMLButtonElement, CTAButtonProps>(
  ({ tone = "primary", size = "lg", className, ...props }, ref) => {
    const variant = tone === "primary" ? "default" : "outline";
    return (
      <Button
        ref={ref}
        size={size}
        variant={variant}
        className={cn(
          tone === "secondary" && "border-espresso/30 hover:border-espresso/60",
          className
        )}
        {...props}
      />
    );
  }
);
CTAButton.displayName = "CTAButton";
