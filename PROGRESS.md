# PROGRESS — Rituals

> Update this at the END of every Claude Code session, before stopping.
> Status legend: `todo` · `doing` · `done`

---

## Current focus / next step / notes

- **Current focus:** Phase 1 complete — `/lib/data` contract locked, 33/33 self-tests pass.
- **Next step:** Slice 2 — shared UI kit (ProductCard / PriceDisplay / Badge / StockPill) + WhatsApp message builder. Aryo can still deploy to Vercel anytime; data layer is server-safe.
- **Notes:** Frontend-first. Mock data only through Slice 13. Backend phase (B0+) starts only after the full front-end is approved.

---

## Phases & Slices

| # | Phase / Slice | Status | Done when (short) |
|---|---|---|---|
| — | Manual Setup (repo, files, Vercel link) | done | repo created, 5 context files in root, Vercel connected |
| 0 | Foundation skeleton (no features, no backend) | done | builds + deploys; header/footer + mobile nav; logo; `idr()` works |
| 1 | Mock data layer (types + seed + getters) | done | `/lib/data` getters return seed, filter/sort, exclude inactive |
| 2 | Shared UI kit + format/whatsapp utils | todo | ProductCard/PriceDisplay/Badge/StockPill + idr/whatsapp builders |
| 3 | Homepage | todo | all 8 sections on mock data, responsive |
| 4 | Catalog / product listing | todo | category+brand filter, search, 4 sorts, mobile drawer, empty state |
| 5 | Product detail | todo | gallery, gear-vs-beans, specs/fitment, CTAs, related, metadata |
| 6 | Cart | todo | add/update/remove, IDR subtotal, header count, persists |
| 7 | WhatsApp checkout | todo | wa.me opens correct encoded message from cart + single item |
| 8 | About / brand story | todo | responsive, on-brand copy, CTA to catalog, metadata |
| 9 | SEO + footer polish pass | todo | metadata, sitemap/robots, alt text, one H1/page, Lighthouse SEO ≥90 |
| 10 | Admin shell + dashboard | todo | admin layout + dashboard cards (mock/derived) |
| 11 | Admin product management (UI-only) | todo | list + full add/edit form (all SCHEMA fields), confirm-delete, non-persistent |
| 12 | Admin category management (UI-only) | todo | list + form + reorder + hide/show, non-persistent |
| 13 | Admin orders + promotions + content (UI-only) | todo | orders table + status selects; promo + content editors; non-persistent |
| — | **FRONT-END MVP COMPLETE — get approval** | todo | all above done + approved |

### Backend phase (start only after front-end approval)

| # | Phase / Slice | Status | Done when (short) |
|---|---|---|---|
| B0 | Supabase + admin auth + foundation | todo | Supabase project, email/password auth, profiles + is_admin(), /admin protected |
| B1 | Full schema migration + RLS + seed | todo | all tables, CHECK/indexes/ON DELETE, storefront RLS, seeded, types regen |
| B2+ | Data-layer swap (domain by domain) | todo | `/lib/data` getters → Supabase, components unchanged, per-domain slices |
| — | Online payment (Midtrans/Xendit) | todo | future |
| — | Future scope (variants, bundles, accounts, reviews, blog) | todo | future |

---

## Session log

> One line per session: date · slice · what shipped · any open issue carried forward.

- 2026-05-27 · Phase 0 · scaffolded Next 14 + TS strict + Tailwind, design tokens (cream/espresso/terracotta + Playfair/Inter), Header (logo + nav + cart icon count 0 + mobile Sheet drawer), Footer (brand/categories/contact/policies placeholders), landing hero at `/`, `lib/format/idr.ts` (all 4 quick-check cases pass), `next build` green.
- 2026-05-27 · Phase 1 · built `/lib/data` contract — types (camelCase mirror of SCHEMA §2 + ProductBadge / StockStatus / OrderStatus / PaymentStatus / DeliveryStatus unions), seed (11 categories, 11 brands, 14 active products + 1 inactive fixture, 5 orders, 3 promotions, 4 site_content rows), and async getters (`getCategories` / `getCategoryBySlug` / `getBrands` / `getProducts(filters)` / `getProductBySlug` / `getFeaturedProducts` / `getBestSellers` / `getRelatedProducts` / `getPromotions` / `getSiteContent` / `getOrders`). Active filter baked in; 4 sort modes (price_asc / price_desc / newest / best_seller). 33/33 self-test cases pass; `next build` green. Image strategy documented at `public/products/README.md` (Unsplash placeholders, then real Rituals photos).
