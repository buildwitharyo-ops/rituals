import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Small terracotta eyebrow above the title (e.g. "Shop"). */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Optional inline link on the right (desktop) / below (mobile). */
  cta?: {
    label: string;
    href: string;
  };
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  cta,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        isCenter && "md:flex-col md:items-center md:text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", isCenter && "mx-auto text-center")}>
        {eyebrow ? (
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-terracotta-600">
            {eyebrow}
          </p>
        ) : null}
        <Tag className="font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
          {title}
        </Tag>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        ) : null}
      </div>

      {cta ? (
        <Link
          href={cta.href}
          className="group inline-flex items-center gap-1.5 self-start text-sm font-medium text-terracotta-700 transition-colors hover:text-terracotta-600 md:self-end"
        >
          {cta.label}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      ) : null}
    </div>
  );
}
