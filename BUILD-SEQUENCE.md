# BUILD-SEQUENCE — Rituals

> The runway. Manual setup, then phase/slice prompts you paste into Claude Code **one at a time**.
> Each slice is dependency-ordered, independently shippable, and ends with a test checklist +
> `PROGRESS.md` update + STOP. **Frontend-first:** Phases 0→13 use mock data only. The backend
> phase (B0+) comes after the front-end is approved.
>
> Every slice prompt already restates the relevant gotchas inline so you don't have to.

---

## Manual Setup (do once, by hand)

1. Create a new GitHub repo `rituals`.
2. Drop `PRD.md`, `SCHEMA.md`, `CLAUDE.md`, `BUILD-SEQUENCE.md`, `PROGRESS.md` into the repo root. (Claude Code reads `CLAUDE.md` automatically.)
3. Save the Rituals logo to `/public/brand/rituals-logo.png` and the brand reference screenshots somewhere handy (not committed to public).
4. Install Node 18+ and the Claude Code CLI; run it from the repo root.
5. Connect the repo to **Vercel** (you'll deploy at the end of Phase 0).
6. Paste **Phase 0** below. Then proceed in order.

---

## Phase 0 — Foundation skeleton (NO features, NO backend)

```
Read CLAUDE.md, PRD.md, and SCHEMA.md first.

Goal: a deployed skeleton for Rituals. NO product features yet, NO Supabase/auth/DB.

Do exactly this:
1. Scaffold Next.js 14 (App Router) + TypeScript (strict) + Tailwind CSS. npm.
2. Install and init Shadcn UI, Framer Motion, lucide-react. Ask me before adding anything else.
3. Set up the design tokens for the warm-dark editorial direction (PRD §4):
   - Background cream/off-white (light surfaces) + warm-dark charcoal/espresso (dark surfaces)
   - Primary accent = terracotta / burnt-orange (from the Rituals logo)
   - Soft black text, generous whitespace, soft borders, elegant serif display + clean sans body
   - Expose as CSS variables + Tailwind theme extension.
4. Build the layout shell only:
   - Header/nav (logo at /public/brand/rituals-logo.png, links: Home, Shop/Catalog, About; a cart icon placeholder with count 0)
   - Footer (brand info, category links placeholder, contact, socials placeholder, location placeholder, policy links placeholder)
   - Mobile-first; nav collapses to a drawer on mobile.
5. One placeholder landing page at "/" that just renders a hero headline + subhead + a CTA button (no product data).
6. Add a /lib/format/idr.ts helper now: idr(1200000) => "Rp1.200.000" (no decimals, dot separator). Add a quick unit check in a comment.
7. Ensure `next build` passes. 

Do NOT: add Supabase/auth/DB, add any product/catalog logic, or build any feature page.

When done: give me the manual test checklist, update PROGRESS.md (Phase 0 → done), commit, and STOP.
Then I will deploy to Vercel before we continue.

Manual test checklist to include:
- Site builds and runs locally; deploys to Vercel.
- Header + footer render on mobile and desktop; mobile nav drawer works.
- Logo shows; cart icon shows count 0.
- idr(1200000) returns "Rp1.200.000".
```

---

## Phase 1 — Mock data layer (the contract; NO UI)

> Frontend-first equivalent of "schema migration": establish the data contract first, so every later slice builds against the real shape.

```
Read CLAUDE.md and SCHEMA.md (especially §2, §3, §6, §9).

Goal: build the /lib/data layer with types + mock seed data + async getters. NO UI, NO components.

Do exactly this:
1. /lib/data/types.ts — TS interfaces (camelCase) mirroring SCHEMA §2: Category, Brand, Product, Order, Promotion, SiteContent. Plus CartLine, and string-literal unions ProductBadge ('best_seller'|'new_arrival'|'recommended'|'bundle'), StockStatus ('in_stock'|'low_stock'|'out_of_stock'), OrderStatus, PaymentStatus, DeliveryStatus.
2. /lib/data/mock/*.ts — seed arrays from SCHEMA §6: categories.ts (11), brands.ts (11), products.ts (~14 from §6, with realistic specifications incl. a "Fits" row where relevant, and attributes for the 2 bean products), orders.ts (a few mock orders for the admin screen), promotions.ts, siteContent.ts (hero, brand_story, featured config).
   - Product images: reference /products/<slug>.jpg local paths. Create lightweight placeholder image files OR document which Unsplash shots to drop in (do not hotlink fragile CDN URLs). Use SCHEMA §6 image strategy.
3. /lib/data/index.ts — the ONLY module components import. Async getters (return mock now, signature matches future Supabase):
   getCategories, getCategoryBySlug, getBrands, getProducts(filters?), getProductBySlug, getFeaturedProducts, getBestSellers, getRelatedProducts(productId), getPromotions, getSiteContent(key), getOrders.
   - getProducts must support filters { category?, brand?, search?, sort? } and ALWAYS exclude is_active=false. sort options: price_asc, price_desc, newest, best_seller.
   - getRelatedProducts: same category or brand, exclude self, active only, limit 4.

GOTCHAS (get these right):
- Data-layer isolation: getters are async; components will NEVER import /lib/data/mock/* directly.
- Active filtering belongs in the getters so every consumer inherits it.
- Money is integer rupiah (bigint-equivalent number), no decimals.

Do NOT: build any page or component, add Supabase, or render anything.

When done: provide a tiny temporary test (a script or a throwaway route) proving getProducts filters/sorts correctly and excludes inactive, then remove it. Give the manual test checklist, update PROGRESS.md (Phase 1 → done), commit, STOP.
```

---

## Slice Roadmap (dependency-ordered)

| # | Slice | Depends on | Ships |
|---|---|---|---|
| 2 | Shared UI kit + format/whatsapp utils | 0,1 | ProductCard, Badge, PriceDisplay, SectionHeading, CTA buttons; idr/stockLabel/badgeLabel; WhatsApp builder |
| 3 | Homepage | 2 | Full homepage on mock data |
| 4 | Catalog / product listing | 2 | Grid + category & brand filters + search + sort + mobile drawer |
| 5 | Product detail | 2 | Gallery, specs/fitment, beans-or-gear, CTAs, related |
| 6 | Cart | 2 | Cart context, add/update/remove, summary |
| 7 | WhatsApp checkout | 6 | Message build + wa.me from cart and from product |
| 8 | About / brand story | 2 | About page |
| 9 | SEO + footer polish pass | 3–8 | Metadata, slugs, alt text, sitemap/robots, internal links |
| 10 | Admin shell + dashboard | 2 | Admin layout/sidebar + dashboard cards (mock) |
| 11 | Admin product management | 10 | List + add/edit/delete forms (non-persistent) |
| 12 | Admin category management | 10 | List + create/edit/reorder/hide (non-persistent) |
| 13 | Admin orders + promotions + content | 10 | Orders table + status UI; promo + content screens (non-persistent) |

After Slice 13 and your approval → **Backend phase (B0+)** at the bottom.

---

## Slice 2 — Shared UI kit + utils

```
Read CLAUDE.md, PRD.md (§4, §10, §11), SCHEMA.md (§3, §5, §9).

Goal: reusable presentation components + the format/whatsapp utilities everything else depends on. Build against /lib/data types; do not build pages.

Build:
- /lib/format: idr() (reuse Phase 0), stockLabel(status) -> "In stock"/"Low stock"/"Out of stock", badgeLabel(badge) -> "Best Seller" etc., discountPercent(price, compareAt) -> number|null.
- /lib/whatsapp: WHATSAPP_NUMBER config constant + buildWhatsAppMessage(lines, subtotal) and waCheckoutUrl(...) returning https://wa.me/<number>?text=<encoded>.
- /components/shared:
  - PriceDisplay (price + optional struck-through compareAt + optional discount badge) — only show compareAt when present AND > price.
  - Badge (maps ProductBadge to styled pill; terracotta accent).
  - StockPill (status -> label/color).
  - ProductCard (image, name, brand, PriceDisplay, badge, stock; links to /products/[slug]; truncates long names).
  - SectionHeading, CTAButton (primary terracotta + secondary outline).
- Subtle Framer Motion on card hover only.

GOTCHAS:
- IDR: Rp + dot thousands + no decimals. One helper. (e.g. 1200000 -> "Rp1.200.000")
- compareAt struck-through ONLY when present AND > price; discount derived, never stored.
- WhatsApp text MUST be URL-encoded; number from config constant, never inline.
- Long Tokopedia-style names must truncate on cards.

Do NOT: build Home/Catalog/Detail pages, add deps without asking.

When done: render the components in a temporary /kitchen-sink route for visual check, then remove it. Manual test checklist, update PROGRESS.md, commit, STOP.

Checklist: PriceDisplay shows Rp1.200.000; compareAt strikes only when higher; ProductCard responsive; buildWhatsAppMessage output is correctly encoded.
```

---

## Slice 3 — Homepage

```
Read CLAUDE.md, PRD.md (§9 spine, §11 Homepage), SCHEMA.md (§9 getters, siteContent).

Goal: the full homepage on mock data, following the nircoffee.id structural rhythm adapted to Rituals (warm-dark editorial).

Sections in order (PRD §11):
1. Hero (from getSiteContent('hero')) — headline, subhead, CTA to /products, editorial image.
2. Brand statement strip ("Tools for better coffee rituals." vibe).
3. Featured categories (getCategories, the curated set) — cards linking to /products?category=slug.
4. Editorial product showcase (large imagery).
5. Best sellers row (getBestSellers) — ProductCard.
6. Brand-story / education section (getSiteContent('brand_story')).
7. Product highlight (getFeaturedProducts).
8. Closing CTA.
(Footer already global.)

GOTCHAS:
- All product reads via /lib/data; active filtering inherited.
- Prices via PriceDisplay/idr only.
- Subtle motion only; high whitespace; mobile-first.
- Category/best-seller cards must reuse Slice 2 components — no bespoke cards.

Do NOT: build catalog/detail logic here; just link to them.

When done: manual test checklist, update PROGRESS.md, commit, STOP.

Checklist: all 8 sections render mobile + desktop; featured category links carry ?category=; best sellers show correct IDR; no inactive products appear.
```

---

## Slice 4 — Catalog / product listing

```
Read CLAUDE.md, PRD.md (§10, §11 Catalog, §13 edge cases), SCHEMA.md (§9 getProducts filters/sort).

Goal: /products listing with filter + search + sort on mock data.

Build:
- Product grid (responsive columns) of ProductCard.
- Filters: category (from getCategories) and brand (from getBrands). Reflect in URL query (?category=&brand=&q=&sort=).
- Search input (name/brand contains).
- Sort dropdown: Price low→high, Price high→low, Newest, Best Seller.
- Mobile: filters in a Shadcn drawer/sheet; desktop: sidebar.
- Empty state when zero results, with a reset action.
- Read via getProducts({category,brand,search,sort}).

GOTCHAS:
- getProducts already excludes inactive — don't re-add a parallel data path.
- Wide price range (Rp170.000–Rp8.750.000): IDR formatting consistent at all scales.
- Long names truncate on cards.
- Pre-filter from homepage links (?category=) must hydrate the filter UI state.

Do NOT: paginate (not needed at MVP volume) or add infinite scroll deps.

When done: manual test checklist, update PROGRESS.md, commit, STOP.

Checklist: category+brand filters combine; search works; all 4 sorts correct; mobile drawer works; empty state + reset works; deep link /products?category=grinders pre-filters.
```

---

## Slice 5 — Product detail

```
Read CLAUDE.md, PRD.md (§11 Product detail, §13), SCHEMA.md (§2 products, §4 stock→CTA, §5 related).

Goal: /products/[slug] detail page on mock data, handling BOTH gear and beans.

Build:
- generateStaticParams / dynamic route by slug via getProductBySlug; 404 if not found or inactive.
- Image gallery (images[] with primary first; graceful with a single image).
- Title block: name, brand, category, PriceDisplay (with compareAt rules).
- StockPill.
- Specifications list (for gear; includes the "Fits"/fitment row). For beans: render attributes (origin/process/roast/tastingNotes/weight) instead; no empty "Specifications" header.
- CTAs: Add to Cart (primary; DISABLED when out_of_stock) + Request via WhatsApp (secondary; always enabled; single-item message via /lib/whatsapp).
- Long description / usage note.
- Related products (getRelatedProducts) — ProductCard row.
- Per-page metadata (title/description from product), descriptive alt text on gallery images.

GOTCHAS:
- Beans vs gear: guard every optional field; never crash on empty attributes/specs; show the right section for the right type.
- out_of_stock disables Add to Cart but NOT WhatsApp.
- compareAt struck-through only when > price.
- Related products must also exclude inactive (inherited from getter) — verify.

Do NOT: implement cart logic here beyond calling the cart action from Slice 6 (if Slice 6 not done yet, stub addToCart and note it).

When done: manual test checklist, update PROGRESS.md, commit, STOP.

Checklist: gear product shows specs+Fits; bean product shows attributes, no empty specs header; out_of_stock disables Add to Cart only; gallery works with 1 and many images; related row excludes self+inactive; metadata present.
```

---

## Slice 6 — Cart

```
Read CLAUDE.md, PRD.md (§10 cart, §13), SCHEMA.md (§4 cart rule, §9).

Goal: client-side cart (no DB) + /cart page.

Build:
- /lib/cart: React context provider + hooks (useCart): addItem(productId, qty), updateQty, removeItem, clear, lines, count, subtotal. Persist to localStorage (real Next app — allowed). A cart line stores { productId, quantity }; display data (name/price/image) is looked up from /lib/data at render so it never goes stale.
- Wire the header cart icon to live count.
- /cart page: line items (thumbnail, name, qty stepper, line total, remove), order summary (subtotal via idr), "Checkout via WhatsApp" CTA (disabled when empty), empty state.
- Add-to-cart on ProductCard and product detail calls addItem.

GOTCHAS:
- Subtotal derived at read time: Σ price×qty via /lib/data lookups; never stored.
- out_of_stock items can't be added.
- Cart count in header stays in sync.
- localStorage only in the real repo (fine); never inside a Claude.ai artifact preview.

Do NOT: build the WhatsApp message here (that's Slice 7) beyond leaving the CTA ready.

When done: manual test checklist, update PROGRESS.md, commit, STOP.

Checklist: add/update/remove work; subtotal correct in IDR; header count syncs; refresh persists cart; empty state + disabled checkout; can't add out_of_stock.
```

---

## Slice 7 — WhatsApp checkout

```
Read CLAUDE.md, PRD.md (§9 spine end, §10 checkout), SCHEMA.md (§4 checkout rule), /lib/whatsapp from Slice 2.

Goal: turn the cart into a correct WhatsApp order message and open wa.me. No order is persisted (MVP).

Build:
- Finalize buildWhatsAppMessage: greeting line; one line per item "{name} × {qty} — {idr(lineTotal)}"; blank line; "Subtotal: {idr(subtotal)}"; closing line (e.g. ask for stock/shipping confirmation). Indonesian-English mix per brand voice.
- waCheckoutUrl(cartLines) -> https://wa.me/<WHATSAPP_NUMBER>?text=<encodeURIComponent(message)>.
- Cart "Checkout via WhatsApp" opens it (new tab). Product detail "Request via WhatsApp" builds a single-item version.
- WHATSAPP_NUMBER stays a config constant.

GOTCHAS:
- URL-encode the FULL text; verify newlines, "×", and "Rp" survive.
- Line math and subtotal must match the cart exactly.
- Number from config constant only.

Do NOT: add any analytics/tracking deps, or persist an order.

When done: manual test checklist, update PROGRESS.md, commit, STOP.

Checklist: cart checkout opens wa.me with correct encoded items+subtotal; single-item request from detail works; totals match cart; number swappable via config.
```

---

## Slice 8 — About / brand story

```
Read CLAUDE.md, PRD.md (§5 value prop, §11 About).

Goal: /about page — premium, concise brand story (precision, routine, quality, taste). Elegant, not long. CTA back to /products. Per-page metadata. Reuse SectionHeading/CTAButton. Mobile-first.

Do NOT: add a CMS or pull from siteContent unless trivial (static copy is fine for MVP).

When done: checklist (renders responsive, copy on-brand, CTA links to catalog, metadata present), update PROGRESS.md, commit, STOP.
```

---

## Slice 9 — SEO + footer polish pass

```
Read CLAUDE.md, PRD.md (§12), and the SEO requirements.

Goal: a focused SEO/quality pass across the public site (no new features).

Do:
- Per-page metadata (title/description) for home, catalog, each product, about; Open Graph basics.
- Confirm slug-based URLs (/products/[slug], ?category=slug).
- Descriptive alt text on all images.
- Semantic HTML + single H1 per page + correct heading order.
- app/sitemap.ts (products + categories + static pages) and robots.ts.
- Internal linking: homepage→categories→products→related; breadcrumbs on detail.
- Quick Lighthouse pass; fix obvious perf (next/image sizes, no layout shift).

Do NOT: add an SEO library/dep without asking; keep it native Next metadata API.

When done: checklist (sitemap renders, every product reachable via slug, alt text present, one H1/page, Lighthouse SEO ≥ 90), update PROGRESS.md, commit, STOP.
```

---

## Slice 10 — Admin shell + dashboard

```
Read CLAUDE.md, PRD.md (§6 admin shell, §11 Admin), SCHEMA.md (§5 dashboard metrics).

Goal: /admin layout + dashboard on MOCK data. UI-only, NON-persistent. NO auth, NO DB.

Build:
- /admin layout: sidebar (Dashboard, Products, Categories, Orders, Promotions, Content), topbar. Distinct from public chrome. Shadcn components.
- Dashboard cards (mock figures, computed from /lib/data where possible): total products, low/out-of-stock count, total orders/inquiries, monthly revenue (placeholder), best-selling categories (mock).
- Make clear in UI copy that this is a management preview (non-persistent in MVP).

GOTCHAS:
- Reuse /lib/data getters (getProducts, getOrders) for real-ish counts; don't fabricate parallel data.
- No auth gate yet (backend phase). Note it with a TODO.

Do NOT: wire any create/update/delete persistence; that's intentionally deferred.

When done: checklist (admin layout responsive, all nav routes exist as stubs, dashboard cards show mock/derived numbers), update PROGRESS.md, commit, STOP.
```

---

## Slice 11 — Admin product management (UI-only)

```
Read CLAUDE.md, PRD.md (§6 Product Management), SCHEMA.md (§2 products, §3 vocab).

Goal: admin product screens on mock data, NON-persistent.

Build:
- Product list: Shadcn table (image, name, brand, category, price idr, stock_status, badge, is_active toggle, actions).
- Add/Edit form (Shadcn): name, slug, short/long desc, price, compareAt, category select, brand select, images (URL list placeholder + upload placeholder), stock_status select, sku, specifications editor (label/value rows), attributes (bean fields, shown when category = Coffee Beans), badge select, is_featured, is_active.
- Delete = confirm dialog (no real deletion).
- All actions show optimistic UI / toast but DO NOT persist (note clearly).

GOTCHAS:
- Field names/types/statuses must match SCHEMA exactly (the form is the future write contract).
- Beans: show attributes fields only for the Coffee Beans category.
- Price input stores integer rupiah; preview with idr().

Do NOT: persist, add a form library without asking (prefer react-hook-form only if you ask first), or add real upload.

When done: checklist (list renders from mock; form has all SCHEMA fields with correct types; bean fields conditional; delete confirm works; nothing persists), update PROGRESS.md, commit, STOP.
```

---

## Slice 12 — Admin category management (UI-only)

```
Read CLAUDE.md, PRD.md (§6 Category Management), SCHEMA.md (§2 categories).

Goal: admin category screens on mock data, NON-persistent.
Build: category list (name, slug, sort_order, is_active), create/edit form, reorder (drag or up/down on sort_order), hide/show toggle. Confirm-on-delete. Field names match SCHEMA.
GOTCHAS: sort_order drives public display order; is_active hides publicly. Non-persistent; note it.
Do NOT persist or add a DnD dep without asking (up/down buttons are fine).
When done: checklist (CRUD UI present, reorder updates local order, toggle works, nothing persists), update PROGRESS.md, commit, STOP.
```

---

## Slice 13 — Admin orders + promotions + content (UI-only)

```
Read CLAUDE.md, PRD.md (§6 Order/Promotion/Content Management), SCHEMA.md (§2 orders/promotions/site_content, §3 statuses).

Goal: remaining admin screens on mock data, NON-persistent.
Build:
- Orders/Inquiries: table (customer_name, phone, items summary, subtotal/total idr, status, payment_status, delivery_status, created_at) + status update controls (selects using SCHEMA vocab) + order detail drawer.
- Promotions: list + create/edit promo (title, label, banner image placeholder, linked product select, is_active, sort_order).
- Content: edit hero (title/subtitle/image/CTA), brand story, featured categories/products selection — editing site_content keys.
All NON-persistent; clearly noted.
GOTCHAS: status selects must use exact SCHEMA enums; linked product uses getProducts; content keys match SCHEMA §2 site_content examples.
Do NOT persist or add deps without asking.
When done: checklist (orders table + status selects render; promo form complete; content editors map to siteContent keys; nothing persists), update PROGRESS.md, commit, STOP.

>>> After this slice: the front-end MVP is feature-complete. STOP and get Aryo's approval before the backend phase.
```

---

## Backend Phase (B0+) — outline only; detailed prompts AFTER front-end approval

> Per Aryo's decision, the backend starts only once the whole front-end is built and approved.
> When that happens, come back here and we'll expand these into full Pattern-B prompts.

- **B0 — Supabase setup + auth + foundation:** create Supabase project; install clients; email/password auth for admin; `profiles` table + `is_admin()` helper; protect `/admin`; one protected read. (This is where the per-tenant-style foundation finally lands — but with the **storefront RLS model** from SCHEMA §0.)
- **B1 — Full schema migration:** migrate ALL tables from SCHEMA §2 in one ordered migration; apply CHECK constraints, indexes, ON DELETE rules, and RLS policies (public read of active catalog, admin-only writes, orders insert/admin-read). Seed from SCHEMA §6. Regenerate `database.types.ts`. NO UI changes.
- **B2…Bn — Data-layer swap, one domain at a time:** rewrite `/lib/data/index.ts` getters from mock → Supabase queries, domain by domain (catalog reads → product detail → cart lookups → admin reads → admin writes → real order insert on checkout). Components do not change. Each swap is its own shippable slice with a checklist.
- **Later:** online payment (Midtrans/Xendit), image upload to Supabase Storage, then Future-Scope items (variants, real bundles, accounts, reviews, blog).

---

## Golden Rules

1. One slice = one session = one commit. Don't batch slices.
2. Always start by reading `CLAUDE.md` + `PRD.md` + `SCHEMA.md`.
3. Mock data only until the front-end is approved. No Supabase/auth/DB before the backend phase.
4. All data via `/lib/data`; all prices via `idr()`; active+stock rules everywhere.
5. Ask before adding any dependency.
6. Only-touch-the-files the slice names; don't refactor unrelated code.
7. End every slice: manual test checklist passes → update `PROGRESS.md` → commit → STOP.
8. Bugs mid-build are normal — isolate, propose the smallest fix, confirm before sweeping changes.
9. Never promise a flawless one-shot; verify with the checklist.
