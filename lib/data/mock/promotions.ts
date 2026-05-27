import type { Promotion } from "../types";

/**
 * SCHEMA §2.promotions — banner/highlight rows for admin (Slice 13) and
 * potential homepage merchandising. Active rows are surfaced; inactive rows
 * exist so admin filtering can be exercised in mock-data mode.
 */
export const promotionsSeed: Promotion[] = [
  {
    id: "55555555-5555-5555-5555-555500000001",
    title: "New arrival — SSP Multipurpose 83mm burr",
    label: "JUST IN",
    bannerImageUrl: "/products/ssp-multipurpose-83mm-burr.jpg",
    productId: "33333333-3333-3333-3333-333300000007",
    isActive: true,
    sortOrder: 1,
    startsAt: null,
    endsAt: null,
    createdAt: "2026-05-10T00:00:00.000Z",
    updatedAt: "2026-05-10T00:00:00.000Z",
  },
  {
    id: "55555555-5555-5555-5555-555500000002",
    title: "SSP 83mm Red Speed Coating — limited price",
    label: "10% OFF",
    bannerImageUrl: "/products/ssp-burr-83mm-red-speed-coating.jpg",
    productId: "33333333-3333-3333-3333-333300000006",
    isActive: true,
    sortOrder: 2,
    startsAt: "2026-05-01T00:00:00.000Z",
    endsAt: "2026-06-30T23:59:59.000Z",
    createdAt: "2026-04-28T00:00:00.000Z",
    updatedAt: "2026-04-28T00:00:00.000Z",
  },
  {
    id: "55555555-5555-5555-5555-555500000003",
    title: "Lebaran ritual set — past promotion",
    label: null,
    bannerImageUrl: null,
    productId: null,
    isActive: false,
    sortOrder: 99,
    startsAt: "2026-03-01T00:00:00.000Z",
    endsAt: "2026-04-15T23:59:59.000Z",
    createdAt: "2026-02-25T00:00:00.000Z",
    updatedAt: "2026-04-16T00:00:00.000Z",
  },
];
