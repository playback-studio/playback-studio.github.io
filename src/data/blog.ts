// Blog categories (slug → label) and helpers shared by the blog pages.
export const CATEGORIES = {
  guides: 'Guides',
  'royalties-explained': 'Royalties explained',
  'product-news': 'Product news',
} as const;
export type CategorySlug = keyof typeof CATEGORIES;
export const CATEGORY_SLUGS = Object.keys(CATEGORIES) as [CategorySlug, ...CategorySlug[]];

export const PAGE_SIZE = 9;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
