# SCHEMA — Rituals

> The data contract. Source of truth for the data model.
> **Frontend-first note:** In the MVP, these tables are NOT migrated to Supabase yet.
> They are mirrored as TypeScript mock data in `/lib/data` (see §6 & §9) so the whole
> front-end is built against the real shape. The Supabase migration happens in the
> **backend phase**, after the front-end is approved. The shapes here are the contract
> for both stages — the mock data and the eventual DB must match field-for-field.

---

## §0. Conventions

- **Database (backend phase):** Postgres via Supabase.
- **Primary keys:** `uuid`, default `gen_random_uuid()`.
- **Timestamps:** `created_at timestamptz default now()` and `updated_at timestamptz default now()` on every table.
- **Status / enum-like fields:** `text` + `CHECK` constraint. **Never** Postgres enums (hard to migrate).
- **Money:** stored as `bigint` integer **rupiah, no decimals** (e.g. `1200000` = Rp1.200.000). IDR has no sub-unit in practice; never use float/numeric for price. Formatting (the `Rp` + dot separator) is a **presentation** concern, never stored.
- **TS ↔ DB naming:** DB is `snake_case`; the TS data layer exposes `camelCase`. The mapping lives only inside `/lib/data` — components see camelCase only.

### RLS model — IMPORTANT, READ THIS (storefront, not per-user app)

The standard per-user pattern (`auth.uid() = user_id`, default deny on every table) is for apps where **each user owns their own rows**. Rituals is a **single storefront**: the catalog is shared/global data, publicly readable, and only an admin writes it. So RLS is adapted, not copy-pasted:

- **Default deny** stays on for every table (RLS enabled, no policy = no access).
- **Catalog tables** (`categories`, `brands`, `products`, `promotions`, `site_content`): **public `SELECT`** allowed for *active* rows (anon + authenticated); **all writes admin-only**.
- **`orders`**: insert allowed (a customer placing an order — backend phase only); `SELECT`/`UPDATE` admin-only. No `user_id` (customers are not accounts in MVP or near-term).
- **`profiles`**: the admin identity table; `auth.uid() = id` self-read; `is_admin` gates admin writes elsewhere.
- **Admin check:** a `public.is_admin()` SQL helper returning `exists(select 1 from profiles where id = auth.uid() and is_admin)`. Admin-write policies reference it.
- **MVP reality:** there is **no auth and no DB in the MVP front-end**, so these policies are *designed here, applied in the backend phase*. Do not let "RLS" leak into the front-end build.

---

## §1. Entity Relationship Map

- A **product** belongs to one **category** (nullable) and one **brand** (nullable).
- A **category** has many products. A **brand** has many products.
- A **promotion** may highlight one **product** (nullable link).
- An **order** holds a JSON snapshot of purchased items (no FK to products — orders must survive product edits/deletes; the snapshot is the historical record).
- **profiles** are admin identities (backend phase); they own no catalog rows — they manage the shared catalog via the admin role.

```mermaid
erDiagram
    categories ||--o{ products : "has"
    brands     ||--o{ products : "has"
    products   ||--o{ promotions : "highlighted by"
    profiles   }o..o{ products : "admin manages (role-based, no ownership FK)"
    orders {
        jsonb items "snapshot, no FK"
    }
    categories {
        uuid id PK
        text name
        text slug UK
        int sort_order
        bool is_active
    }
    brands {
        uuid id PK
        text name
        text slug UK
        bool is_active
    }
    products {
        uuid id PK
        text name
        text slug UK
        bigint price
        bigint compare_at_price
        uuid category_id FK
        uuid brand_id FK
        jsonb images
        jsonb specifications
        jsonb attributes
        text stock_status
        text badge
        bool is_featured
        bool is_active
    }
    promotions {
        uuid id PK
        text title
        text label
        uuid product_id FK
        bool is_active
        int sort_order
    }
    orders {
        uuid id PK
        text customer_name
        text phone
        bigint subtotal
        bigint total
        text status
        text payment_status
        text delivery_status
    }
    profiles {
        uuid id PK
        text email
        bool is_admin
    }
```

