import Link from "next/link";
import Image from "next/image";
import { Instagram } from "lucide-react";

const categoryPlaceholders = [
  "Grinders",
  "Espresso Machines",
  "Drippers & Brewers",
  "Coffee Beans",
  "Scales",
  "Accessories",
];

const policyPlaceholders = [
  { label: "Shipping", href: "#" },
  { label: "Returns", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-espresso text-cream-50">
      <div className="container py-14">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" aria-label="Rituals" className="inline-flex">
              <Image
                src="/brand/rituals-logo.png"
                alt="Rituals"
                width={140}
                height={48}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-100/70">
              Curated coffee equipment and specialty beans — for the daily
              ritual.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-[0.18em] text-cream-100/85">
              Shop
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream-100/70">
              {categoryPlaceholders.map((c) => (
                <li key={c}>
                  <Link
                    href="/products"
                    className="transition-colors hover:text-terracotta-400"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-[0.18em] text-cream-100/85">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream-100/70">
              <li>WhatsApp — coming soon</li>
              <li>hello@rituals.id</li>
              <li>Jakarta, Indonesia</li>
              <li className="pt-1">
                <Link
                  href="#"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 transition-colors hover:text-terracotta-400"
                >
                  <Instagram className="h-4 w-4" aria-hidden /> Instagram
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-[0.18em] text-cream-100/85">
              Information
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream-100/70">
              {policyPlaceholders.map((p) => (
                <li key={p.label}>
                  <Link
                    href={p.href}
                    className="transition-colors hover:text-terracotta-400"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream-100/10 pt-6 text-xs text-cream-100/55 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Rituals. All rights reserved.</p>
          <p>Brewed with intention in Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
