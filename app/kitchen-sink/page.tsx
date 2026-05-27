/**
 * Temporary kitchen-sink — Slice 2 visual verification.
 * DELETE this route after Aryo signs off the components.
 *
 * Renders every shared component in the states they'll appear in across the
 * real catalogue / detail / homepage, plus a live preview of the WhatsApp
 * message builder.
 */

import Link from "next/link";

import { getBrands, getProducts } from "@/lib/data";
import {
  Badge,
  CTAButton,
  PriceDisplay,
  ProductCard,
  SectionHeading,
  StockPill,
} from "@/components/shared";
import {
  WHATSAPP_NUMBER,
  buildWhatsAppMessage,
  waCheckoutUrl,
} from "@/lib/whatsapp";

export const metadata = {
  title: "Kitchen sink (dev only)",
  robots: { index: false, follow: false },
};

export default async function KitchenSinkPage() {
  const [products, brands] = await Promise.all([getProducts(), getBrands()]);
  const brandNameById = new Map(brands.map((b) => [b.id, b.name]));

  // Pick a representative spread for cards
  const cardSet = [
    products.find((p) => p.badge === "best_seller" && p.stockStatus === "low_stock"),
    products.find((p) => p.compareAtPrice !== null),
    products.find((p) => p.stockStatus === "out_of_stock"),
    products.find((p) => p.badge === "new_arrival"),
    products.find((p) => p.badge === "recommended"),
    products.find((p) => p.slug === "terraform-la-esmeralda-pink-bourbon"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  // WhatsApp preview — 2-line cart, multi-quantity
  const waLines = [
    {
      name: "DF54 Single Dose Grinder (2025 Red Titanium Burr)",
      quantity: 1,
      lineTotal: 4_500_000,
    },
    {
      name: "IKAPE Retractable WDT Tool",
      quantity: 2,
      lineTotal: 998_000,
    },
  ];
  const waSubtotal = waLines.reduce((s, l) => s + l.lineTotal, 0);
  const waMessage = buildWhatsAppMessage(waLines, waSubtotal);
  const waUrl = waCheckoutUrl(waLines, waSubtotal);

  return (
    <div className="container space-y-20 py-16">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.22em] text-terracotta-600">
          Dev only — delete before ship
        </p>
        <h1 className="font-serif text-4xl">Kitchen sink</h1>
        <p className="max-w-2xl text-muted-foreground">
          Visual verification for Slice 2 shared UI + format/whatsapp utilities.
          Every component in the states it ships in.
        </p>
      </header>

      {/* ── PriceDisplay ──────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="01"
          title="PriceDisplay"
          description="Strikes through compareAt ONLY when it's present AND strictly > price. Discount derived at render time."
        />
        <div className="grid gap-6 rounded-lg border bg-card p-6 md:grid-cols-2">
          <Field label="Plain price">
            <PriceDisplay price={1_200_000} />
          </Field>
          <Field label="With real discount + badge (sm)">
            <PriceDisplay
              price={6_749_000}
              compareAtPrice={7_500_000}
              showDiscountBadge
              size="sm"
            />
          </Field>
          <Field label="With real discount + badge (md)">
            <PriceDisplay
              price={6_749_000}
              compareAtPrice={7_500_000}
              showDiscountBadge
            />
          </Field>
          <Field label="Hero-sized (lg, with discount)">
            <PriceDisplay
              price={4_500_000}
              compareAtPrice={5_200_000}
              showDiscountBadge
              size="lg"
            />
          </Field>
          <Field label="compareAt equals price → NO strike">
            <PriceDisplay price={1_000_000} compareAtPrice={1_000_000} />
          </Field>
          <Field label="compareAt LESS than price → NO strike">
            <PriceDisplay price={2_000_000} compareAtPrice={1_500_000} />
          </Field>
          <Field label="compareAt is null → NO strike">
            <PriceDisplay price={170_000} compareAtPrice={null} />
          </Field>
          <Field label="Small scale (Rp170.000)">
            <PriceDisplay price={170_000} size="sm" />
          </Field>
          <Field label="Large scale (Rp8.750.000)">
            <PriceDisplay price={8_750_000} size="lg" />
          </Field>
        </div>
      </section>

      {/* ── Badge ─────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="02"
          title="Badge"
          description="Four ProductBadge values. Terracotta-led palette so they read as one system."
        />
        <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-card p-6">
          <Badge badge="best_seller" />
          <Badge badge="new_arrival" />
          <Badge badge="recommended" />
          <Badge badge="bundle" />
        </div>
      </section>

      {/* ── StockPill ─────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="03"
          title="StockPill"
          description="low_stock is label-only; CTA logic lives on the page."
        />
        <div className="space-y-4 rounded-lg border bg-card p-6">
          <div className="flex flex-wrap gap-3">
            <StockPill status="in_stock" />
            <StockPill status="low_stock" />
            <StockPill status="out_of_stock" />
          </div>
          <div className="flex flex-wrap gap-3 border-t pt-4">
            <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground self-center">
              Size sm:
            </span>
            <StockPill status="in_stock" size="sm" />
            <StockPill status="low_stock" size="sm" />
            <StockPill status="out_of_stock" size="sm" />
          </div>
        </div>
      </section>

      {/* ── SectionHeading ────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="04"
          title="SectionHeading"
          description="Variants below."
        />
        <div className="space-y-8 rounded-lg border bg-card p-6">
          <SectionHeading title="Title only" />
          <SectionHeading
            eyebrow="Shop"
            title="With eyebrow and description"
            description="A one-line description, mid-length, ends here."
          />
          <SectionHeading
            eyebrow="Shop"
            title="With CTA link on the right (desktop)"
            description="On mobile the CTA wraps below the title."
            cta={{ label: "See all", href: "#" }}
          />
          <SectionHeading
            eyebrow="About"
            title="Center-aligned"
            description="For hero sections and pull-quote moments."
            align="center"
          />
        </div>
      </section>

      {/* ── CTAButton ─────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="05"
          title="CTAButton"
          description="Primary (terracotta solid) and secondary (espresso outline)."
        />
        <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-card p-6">
          <CTAButton>Shop the catalog</CTAButton>
          <CTAButton tone="secondary">Our story</CTAButton>
          <CTAButton size="default">Default size</CTAButton>
          <CTAButton size="sm" tone="secondary">
            Small secondary
          </CTAButton>
          <CTAButton disabled>Disabled</CTAButton>
        </div>
      </section>

      {/* ── ProductCard ───────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="06"
          title="ProductCard"
          description="Catalogue card on real seed data. Long Tokopedia-style names clamp to 2 lines. Hover for the lift."
        />
        <p className="rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-inset ring-amber-600/20">
          Images 404 until JPGs land in <code>/public/products/</code>. The
          cream gradient fallback is the empty slot — see{" "}
          <code>public/products/README.md</code>.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cardSet.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              brandName={p.brandId ? brandNameById.get(p.brandId) ?? null : null}
            />
          ))}
        </div>
      </section>

      {/* ── WhatsApp builder ─────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="07"
          title="WhatsApp message builder"
          description="Live preview of buildWhatsAppMessage + waCheckoutUrl. Number is the placeholder constant — swap once Aryo confirms."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border bg-card p-6">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Number constant
            </p>
            <p className="font-mono text-sm">{WHATSAPP_NUMBER}</p>
            <p className="mt-6 mb-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Rendered message
            </p>
            <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 text-xs leading-relaxed text-foreground">
              {waMessage}
            </pre>
            <Link
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-terracotta-700 hover:underline"
            >
              Open generated wa.me URL →
            </Link>
          </div>
          <div className="rounded-lg border bg-card p-6">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Encoded URL
            </p>
            <pre className="whitespace-pre-wrap break-all rounded-md bg-muted p-4 font-mono text-[11px] leading-relaxed text-foreground">
              {waUrl}
            </pre>
            <p className="mt-4 text-xs text-muted-foreground">
              Verify: newlines become <code>%0A</code>, <code>×</code> becomes{" "}
              <code>%C3%97</code>, <code>Rp</code> survives intact.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-border/60 pb-4 last:border-0 md:border-b-0 md:pb-0">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
      <div>{children}</div>
    </div>
  );
}
