# PRD — Rituals

> Product Requirements Document. Product-level only: no schema, no tech, no code.
> This is the source of truth for *what* Rituals is and *what* the MVP must do.
> The spine flow runs through this entire document.

---

## Defined Terms

These have a precise, in-product meaning. Use them exactly.

- **Rituals** — A premium, brand-led online store for curated coffee equipment and beans, serving the Indonesian market. Not a marketplace; a brand.
- **Curated range** — A tight, opinionated selection of products. Rituals does not list everything; it stocks gear it stands behind. This is the core differentiator.
- **Guided buying** — Helping a buyer assemble a coherent *setup* (grinder + dripper + scale, etc.) and answering the niche's #1 question — *"does this part fit my machine?"* — through clear specs and fitment info, instead of leaving them to guess on a marketplace listing.
- **WhatsApp checkout** — The MVP checkout method. The cart is converted into a pre-filled WhatsApp message (correct items, quantities, total) that opens a chat with the seller. No online payment in MVP. The seller confirms and arranges payment/shipping manually.
- **Fitment** — Product information stating what a part/accessory is compatible with (e.g. "fits 58mm portafilters", "for Comandante C40 MK4"). The single most decision-critical spec for this audience.
- **Bundle (MVP)** — A product flagged with the `Bundle` badge. In MVP a bundle is a single purchasable product, not a dynamically-priced set of linked SKUs. (Real bundle modeling is Future Scope.)
- **Badge** — A short marketing label on a product: `Best Seller`, `New Arrival`, `Recommended`, `Bundle`. One badge per product.
- **Admin shell** — The MVP admin panel: a complete UI (dashboard, product/category/order/promo/content screens) running on **mock data**, demonstrating structure and flows. It does not persist changes in MVP. Real admin functionality arrives in the backend phase.
- **Data layer** — The single module (`/lib/data/*`) every component calls to read data. In MVP it returns mock data; in the backend phase the same functions query the database. Components never change.

---

## 1. Product Overview

Rituals is a premium e-commerce website for curated coffee equipment and specialty beans, aimed at Indonesian home brewers, baristas, and café owners. It reinterprets a brand that currently sells through Tokopedia into a polished, trustworthy, conversion-focused brand site.

The product is intentionally built in two stages. **Stage one (this MVP) is the complete front-end experience running on mock data** — every public page, the cart, WhatsApp checkout, and the full admin shell — deployable with zero integrations. **Stage two (the backend phase, later) wires up the database, authentication, real order capture, and eventually online payment**, by swapping the data layer with no change to components.

The bet: buyers in Indonesia's coffee-gear niche are underserved by marketplaces that offer no curation, no fitment guidance, and no brand trust. A focused brand site that presents gear beautifully and answers "will this work for me?" converts better than competing on price in a crowded marketplace.

## 2. Problem Statement

Buying serious coffee equipment in Indonesia today means navigating Tokopedia and Shopee: thousands of near-identical listings, inconsistent product information, no guidance on what works together, and no way to tell a quality tool or genuine part from a knockoff. The buyer carries all the risk and all the research.

Specific pains:
- **No curation.** The buyer must filter signal from noise across hundreds of sellers.
- **No fitment clarity.** "Will this burr/filter/part fit my grinder/machine?" is rarely answerable from a marketplace listing — yet it's the most important question for this audience.
- **No trust.** Faceless stalls, copied photos, uncertain after-sale support. High-ticket purchases (machines, burrs up to Rp8.75M) demand confidence the marketplace can't provide.
- **No guidance for setups.** Newcomers and gifters don't know what goes together and get overwhelmed.

## 3. Target Users & Personas

**Persona 1 — The Home Enthusiast (PRIMARY)**
Owns a grinder and a dripper, upgrading toward espresso or better extraction. Buys WDT tools, dosing cups, upgraded burrs, scales, premium drippers. Core frustration: can't tell from a listing whether a part fits their setup, and marketplaces give no upgrade guidance. Uses Tokopedia/Shopee today; it works for price but fails on trust and fitment. Mostly shops on mobile.

**Persona 2 — The Café / Coffee Business Owner (SECONDARY)**
Buys espresso machines, bulk filters, spare parts, and needs reliable resupply. Core frustration: needs trust and after-sale support for business-critical gear, which a faceless stall can't give. Values a real brand they can contact (WhatsApp) and rely on.

**Persona 3 — The Gifter / Newcomer (SERVED, not a primary design target)**
Wants a clean starter setup but doesn't know what goes together. Frustration: overwhelmed by SKUs and jargon. Served in MVP by curated products and the `Bundle` badge; not a primary design driver.

## 4. Product Positioning

Rituals sits between the faceless marketplace stall and an inaccessible luxury boutique. It is **the trusted, curated coffee-equipment brand for Indonesia** — premium and editorial in feel, but accessible in price range (Rp170k accessories through Rp8.75M serious gear) and approachable in checkout (a real human on WhatsApp).

