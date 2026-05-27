# CLAUDE.md — House Rules for Claude Code

> Re-read this at the start of every session, along with `PRD.md` and `SCHEMA.md`.
> These three files are the persistent context that keeps the build from drifting.

---

## What this is

**Rituals** — a premium, brand-led e-commerce site for curated coffee equipment + beans, Indonesian market. Catalog-first with WhatsApp checkout.

**The spine:** Homepage → browse/filter catalog → product detail → add to cart → review cart → checkout via WhatsApp (pre-filled message). Everything serves this flow.

**Build strategy — FRONTEND FIRST:** The entire front-end (public site + admin shell) is built and approved on **mock data**, with **no Supabase, no auth, no DB**. The backend phase comes *after* the front-end is signed off. See `BUILD-SEQUENCE.md`.

---

## Stack (LOCKED — do not swap without asking)

- **Next.js 14**, App Router
- **TypeScript**, strict mode
- **Tailwind CSS**
- **Shadcn UI** (admin tables/forms, dialogs, inputs)
- **Framer Motion** (subtle motion only)
- **Lucide** (icons)
- **Vercel** (deploy), **npm** (package manager)
- Backend phase only: **Supabase** (Postgres + Auth + Storage). Not now.

---

## Folder conventions

```
/app                      # routes (App Router)
  /(public)               # public site group: home, products, cart, about
  /products/[slug]
  /admin                  # admin shell (UI-only on mock data in MVP)
/components
  /ui                     # shadcn primitives
  /shared                 # ProductCard, PriceDisplay, Badge, SectionHeading, etc.
  /layout                 # Header, Footer, nav, admin sidebar
/lib
  /data                   # THE data layer (see SCHEMA §9) — only source of data
    /mock                 # seed arrays (never imported by components directly)
    index.ts              # getters components import
    types.ts
  /format                 # idr(), stockLabel(), badgeLabel()
  /whatsapp               # buildWhatsAppMessage(), checkout URL builder
  /cart                   # cart context/provider + hooks
/public/products          # local product images
```

---

## ALWAYS

- Read `PRD.md` + `SCHEMA.md` before touching anything; treat SCHEMA as the source of truth for shapes/field names.
- Route ALL data access through `/lib/data` getters. Match the camelCase types in `SCHEMA §9`.
- Format every price with the shared `idr()` helper.
- Filter `is_active = true` on every public-facing product/category/brand read.
- Keep components small, typed, reusable. Mobile-first Tailwind.
- Use semantic HTML + correct heading hierarchy + descriptive `alt` text (SEO + a11y).
- Per-page `metadata` (title/description), slug-based URLs for products & categories.
- End each slice shippable: build passes, manual test checklist done, `PROGRESS.md` updated, commit.

## NEVER

- **Never** add Supabase/auth/DB/payment in the front-end phase. (It's the backend phase's job.)
- **Never** import from `/lib/data/mock/*` in a component or page — only from `/lib/data`.
- **Never** use `localStorage`/`sessionStorage` inside a Claude.ai *artifact preview*; in the real repo, cart `localStorage` is allowed.
- **Never** store money as float, or render prices without the `idr()` helper.
- **Never** store derived values (discount %, subtotal, counts) — compute at read time (SCHEMA §5).
- **Never** show inactive products publicly, or leave "Add to Cart" enabled when `out_of_stock`.
- **Never** add a dependency without asking first.
- **Never** let Future-Scope features (variants, real bundles, accounts, reviews, blog, real payment) into the MVP build.
- **Never** paste real product photos from Tokopedia/other brands (copyright). Use local files / Unsplash placeholders.

## Database rules

- `SCHEMA.md` is the single source of truth for tables, fields, types, statuses, RLS.
- Backend phase only: one migration file per change; regenerate `database.types.ts` after each migration; RLS on every table per the **storefront model** in SCHEMA §0 (public read of active catalog, admin-only writes) — NOT the per-user `auth.uid() = user_id` pattern.
- In the front-end phase there is no DB; the mock layer in `/lib/data` is the stand-in and must match SCHEMA field-for-field.

---

## § Domain rules that are easy to get wrong (Rituals-specific gotchas)

These are the things most likely to be implemented wrong *for this app*. They are repeated inline in the slice prompts that touch them. Get these right.

1. **IDR formatting.** Always `Rp` + **dot** thousands separator + **no decimals**: `1200000 → "Rp1.200.000"`. Use one shared `idr()` helper (`new Intl.NumberFormat('id-ID', { style:'currency', currency:'IDR', maximumFractionDigits:0 })` or manual dot-grouping). Never hand-roll per component; never show `,00`.

2. **WhatsApp checkout message.** Build a clean message: one line per item (`name × qty — Rp line_total`), then the **subtotal**, then a closing line. **URL-encode** the whole text and open `https://wa.me/<WHATSAPP_NUMBER>?text=<encoded>`. The number is a config constant (`/lib/whatsapp` or env later), never hard-coded in a component. Double-check line math and that encoding survives newlines/`×`/`Rp`. This is the conversion step — if it's wrong, the product fails.

3. **Active + stock filtering is everywhere.** `is_active = true` must be applied on every public read (catalog, detail, homepage, related, search). `out_of_stock` disables **Add to Cart** but keeps **Request via WhatsApp**. `low_stock` is a label only. Forgetting this on *one* surface (e.g. related products, or homepage highlights) is the classic bug.

4. **Data-layer isolation (the backend-swap seam).** Components import only from `/lib/data`. No component ever reaches into `/lib/data/mock/*`. The getters are `async` even though they return mock data now, so signatures already match the future Supabase calls. Break this and the "frontend now, backend later" promise breaks with it.

5. **Beans vs gear rendering.** A product is either gear (uses `specifications`, empty `attributes`) or beans (uses `attributes`: origin/process/roast/tastingNotes/weight, light `specifications`). The product detail page must render cleanly for both — no crash on a missing/empty field, no empty "Specifications" header for beans, no bean section for gear. Guard every optional field.

6. **compare_at_price display.** Show a struck-through original **only** when `compare_at_price` exists AND `> price`. Derive the discount % at read time; never store it; never show a negative or zero discount.

---

## Definition of Done (per slice)

- TypeScript compiles, no `any` leaks, `next build` passes.
- Responsive: verified at mobile (~375px) and desktop.
- Reads go through `/lib/data`; prices through `idr()`; active/stock rules honored.
- Matches the warm-dark editorial direction + terracotta accent (see PRD §4 / design tokens).
- Manual test checklist in the slice prompt passes.
- `PROGRESS.md` row updated; one commit; STOP.

---

## Progress pointer

Current state and next step live in `PROGRESS.md`. Update it at the end of every session before stopping.

---

## How to work with Aryo (style)

- **Indo–English mix, direct, no fluff.** Recommend the best path; don't dump open-ended options.
- Propose smart defaults, let him veto. One tight cluster of questions at a time, not a 40-question dump.
- Be honest about tradeoffs and limits. Never promise a flawless one-shot.
- One goal per session. Each slice ends shippable with a manual test checklist + commit.
- When a bug appears mid-build (normal), isolate it, propose the smallest fix, confirm before sweeping changes.