---

## §2. Tables

### `categories`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | `gen_random_uuid()` |
| name | text NOT NULL | e.g. "Grinders" |
| slug | text NOT NULL UNIQUE | e.g. `grinders`; used in `/products?category=grinders` |
| description | text NULL | short blurb for category headers |
| image_url | text NULL | category card image |
| sort_order | int NOT NULL default 0 | controls display order |
| is_active | bool NOT NULL default true | hidden categories never shown publicly |
| created_at | timestamptz default now() | |
| updated_at | timestamptz default now() | |

- **Indexes:** unique on `slug`; index on `(is_active, sort_order)`.
- **RLS:** public SELECT where `is_active = true`; write `is_admin()`.

### `brands`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| name | text NOT NULL | e.g. "Comandante" |
| slug | text NOT NULL UNIQUE | e.g. `comandante` |
| logo_url | text NULL | optional brand mark |
| is_active | bool NOT NULL default true | |
| created_at | timestamptz default now() | |
| updated_at | timestamptz default now() | |

- **Indexes:** unique on `slug`; index on `is_active`.
- **RLS:** public SELECT where `is_active = true`; write `is_admin()`.

### `products`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| name | text NOT NULL | full product name (can be long, per Tokopedia titles) |
| slug | text NOT NULL UNIQUE | URL: `/products/[slug]` |
| short_description | text NULL | one-liner for cards/top of detail |
| description | text NULL | long body / usage note / product story |
| price | bigint NOT NULL | IDR integer, no decimals |
| compare_at_price | bigint NULL | original price; only shown if `> price` |
| category_id | uuid NULL FK → categories(id) | **ON DELETE SET NULL** (product survives category deletion) |
| brand_id | uuid NULL FK → brands(id) | **ON DELETE SET NULL** |
| images | jsonb NOT NULL default `'[]'` | array of `{ "url": string, "alt": string }`; first = primary |
| specifications | jsonb NOT NULL default `'[]'` | array of `{ "label": string, "value": string }`; **fitment lives here** (e.g. label "Fits", value "58mm portafilters") |
| attributes | jsonb NOT NULL default `'{}'` | **bean-only** fields: `origin, process, roast, tastingNotes, weight` (all optional). Empty `{}` for gear. |
| stock_status | text NOT NULL default `'in_stock'` | CHECK in (`in_stock`, `low_stock`, `out_of_stock`) — **status only, no count in MVP** |
| sku | text NULL | internal code |
| badge | text NULL | CHECK in (`best_seller`, `new_arrival`, `recommended`, `bundle`) — **one badge max** |
| is_featured | bool NOT NULL default false | surfaced in homepage highlight rows |
| is_active | bool NOT NULL default true | **inactive products NEVER appear on the public site** |
| created_at | timestamptz default now() | also drives "newest" sort |
| updated_at | timestamptz default now() | |

- **Indexes:** unique on `slug`; index on `category_id`, `brand_id`, `(is_active, is_featured)`, `badge`.
- **RLS:** public SELECT where `is_active = true`; write `is_admin()`.

### `orders` — *designed; NOT used in MVP front-end*

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| customer_name | text NOT NULL | |
| phone | text NOT NULL | WhatsApp/contact number |
| email | text NULL | |
| address | text NULL | |
| items | jsonb NOT NULL | snapshot array: `{ productId, name, price, quantity, image }` |
| subtotal | bigint NOT NULL | sum of line totals at order time |
| shipping_cost | bigint NOT NULL default 0 | |
| total | bigint NOT NULL | subtotal + shipping |
| status | text NOT NULL default `'new'` | CHECK in (`new`, `confirmed`, `processing`, `shipped`, `completed`, `cancelled`) |
| payment_status | text NOT NULL default `'unpaid'` | CHECK in (`unpaid`, `paid`, `refunded`) |
| delivery_status | text NOT NULL default `'pending'` | CHECK in (`pending`, `shipped`, `delivered`) |
| notes | text NULL | |
| created_at | timestamptz default now() | |
| updated_at | timestamptz default now() | |

