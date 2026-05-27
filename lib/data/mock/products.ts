import type { Product } from "../types";

/**
 * SCHEMA §6 — 14 starter products from the Rituals Tokopedia range, plus 1
 * intentionally `isActive: false` row at the end so the data-layer test can
 * prove getters never surface inactive items.
 *
 * Conventions:
 *  - Gear uses `specifications` (with a "Fits" row where fitment matters) and
 *    leaves `attributes: {}`.
 *  - Beans use `attributes` (origin / process / roast / tastingNotes / weight)
 *    and keep `specifications` light.
 *  - Image paths point at `/products/<slug>.jpg`. Files live in
 *    `/public/products/` — see `public/products/README.md` for the Unsplash
 *    shots that placeholder these before real Rituals photography lands.
 *  - `createdAt` is staggered so "newest" sort is meaningful.
 */

// Category IDs (kept inline for stable references — these match
// `lib/data/mock/categories.ts`)
const CAT = {
  grinders: "11111111-1111-1111-1111-111100000001",
  espressoMachines: "11111111-1111-1111-1111-111100000002",
  burrs: "11111111-1111-1111-1111-111100000003",
  drippersBrewers: "11111111-1111-1111-1111-111100000004",
  scales: "11111111-1111-1111-1111-111100000005",
  distributionWdt: "11111111-1111-1111-1111-111100000006",
  filters: "11111111-1111-1111-1111-111100000007",
  cleaningMaintenance: "11111111-1111-1111-1111-111100000008",
  sparePartsUpgrades: "11111111-1111-1111-1111-111100000009",
  coffeeBeans: "11111111-1111-1111-1111-111100000010",
  bundles: "11111111-1111-1111-1111-111100000011",
} as const;

const BRD = {
  comandante: "22222222-2222-2222-2222-222200000001",
  timemore: "22222222-2222-2222-2222-222200000002",
  ssp: "22222222-2222-2222-2222-222200000003",
  ikape: "22222222-2222-2222-2222-222200000004",
  oxo: "22222222-2222-2222-2222-222200000005",
  hario: "22222222-2222-2222-2222-222200000006",
  april: "22222222-2222-2222-2222-222200000007",
  almkopi: "22222222-2222-2222-2222-222200000008",
  df: "22222222-2222-2222-2222-222200000009",
  rituals: "22222222-2222-2222-2222-222200000010",
  other: "22222222-2222-2222-2222-222200000011",
} as const;

