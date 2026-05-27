import type {
  BrandStoryContent,
  FeaturedCategoriesContent,
  FeaturedProductsContent,
  HeroContent,
  SiteContent,
} from "../types";

/**
 * SCHEMA §2.site_content — key/value editorial content for the homepage and
 * About page. Backend-phase admins edit these rows via the Content screen
 * (Slice 13); MVP renders them read-only.
 */
export const siteContentSeed: SiteContent[] = [
  {
    id: "66666666-6666-6666-6666-666600000001",
    key: "hero",
    value: {
      title: "The daily ritual, done well.",
      subtitle:
        "A tight, opinionated range of coffee gear and specialty beans — with someone real on WhatsApp to help you choose.",
      imageUrl: "/editorial/hero.jpg",
      ctaLabel: "Shop the catalog",
      ctaHref: "/products",
    } satisfies HeroContent,
    updatedAt: "2026-04-01T00:00:00.000Z",
  },
  {
    id: "66666666-6666-6666-6666-666600000002",
    key: "brand_story",
    value: {
      title: "Curated coffee, made human.",
      body: "Rituals is a small, deliberate selection of coffee equipment and specialty beans — the gear we'd put on our own bar, the beans we're drinking this week. We aren't a marketplace. We don't list everything. We stock what works, explain what fits what, and answer your messages ourselves.",
      imageUrl: "/editorial/brand-story.jpg",
    } satisfies BrandStoryContent,
    updatedAt: "2026-04-01T00:00:00.000Z",
  },
  {
    id: "66666666-6666-6666-6666-666600000003",
    key: "featured_categories",
    value: {
      slugs: [
        "grinders",
        "espresso-machines",
        "drippers-brewers",
        "coffee-beans",
      ],
    } satisfies FeaturedCategoriesContent,
    updatedAt: "2026-04-01T00:00:00.000Z",
  },
  {
    id: "66666666-6666-6666-6666-666600000004",
    key: "featured_products",
    value: {
      slugs: [
        "df54-single-dose-grinder-red-titanium",
        "almkopi-2s-gen-ii-manual-lever-espresso",
        "april-glass-brewer",
        "terraform-la-esmeralda-pink-bourbon",
      ],
    } satisfies FeaturedProductsContent,
    updatedAt: "2026-04-01T00:00:00.000Z",
  },
];