- **Indexes:** index on `(status, created_at desc)`.
- **RLS:** INSERT public (backend phase); SELECT/UPDATE `is_admin()`. No DELETE policy (orders are not hard-deleted).
- **MVP:** WhatsApp checkout does **not** write an order row. This table exists so the admin "Orders/Inquiries" screen has a shape to render mock rows against, and so the backend phase has the contract ready.

### `promotions`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| title | text NOT NULL | banner headline |
| label | text NULL | discount label e.g. "20% OFF" |
| banner_image_url | text NULL | |
| product_id | uuid NULL FK → products(id) | **ON DELETE SET NULL**; optional highlighted product |
| is_active | bool NOT NULL default true | |
| sort_order | int NOT NULL default 0 | |
| starts_at | timestamptz NULL | optional schedule (backend phase) |
| ends_at | timestamptz NULL | |
| created_at | timestamptz default now() | |
| updated_at | timestamptz default now() | |

- **RLS:** public SELECT where `is_active = true`; write `is_admin()`.

### `site_content` — homepage / editable content (key-value)

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| key | text NOT NULL UNIQUE | e.g. `hero`, `brand_story`, `featured_categories`, `featured_products` |
| value | jsonb NOT NULL | structured payload per key |
| updated_at | timestamptz default now() | |

- Example `hero` value: `{ "title": "...", "subtitle": "...", "imageUrl": "...", "ctaLabel": "...", "ctaHref": "/products" }`.
- **RLS:** public SELECT (all rows — content is meant to be public); write `is_admin()`.

### `profiles` — admin identities (backend phase)

| Column | Type | Notes |
|---|---|---|
| id | uuid PK references auth.users(id) ON DELETE CASCADE | |
| email | text NOT NULL | |
| is_admin | bool NOT NULL default false | gates all admin writes |
| created_at | timestamptz default now() | |

- **RLS:** self SELECT `auth.uid() = id`. `is_admin` set manually/seeded in backend phase. Not present in MVP front-end.

---

## §3. Status Vocabularies

- **products.stock_status:** `in_stock` · `low_stock` · `out_of_stock`
- **products.badge:** `best_seller` · `new_arrival` · `recommended` · `bundle` (or null)
- **orders.status:** `new` · `confirmed` · `processing` · `shipped` · `completed` · `cancelled`
- **orders.payment_status:** `unpaid` · `paid` · `refunded`
- **orders.delivery_status:** `pending` · `shipped` · `delivered`

Display labels (UI) map these to human text, e.g. `out_of_stock` → "Out of stock", `best_seller` → "Best Seller". The mapping is a presentation concern in `/lib/format`.

---

## §4. Lifecycle & Behavioral Rules