export const productsSeed: Product[] = [
  {
    id: "33333333-3333-3333-3333-333300000001",
    name: "DF54 Single Dose Grinder (2025 Red Titanium Burr)",
    slug: "df54-single-dose-grinder-red-titanium",
    shortDescription:
      "Single-dose flat-burr grinder with the 2025 red titanium-coated burrs — clean cups, low retention.",
    description:
      "The DF54 is the small-footprint single-doser that punches well above its size. The 2025 red titanium-coated 54mm flat burrs run cooler, hold their edge longer, and deliver the kind of clarity you usually only get one tier up. Designed around true single-dosing — load your bean, grind, weight matches in the cup.",
    price: 4_500_000,
    compareAtPrice: null,
    categoryId: CAT.grinders,
    brandId: BRD.df,
    images: [
      { url: "/products/df54-single-dose-grinder-red-titanium.jpg", alt: "DF54 single dose grinder, red titanium burrs" },
      { url: "/products/df54-single-dose-grinder-red-titanium-2.jpg", alt: "DF54 grinder, top view of the hopper" },
    ],
    specifications: [
      { label: "Burrs", value: "54mm flat, red titanium coating (2025)" },
      { label: "Motor", value: "DC, single-dose optimised" },
      { label: "Use", value: "Espresso and filter" },
      { label: "Voltage", value: "220V / 50Hz (ID plug)" },
      { label: "Includes", value: "Bellows, dosing cup, brush" },
    ],
    attributes: {},
    stockStatus: "low_stock",
    sku: "DF-DF54-RT-2025",
    badge: "best_seller",
    isFeatured: true,
    isActive: true,
    createdAt: "2026-02-12T00:00:00.000Z",
    updatedAt: "2026-04-02T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000002",
    name: "DF64 Dosing Cup Black 58mm",
    slug: "df64-dosing-cup-black-58mm",
    shortDescription: "58mm dosing cup with magnetic base — clean transfers, no tossed grounds.",
    description:
      "A workflow upgrade dressed as a small accessory. Drop the cup under the grinder, flip into the portafilter, no static, no mess. Matte black anodised aluminium, magnetic base, 58mm internal.",
    price: 200_000,
    compareAtPrice: null,
    categoryId: CAT.distributionWdt,
    brandId: BRD.df,
    images: [
      { url: "/products/df64-dosing-cup-black-58mm.jpg", alt: "DF64 black dosing cup, 58mm" },
    ],
    specifications: [
      { label: "Fits", value: "58mm portafilters" },
      { label: "Material", value: "Anodised aluminium, magnetic base" },
      { label: "Compatible with", value: "DF64 family + most 58mm espresso grinders" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "DF-DC-58-BLK",
    badge: null,
    isFeatured: false,
    isActive: true,
    createdAt: "2026-01-20T00:00:00.000Z",
    updatedAt: "2026-01-20T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000003",
    name: "IKAPE Espresso Paper Filter (58 / 54 / 51mm)",
    slug: "ikape-espresso-paper-filter",
    shortDescription:
      "Puck-screen-equivalent paper filters — cleaner extractions, easier knockbox cleanup.",
    description:
      "100 sheets per pack. Drop one on top of the puck pre-extraction (or under, depending on your workflow) for cleaner shots and a notably cleaner screen. Available sized for 58mm, 54mm, and 51mm baskets — pick yours at checkout via WhatsApp.",
    price: 170_000,
    compareAtPrice: null,
    categoryId: CAT.filters,
    brandId: BRD.ikape,
    images: [
      { url: "/products/ikape-espresso-paper-filter.jpg", alt: "IKAPE espresso paper filter packs" },
    ],
    specifications: [
      { label: "Fits", value: "58mm, 54mm, or 51mm baskets" },
      { label: "Quantity", value: "100 sheets per pack" },
      { label: "Material", value: "Food-grade filter paper" },
      { label: "Sizing note", value: "Specify size in your WhatsApp message" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "IKP-PF-MIX",
    badge: null,
    isFeatured: false,
    isActive: true,
    createdAt: "2026-01-18T00:00:00.000Z",
    updatedAt: "2026-01-18T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000004",
    name: "Comandante C40 Electric Power Module",
    slug: "comandante-c40-electric-power-module",
    shortDescription:
      "Plug-in motor for the C40 — your hand grinder, electrified, without losing the burrs.",
    description:
      "The official Comandante electric power module adapts to your C40 in seconds. Keep the same Nitro Blade burr set you already trust; trade the crank for a quiet motor when you don't want the workout. Travel-friendly, café-friendly, espresso-and-filter friendly.",
    price: 1_200_000,
    compareAtPrice: null,
    categoryId: CAT.sparePartsUpgrades,
    brandId: BRD.comandante,
    images: [
      { url: "/products/comandante-c40-electric-power-module.jpg", alt: "Comandante C40 electric power module" },
    ],
    specifications: [
      { label: "Fits", value: "Comandante C40 MK3 / MK4" },
      { label: "Power", value: "Mains adapter, low-rpm DC motor" },
      { label: "Use", value: "Filter primary; espresso possible at the fine end" },
      { label: "Note", value: "Grinder not included" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "CMD-C40-EPM",
    badge: "recommended",
    isFeatured: true,
    isActive: true,
    createdAt: "2026-02-01T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000005",
    name: "SSP Burr 98mm Set (ULF / Brew / HU / LU)",
    slug: "ssp-burr-98mm-set",
    shortDescription:
      "Boutique 98mm flat burrs — the catalogue (ULF, Brew, HU, LU). Specify profile at checkout.",
    description:
      "SSP's reference 98mm flat burrs. ULF for ultra-low fines espresso, Brew for the cleanest filter profile we've measured, HU for high-uniformity, LU for low-uniformity body and texture. Each set is precision-ground, lapped, and matched. Specify the profile you want in your WhatsApp message.",
    price: 8_750_000,
    compareAtPrice: null,
    categoryId: CAT.burrs,
    brandId: BRD.ssp,
    images: [
      { url: "/products/ssp-burr-98mm-set.jpg", alt: "SSP 98mm flat burr set" },
    ],
    specifications: [
      { label: "Fits", value: "98mm flat-burr grinders (EG-1, Monolith Flat 98, Lagom P100)" },
      { label: "Diameter", value: "98mm" },
      { label: "Profiles", value: "ULF · Brew · HU · LU" },
      { label: "Sold as", value: "Matched set (one profile per order)" },
    ],
    attributes: {},
    stockStatus: "out_of_stock",
    sku: "SSP-98-SET",
    badge: null,
    isFeatured: false,
    isActive: true,
    createdAt: "2026-02-05T00:00:00.000Z",
    updatedAt: "2026-03-10T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000006",
    name: "SSP Burr 83mm Red Speed Coating Set",
    slug: "ssp-burr-83mm-red-speed-coating",
    shortDescription:
      "Red-speed coated 83mm flats — faster grinds, cooler burrs, longer life.",
    description:
      "SSP's red speed coating on the 83mm flat platform. Reduced friction means less heat in the burr chamber and less degradation in the cup — clarity stays high even when you push the grinder. Engineered for high-end 83mm-class grinders.",
    price: 6_749_000,
    compareAtPrice: 7_500_000,
    categoryId: CAT.burrs,
    brandId: BRD.ssp,
    images: [
      { url: "/products/ssp-burr-83mm-red-speed-coating.jpg", alt: "SSP 83mm red speed coating burr set" },
    ],
    specifications: [
      { label: "Fits", value: "83mm flat-burr grinders (DF83, Mahlkönig E80, similar)" },
      { label: "Diameter", value: "83mm" },
      { label: "Coating", value: "Red speed (SSP)" },
      { label: "Use", value: "Espresso primary, filter capable" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "SSP-83-RSC",
    badge: null,
    isFeatured: false,
    isActive: true,
    createdAt: "2026-02-08T00:00:00.000Z",
    updatedAt: "2026-02-08T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000007",
    name: "SSP Multipurpose (MP) 83mm Burr",
    slug: "ssp-multipurpose-83mm-burr",
    shortDescription:
      "SSP MP 83mm — the do-everything burr. Espresso clarity, filter sweetness, no compromise.",
    description:
      "The MP geometry is SSP's most-asked-for flat burr — a profile designed to do both espresso and filter well without picking a winner. Surprising depth on espresso, clean and articulate on V60s and flat-bottoms. The burr for single-dose lovers who don't want a separate grinder per method.",
    price: 6_749_000,
    compareAtPrice: null,
    categoryId: CAT.burrs,
    brandId: BRD.ssp,
    images: [
      { url: "/products/ssp-multipurpose-83mm-burr.jpg", alt: "SSP multipurpose 83mm burr" },
    ],
    specifications: [
      { label: "Fits", value: "83mm flat-burr grinders (DF83, Mahlkönig E80, similar)" },
      { label: "Diameter", value: "83mm" },
      { label: "Profile", value: "Multipurpose (MP)" },
      { label: "Use", value: "Espresso + filter" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "SSP-83-MP",
    badge: "new_arrival",
    isFeatured: false,
    isActive: true,
    createdAt: "2026-05-10T00:00:00.000Z",
    updatedAt: "2026-05-10T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000008",
    name: "IKAPE Retractable WDT Tool",
    slug: "ikape-retractable-wdt-tool",
    shortDescription:
      "Retractable-pin WDT tool — even, channel-free distribution in seconds.",
    description:
      "WDT (Weiss Distribution Technique) is the single cheapest improvement to espresso most home setups can make. The IKAPE retractable design pulls the pins in when you're done so they don't bend in a drawer. Stainless needles, weighted handle, magnetic base.",
    price: 499_000,
    compareAtPrice: null,
    categoryId: CAT.distributionWdt,
    brandId: BRD.ikape,
    images: [
      { url: "/products/ikape-retractable-wdt-tool.jpg", alt: "IKAPE retractable WDT tool" },
    ],
    specifications: [
      { label: "Fits", value: "All basket sizes (handheld)" },
      { label: "Pins", value: "Stainless steel, retractable" },
      { label: "Base", value: "Magnetic, weighted" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "IKP-WDT-R",
    badge: "best_seller",
    isFeatured: false,
    isActive: true,
    createdAt: "2026-01-22T00:00:00.000Z",
    updatedAt: "2026-04-12T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000009",
    name: "ALMKOPI 2S Gen II Manual Lever Espresso Machine",
    slug: "almkopi-2s-gen-ii-manual-lever-espresso",
    shortDescription:
      "Manual-lever espresso machine — pressure profiling by hand, no pump, café-grade shots.",
    description:
      "The ALMKOPI 2S Gen II brings lever espresso to a serious home bar — true manual profiling, no pump, no electronics in the brew path. Pull a soft pre-infusion, build to peak pressure, taper as you like. Built around the 58mm portafilter standard so all your existing baskets and tools just work.",
    price: 6_999_000,
    compareAtPrice: null,
    categoryId: CAT.espressoMachines,
    brandId: BRD.almkopi,
    images: [
      { url: "/products/almkopi-2s-gen-ii-manual-lever-espresso.jpg", alt: "ALMKOPI 2S Gen II manual lever espresso machine" },
    ],
    specifications: [
      { label: "Group", value: "58mm" },
      { label: "Pressure", value: "Manual lever — operator profiled" },
      { label: "Boiler", value: "Heat-exchange (single boiler, dual-temp)" },
      { label: "Build", value: "Stainless steel + brass group" },
      { label: "Power", value: "220V / 50Hz" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "ALM-2S-G2",
    badge: "recommended",
    isFeatured: true,
    isActive: true,
    createdAt: "2026-03-01T00:00:00.000Z",
    updatedAt: "2026-03-01T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000010",
    name: "TIMEMORE C5 / C2s / C3s Electric Power Module",
    slug: "timemore-electric-power-module",
    shortDescription:
      "Drop-in motor module for the Timemore C-series — same burrs, less crank.",
    description:
      "Timemore's own electric module for the C5, C2s, and C3s hand grinders. Keeps the burr set and grind profile you already know; adds a quiet, mains-powered motor for when you'd rather not crank 50 grams by hand.",
    price: 950_000,
    compareAtPrice: null,
    categoryId: CAT.sparePartsUpgrades,
    brandId: BRD.timemore,
    images: [
      { url: "/products/timemore-electric-power-module.jpg", alt: "Timemore electric power module for C-series" },
    ],
    specifications: [
      { label: "Fits", value: "Timemore C5 / C2s / C3s" },
      { label: "Power", value: "Mains adapter, low-rpm DC motor" },
      { label: "Note", value: "Grinder not included" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "TM-EPM-CSER",
    badge: null,
    isFeatured: false,
    isActive: true,
    createdAt: "2026-02-15T00:00:00.000Z",
    updatedAt: "2026-02-15T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000011",
    name: "April Glass Brewer",
    slug: "april-glass-brewer",
    shortDescription:
      "April's flat-bottom glass brewer — engineered for clarity, easy on the eye on a Sunday.",
    description:
      "Designed by Patrik Rolf of April Coffee Roasters. A flat-bottom glass brewer with a wide hole and a measured drawdown — produces bright, layered cups with the kind of texture you usually only get from immersion. Comes with its own paper filters; we recommend a 1:16 ratio to start.",
    price: 650_000,
    compareAtPrice: null,
    categoryId: CAT.drippersBrewers,
    brandId: BRD.april,
    images: [
      { url: "/products/april-glass-brewer.jpg", alt: "April glass brewer" },
    ],
    specifications: [
      { label: "Style", value: "Flat-bottom pour-over" },
      { label: "Material", value: "Borosilicate glass" },
      { label: "Capacity", value: "Up to ~500ml brew" },
      { label: "Filters", value: "Uses April paper filters (sold separately)" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "APR-GB-01",
    badge: null,
    isFeatured: true,
    isActive: true,
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000012",
    name: "Hario Switch-style Dripper 02",
    slug: "hario-switch-dripper-02",
    shortDescription:
      "Immersion + percolation in one dripper — the switch you've heard about.",
    description:
      "Open the switch and it's a V60. Close it and it's a French Press. The Switch dripper combines immersion's body with pour-over's clarity, all in one piece of equipment. Forgiving on technique, beautiful on a Sunday counter. Size 02 — brews ~200-500ml.",
    price: 550_000,
    compareAtPrice: null,
    categoryId: CAT.drippersBrewers,
    brandId: BRD.hario,
    images: [
      { url: "/products/hario-switch-dripper-02.jpg", alt: "Hario Switch-style dripper 02" },
    ],
    specifications: [
      { label: "Style", value: "Hybrid immersion / pour-over" },
      { label: "Size", value: "02 (~200-500ml)" },
      { label: "Filters", value: "Hario V60 02 paper filters (sold separately)" },
      { label: "Material", value: "Heat-resistant resin + silicone valve" },
    ],
    attributes: {},
    stockStatus: "in_stock",
    sku: "HAR-SW-02",
    badge: null,
    isFeatured: false,
    isActive: true,
    createdAt: "2026-03-15T00:00:00.000Z",
    updatedAt: "2026-03-15T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000013",
    name: "Terraform La Esmeralda Pink Bourbon",
    slug: "terraform-la-esmeralda-pink-bourbon",
    shortDescription:
      "Pink Bourbon from Hacienda La Esmeralda — washed, fragrant, distinctly floral.",
    description:
      "A small lot from Hacienda La Esmeralda, washed Pink Bourbon. Brews jasmine on the nose, fresh peach mid-palate, and a clean bergamot finish. Roasted light for filter — try it on a flat-bottom or in a Switch for the cleanest expression.",
    price: 400_000,
    compareAtPrice: null,
    categoryId: CAT.coffeeBeans,
    brandId: BRD.other,
    images: [
      { url: "/products/terraform-la-esmeralda-pink-bourbon.jpg", alt: "Terraform La Esmeralda Pink Bourbon bag" },
    ],
    specifications: [
      { label: "Best for", value: "Filter / pour-over" },
      { label: "Format", value: "Whole bean" },
    ],
    attributes: {
      origin: "Boquete, Panama — Hacienda La Esmeralda",
      process: "Washed",
      roast: "Light",
      tastingNotes: "Jasmine, peach, bergamot",
      weight: "200g",
    },
    stockStatus: "in_stock",
    sku: "BNS-TFM-ESM-PB",
    badge: "new_arrival",
    isFeatured: true,
    isActive: true,
    createdAt: "2026-05-15T00:00:00.000Z",
    updatedAt: "2026-05-15T00:00:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333300000014",
    name: "Grand Cru Ethiopia Elto Sidama 74158",
    slug: "grand-cru-ethiopia-elto-sidama-74158",
    shortDescription:
      "74158 varietal from Elto, Sidama — natural process, blueberry-forward, deep.",
    description:
      "Heirloom varietal 74158 from the Elto washing station in Sidama, processed naturally. Big fruit — blueberry, dark cherry, a hint of cocoa. Roasted light-medium so it works on filter and pushes well on a forgiving espresso recipe (try 1:2.5).",
    price: 299_000,
    compareAtPrice: null,
    categoryId: CAT.coffeeBeans,
    brandId: BRD.other,
    images: [
      { url: "/products/grand-cru-ethiopia-elto-sidama-74158.jpg", alt: "Grand Cru Ethiopia Elto Sidama 74158 bag" },
    ],
    specifications: [
      { label: "Best for", value: "Filter (espresso possible)" },
      { label: "Format", value: "Whole bean" },
    ],
    attributes: {
      origin: "Sidama, Ethiopia — Elto washing station",
      process: "Natural",
      roast: "Light-medium",
      tastingNotes: "Blueberry, dark chocolate, citrus",
      weight: "200g",
    },
    stockStatus: "in_stock",
    sku: "BNS-GC-ETH-EL",
    badge: null,
    isFeatured: false,
    isActive: true,
    createdAt: "2026-04-20T00:00:00.000Z",
    updatedAt: "2026-04-20T00:00:00.000Z",
  },
  // ── intentionally inactive — proves getters exclude isActive=false ──
  {
    id: "33333333-3333-3333-3333-3333000000ff",
    name: "OXO Brew Scale (Archived)",
    slug: "oxo-brew-scale-archived",
    shortDescription:
      "Archived test row — should never appear on the public site.",
    description: "Test fixture for the data-layer active filter.",
    price: 1_299_000,
    compareAtPrice: null,
    categoryId: CAT.scales,
    brandId: BRD.oxo,
    images: [
      { url: "/products/oxo-brew-scale-archived.jpg", alt: "OXO brew scale" },
    ],
    specifications: [{ label: "Status", value: "Archived" }],
    attributes: {},
    stockStatus: "out_of_stock",
    sku: "OXO-BS-ARCH",
    badge: null,
    isFeatured: false,
    isActive: false,
    createdAt: "2026-01-05T00:00:00.000Z",
    updatedAt: "2026-01-05T00:00:00.000Z",
  },
];
