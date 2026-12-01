import { decodeHtmlEntities } from "./editorial";
import type { WPCategory } from "./wordpress";

const BLOG_NAV_CATEGORY_SLUGS = [
  "event-technology-ai",
  "event-marketing",
  "attendee-engagement",
  "comparisons-reviews",
  "event-planning-strategy",
  "product-updates",
];

/**
 * Returns the full set of active blog category links in canonical order so both
 * `/blog/` and `/blog/category/[slug]/` cross-link every category archive.
 */
export function buildBlogNavCategories(allCategories: WPCategory[]): { name: string; slug: string }[] {
  const bySlug = new Map(allCategories.map((c) => [c.slug, c]));
  const result: { name: string; slug: string }[] = [];
  const seen = new Set<string>();

  for (const slug of BLOG_NAV_CATEGORY_SLUGS) {
    const cat = bySlug.get(slug);
    if (cat && !seen.has(slug)) {
      seen.add(slug);
      result.push({ name: decodeHtmlEntities(cat.name), slug: cat.slug });
    }
  }

  for (const cat of allCategories) {
    if (!seen.has(cat.slug) && cat.count > 0 && cat.slug !== "uncategorized") {
      seen.add(cat.slug);
      result.push({ name: decodeHtmlEntities(cat.name), slug: cat.slug });
    }
  }

  return result;
}