- **Visibility:** any public query (catalog, detail, homepage, related, search) filters `is_active = true` for products and active categories/brands. Inactive rows exist only in admin.
- **Stock → CTA:** `out_of_stock` disables "Add to Cart" everywhere; "Request via WhatsApp" stays enabled. `low_stock` is purely a label; CTA stays enabled.
- **Cart (MVP):** lives in client state only (React context, persisted to `localStorage` in the real Next.js app — note: localStorage is fine in a deployed Next app; it's only forbidden inside Claude.ai artifacts). No DB. A cart line = `{ productId, quantity }`; display fields are looked up from the data layer at render so price/name never go stale.
- **Checkout (MVP):** builds a WhatsApp message from current cart + opens `wa.me/<number>?text=<encoded>`. No order row created.
- **Order (backend phase):** when real checkout is added, an `orders` row is inserted with an **items snapshot** (copying name/price/image at purchase time) so later product edits don't rewrite order history.
- **Category/Brand deletion:** sets dependent `products.category_id`/`brand_id` to NULL (product survives, shows as uncategorized/no-brand) — never cascades to delete products.

---

## §5. Derived Metrics (computed at read time — never stored)

- **Discount %** = `round((compare_at_price - price) / compare_at_price * 100)`, only when `compare_at_price > price`.
- **Cart subtotal** = `Σ (product.price × line.quantity)`, computed client-side from the data layer.
- **Related products** = products where (`category_id` matches OR `brand_id` matches), `is_active`, `id ≠ current`, limited to N (default 4), preferring same category.
- **Search/filter result count** = length of filtered set.
- **Admin dashboard cards** (mock in MVP; queries in backend phase):
  - Total products = count(`is_active`).
  - Low/out-of-stock = count(`stock_status in ('low_stock','out_of_stock')`).
  - Total orders/inquiries = count(orders).
  - Monthly revenue = Σ(orders.total where status `completed` within month) — **placeholder/mock until real orders**.
  - Best-selling categories = aggregated from order item snapshots — **future**; mock figures in MVP.

None of these are columns. Do not add aggregate columns.

---

## §6. Seed Data

11 categories, 11 brands, and ~14 starter products mapped from the Rituals Tokopedia range. (Mock for MVP; becomes the seed migration in the backend phase.)

**Categories** (sort_order in order shown): Grinders · Espresso Machines · Burrs · Drippers & Brewers · Scales · Distribution & WDT Tools *(includes dosing cups)* · Filters · Cleaning & Maintenance · Spare Parts & Upgrades · Coffee Beans · Bundles.

**Brands:** Comandante · Timemore · SSP · IKAPE · OXO · Hario · April · ALMKOPI · DF · Rituals · Other.

**Starter products** (name → category → brand → price IDR → badge):
- DF54 Single Dose Grinder (2025 Red Titanium Burr) → Grinders → DF → 4.500.000 → best_seller
- DF64 Dosing Cup Black 58mm → Distribution & WDT Tools → DF → 200.000 → —
- IKAPE Espresso Paper Filter (58/54/51mm) → Filters → IKAPE → 170.000 → —
- Comandante C40 Electric Power Module → Spare Parts & Upgrades → Comandante → 1.200.000 → recommended
- SSP Burr 98mm Set (ULF/Brew/HU/LU) → Burrs → SSP → 8.750.000 → —
- SSP Burr 83mm Red Speed Coating Set → Burrs → SSP → 6.749.000 → —
- SSP Multipurpose (MP) 83mm Burr → Burrs → SSP → 6.749.000 → new_arrival
- IKAPE Retractable WDT Tool → Distribution & WDT Tools → IKAPE → 499.000 → best_seller
- ALMKOPI 2S Gen II Manual Lever Espresso Machine → Espresso Machines → ALMKOPI → 6.999.000 → recommended
- TIMEMORE C5/C2s/C3s Electric Power Module → Spare Parts & Upgrades → Timemore → 950.000 → —
- April Glass Brewer → Drippers & Brewers → April → 650.000 → —
- Hario Switch-style Dripper 02 → Drippers & Brewers → Hario → 550.000 → —
- Terraform La Esmeralda Pink Bourbon (beans) → Coffee Beans → Other → 400.000 → new_arrival
- Grand Cru Ethiopia Elto Sidama 74158 (beans) → Coffee Beans → Other → 299.000 → —

> Bean products use `attributes` (origin/process/roast/tastingNotes/weight) and leave `specifications` light. Gear uses `specifications` (including a **Fits** row where relevant) and leaves `attributes` `{}`.

**Image strategy (mock phase):** product images are **local files in `/public/products/<slug>.jpg`**. For instant placeholder visuals before real Rituals photos exist, pull free, license-clear coffee-equipment shots from **Unsplash** (free for commercial use, no attribution) — e.g. search pages `unsplash.com/s/photos/coffee-grinder`, `.../coffee-equipment`, `.../espresso`, `.../coffee-maker`, and specific shots like `unsplash.com/photos/barista-tools-on-a-wooden-counter-zzr18i6NzIE`. Save them into `/public/products/`. If `next/image` is pointed at remote Unsplash URLs instead, whitelist `images.unsplash.com` in `next.config`. Real Rituals product photography (the warm-dark style from the brand screenshots) replaces these later — the data-layer image field never changes.

---

## §7. Resolved Decisions & Defaults

| # | Decision | Resolution |
|---|---|---|
| E1 | Brand as entity? | **Yes** — own `brands` table (buyers shop by brand; brand filter + future brand pages) |
| E2 | Beans modeled how? | Same `products` table, distinguished by **Coffee Beans** category + `attributes` JSONB |
| E3 | Bundles | **Badge-only** in MVP (`badge = 'bundle'`). Real bundle composition = future (see §8) |
| E4 | Multiple images | `images` JSONB array of `{url, alt}` on product; no separate table |
| E5 | Variants / sizes | **NOT modeled.** Multi-size items = one product, size in name + specs. No per-size stock. (Future) |
| E6 | Cart persistence | Client state only (localStorage in real app); no DB table |
| E7 | Order on checkout | **No** order row in MVP; WhatsApp message only. `orders` designed, used in backend phase |
| #1 | Bean fields | origin, process, roast, tastingNotes, weight (all optional, display-only) |
| #3 | Categories | 11 — Dosing Cups merged into Distribution & WDT Tools |
| #6 | Stock display | **Status only** (`in_stock`/`low_stock`/`out_of_stock`); no exact count on public site |
| RLS | Access model | Storefront model: public read of active catalog, admin-only writes, designed-but-inactive in MVP |

---

## §8. Intentionally NOT Modeled (MVP)

Conscious omissions — each is a deliberate decision with a reserved seam, not an oversight:

- **Product variants** (one product, multiple purchasable size/finish options each with own stock/price). Reserved seam: a future `product_variants` child table; MVP keeps sizes as separate products / spec text.
- **Real bundles** (linked component SKUs, dynamic pricing). Reserved seam: a future `bundle_items` join table; MVP uses the `bundle` badge on a standalone product.
- **Exact stock counts** on the public site. `stock_status` is the source of truth in MVP; a `stock_quantity int` column can be added in the backend phase for admin without touching the public layer.
- **Customer accounts / auth** (login, order history, wishlist). Orders have no `user_id`.
- **Reviews & ratings.**
- **Per-image metadata** beyond `{url, alt}` (no sort, no variant linkage).
- **Multi-currency.** IDR only.
- **Shipping/tax calculation.** `shipping_cost` exists on orders but is manual/zero in MVP.

---

## §9. Mock Data Layer (frontend-first contract)

The MVP front-end reads everything through `/lib/data`, whose function signatures are the contract that the backend phase will re-implement against Supabase **without changing any component**.

- `/lib/data/types.ts` — TS interfaces mirroring §2 (camelCase): `Category`, `Brand`, `Product`, `Order`, `Promotion`, `SiteContent`, plus `CartLine`, `ProductBadge`, `StockStatus`.
- `/lib/data/mock/*.ts` — seed arrays from §6 (`products.ts`, `categories.ts`, `brands.ts`, `orders.ts`, `promotions.ts`, `siteContent.ts`).
- `/lib/data/index.ts` — the **only** module components import. Exposes async getters so the signature already matches a DB call:
  - `getCategories()`, `getCategoryBySlug(slug)`
  - `getBrands()`
  - `getProducts(filters?: { category?, brand?, search?, sort? })`
  - `getProductBySlug(slug)`
  - `getFeaturedProducts()`, `getBestSellers()`
  - `getRelatedProducts(productId)`
  - `getPromotions()`, `getSiteContent(key)`
  - `getOrders()` *(admin; mock)*
- **Hard rule:** components/pages NEVER import from `/lib/data/mock/*` directly — only from `/lib/data`. In the backend phase, only `/lib/data/index.ts` changes (mock arrays → Supabase queries). This single seam is what makes "frontend now, backend later" cheap instead of a rewrite.