Against incumbents:
- **vs Tokopedia/Shopee (including Rituals' own current channel):** curation, fitment clarity, brand trust, premium presentation — not a price war.
- **vs generic Shopify templates:** a distinctive warm-dark editorial identity built around the Rituals sunrise mark, not a stock theme.

## 5. Core Value Proposition

> **Curated coffee equipment you can trust — with someone real to help you buy it.**

Three pillars:
1. **Curation** — a tight, opinionated range; everything here is worth owning.
2. **Guided buying** — clear specs and fitment so you know it'll work for *your* setup.
3. **Human checkout** — WhatsApp checkout that feels like talking to a knowledgeable shop, not a faceless cart.

## 6. MVP Scope

Front-end only, on mock data, deployable with zero integrations.

**Public site**
- Homepage (hero, brand statement, featured categories, editorial showcase, best sellers, brand-story/education, product highlight, CTA, footer).
- Catalog / product listing — grid, category filter, brand filter, search, sort, product cards with badges and IDR pricing, mobile-friendly filter UI.
- Product detail — image gallery, name, price, short + long description, specifications (incl. fitment), stock status, category, brand, primary CTA (Add to Cart) + secondary CTA (Request via WhatsApp), related products, usage/story note.
- Cart — add, view, update quantity, remove, order summary, checkout CTA.
- WhatsApp checkout — converts cart into a correct pre-filled `wa.me` message.
- About / brand story.
- Footer (brand info, categories, contact, socials placeholder, location placeholder, policy links placeholder).

**Admin shell (UI-only, mock data)**
- Dashboard (summary cards).
- Product management screens (list, add/edit/delete forms — non-persistent).
- Category management screens.
- Order/inquiry management screens.
- Promotion management screens.
- Content management screens.

## 7. Future Scope

Explicitly *after* the MVP, in or beyond the backend phase:
- Supabase database + RLS; real persistence.
- Real authentication for admin.
- Real order capture on checkout; order history.
- Online payment (Midtrans / Xendit).
- Inventory automation, low-stock alerts.
- **Real bundles** — linked component SKUs with dynamic pricing.
- **Product variants** — one product, multiple purchasable options (size/finish) each with own stock/price.
- Customer accounts, wishlists, reviews & ratings.
- Blog / articles / brewing guides.
- Brand landing pages, advanced merchandising.
- Email/transactional notifications.

## 8. Non-Goals (MVP)

The MVP will **not** include, and the build must not drift into: real payment processing, real authentication, a real database, persisted orders, inventory automation, product variants, real bundle composition, customer accounts/login, reviews/ratings, blog/articles, or email. The admin shell does **not** persist changes in MVP.

## 9. Main User Flows

**The Spine (primary flow):**
Homepage → browse catalog (filter by category/brand, search, sort) → open product detail → understand it (specs, fitment, price) → Add to Cart → review cart (adjust quantities) → Checkout via WhatsApp → land in WhatsApp with a correct pre-filled order message → (seller confirms manually, off-platform in MVP).

**Secondary flows:**
- Direct "Request via WhatsApp" from a product detail page (single-item inquiry, skips cart).
- Browse by category from homepage featured categories → catalog pre-filtered.
- Read About / brand story → return to catalog via CTA.
- **Admin (demonstrative):** Admin opens dashboard → navigates to product/category/order/promo/content screens → sees how management *will* work (mock data, non-persistent).

## 10. Feature Requirements

**Catalog & discovery**
- Product grid with responsive columns.
- Filters: category, brand. Search: by product name/brand. Sort: price (low/high), newest, best seller.
- Product cards show image, name, brand, IDR price, badge (if any), stock status.
- Active/inactive products: inactive products never appear on the public site.

**Product detail**
- Image gallery (multiple images, primary first).
- Full info: name, brand, category, price, short + long description, specifications list (including fitment where relevant), stock status.
- CTAs: Add to Cart (primary), Request via WhatsApp (secondary).
- Related products (same category or brand).

**Cart & checkout**
- Cart holds line items (product, quantity); supports quantity update and removal.
- Order summary with subtotal in IDR.
- WhatsApp checkout builds a message listing each item (name, qty, line price), the subtotal, and opens `wa.me` to the store number. No online payment in MVP.

**Pricing & formatting**
- All prices in IDR, no decimals, dot thousands separator (e.g. `Rp1.200.000`).
- `compareAtPrice` (if present and higher) shows as a struck-through original beside the price.

**Admin shell (UI-only)**
- Dashboard summary cards (totals, low-stock, revenue placeholder, top categories) on mock figures.
- Product/category/order/promo/content screens present full forms and tables; submissions are non-persistent in MVP.

## 11. Page-by-Page Requirements

**Homepage** — Header/nav; hero (headline + sub + CTA + editorial image); brand statement strip; featured categories (cards linking into filtered catalog); editorial product showcase; best-seller row; brand-story/education section; product highlight; closing CTA; footer.

**Catalog (`/products`)** — Filter sidebar/drawer (category, brand), search input, sort dropdown, product grid, badges, IDR pricing, empty state, mobile filter as a drawer.

**Product detail (`/products/[slug]`)** — Gallery, title block (name/brand/category/price), stock status, short description, specifications (with fitment), Add to Cart + Request via WhatsApp, long description / usage note, related products.

**Cart (`/cart`)** — Line items with thumbnail/name/price/qty controls/remove, order summary, Checkout via WhatsApp CTA, empty state.

**About (`/about`)** — Brand story (precision, routine, quality, taste), elegant and concise; CTA back to catalog.

**Admin (`/admin/*`)** — Dashboard, products, categories, orders, promotions, content. Shadcn tables/forms on mock data.

**Footer (global)** — Brand info, category links, contact, social placeholders, location placeholder, policy link placeholders.

## 12. Success Metrics

MVP success is behavioral, not vanity:
- A visitor can go from homepage to a correct pre-filled WhatsApp order, on mobile, in under ~2 minutes.
- A visitor can find a product **by brand or by category** and reach its detail page in ≤3 interactions.
- Product detail answers the fitment question without leaving the page (specs visible).
- The admin shell demonstrably shows how products, categories, and orders will be managed.
- The entire site deploys to Vercel with **no environment variables and no backend**.

## 13. Edge Cases

- Empty cart → checkout CTA disabled / cart shows empty state.
- Out-of-stock product → Add to Cart disabled; "Request via WhatsApp" still available.
- Product with no `compareAtPrice` → no struck-through price shown.
- Product with a single image → gallery degrades gracefully.
- Search/filter with zero results → clear empty state, easy reset.
- Very long product names (the Tokopedia titles are long) → truncate on cards, full on detail.
- Wide price range (Rp170k–Rp8.75M) → consistent IDR formatting at all scales.
- Bean products (different attributes than gear) → detail page still renders cleanly without gear-specific specs.
- WhatsApp message length with a large cart → message stays well-formed and URL-encoded.

## 14. Open Questions

> **These are the schema-blocking and config items to resolve before SCHEMA.md.**
> Defaults proposed; confirm or override. The first four are the ones that touch the data model.

1. **Bean attributes (E2 detail):** Beans live in the products table with a flexible `attributes` field. Which bean fields matter for MVP display — origin, process, roast level, tasting notes, weight? *(Default: origin, process, roast, tasting notes, weight — all optional, display-only.)*
2. **Brand list:** Which brands seed the brand table? *(Default from screenshots: Comandante, Timemore, SSP, IKAPE, OXO, Hario, April, ALMKOPI, DF (DF54/DF64), plus "Rituals" / "Other". Confirm or extend.)*
3. **Category list:** Confirm the seed categories. *(Default: Grinders, Espresso Machines, Burrs, Drippers & Brewers, Scales, Distribution & WDT Tools, Dosing Cups, Filters, Cleaning & Maintenance, Spare Parts & Upgrades, Coffee Beans, Bundles.)*
4. **Stock model (E5 confirmation):** MVP has no variant system; multi-size items (e.g. IKAPE filter 58/54/51mm, burrs) are modeled as **separate products** OR as one product with size noted in name/specs. *(Default: one product, size in name + specs; no per-size stock. Confirm — this is the expensive one.)*
5. **WhatsApp number:** What number should checkout open? *(Default: a placeholder `WHATSAPP_NUMBER` constant in config, easy to swap. Confirm you want it as a config constant vs hard-coded.)*
6. **Stock display granularity:** Show exact stock count or just In stock / Low stock / Out of stock? *(Default: status only — In stock / Low stock (≤ threshold) / Out of stock — not exact numbers, on the public site.)*
7. **Language:** Public copy in English with light Indonesian-English mix, IDR pricing throughout. *(Default: English-led, clean, per brand voice. Confirm.)*

## 15. MVP Acceptance Criteria

The MVP is done when:
- All public pages (Home, Catalog, Product detail, Cart, About) and the full admin shell are built, styled to the warm-dark editorial direction, and responsive on mobile and desktop.
- Catalog filtering (category + brand), search, and sort all work on mock data.
- Product detail shows specs/fitment and both CTAs; related products render.
- Cart supports add/update-qty/remove with a correct IDR subtotal.
- WhatsApp checkout opens `wa.me` with a correct, URL-encoded, well-formed order message.
- Inactive products never appear publicly; out-of-stock disables Add to Cart.
- All prices render as `Rp` + dot-separated, no decimals, at every price scale.
- All data reads go through the `/lib/data` layer; no component reads mock arrays directly.
- The site deploys to Vercel with no env vars and no backend.
- The admin shell renders all screens on mock data (non-persistent is acceptable in MVP).
