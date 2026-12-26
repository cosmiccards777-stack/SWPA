import { PRODUCTS, Product } from './products';

export type CategoryKey = 'tees' | 'hoodies' | 'bottoms' | 'accessories';
export type Gender = 'mens' | 'womens' | 'unisex';

/** Which product category a product belongs to (based on its product type). */
export function getCategory(p: Product): CategoryKey {
  const type = p.product_type.toLowerCase();
  if (type.includes('hoodie')) return 'hoodies';
  if (type.includes('t-shirt') || type.includes('polo')) return 'tees';
  if (type.includes('jogger') || type.includes('cargo') || type.includes('trouser')) return 'bottoms';
  return 'accessories';
}

/**
 * Who a garment is cut for.
 * NOTE: "women's" contains the substring "men's", so we must match "women" first
 * and use a word boundary for "men".
 */
export function getGender(p: Product): Gender {
  const title = p.title.toLowerCase().replace(/[’‘]/g, "'");
  const type = p.product_type.toLowerCase();
  if (/\bwomen/.test(title) || /\blioness\b/.test(title) || /\bwomen/.test(type)) return 'womens';
  if (getCategory(p) === 'accessories') return 'unisex';
  if (/\bmen'?s\b/.test(title) || /\bmen'?s\b/.test(type)) return 'mens';
  return 'unisex';
}

export interface Collection {
  slug: string;
  title: string;
  h1?: string;
  navLabel: string;
  description: string;
  filter: (p: Product) => boolean;
}

export function isKidsOrBaby(p: Product): boolean {
  const title = p.title.toLowerCase();
  const handle = p.handle.toLowerCase();
  const tags = (p.tags || []).map((t) => t.toLowerCase());
  return (
    title.includes('kids') ||
    title.includes('baby') ||
    handle.includes('kids') ||
    handle.includes('baby') ||
    tags.includes('kids') ||
    tags.includes('baby')
  );
}

export const COLLECTIONS: Collection[] = [
  {
    slug: 'all',
    title: 'All Products',
    h1: 'Shop All Official SWPA Merch & Patriotic UK Apparel',
    navLabel: 'Shop All',
    description: 'The full SWPA range — apparel, kids & baby, accessories and car stickers.',
    filter: () => true,
  },
  {
    slug: 'mens',
    title: "Men's",
    h1: "Men's Official SWPA Hoodies, Tees & UK Streetwear",
    navLabel: "Men's",
    description: "Men's and unisex SWPA apparel — Night Patrol hoodies, tees, polos, joggers and stretch cargos.",
    // Men's = men's-cut + unisex adult apparel. Never women's or kids/baby items.
    filter: (p) => !isKidsOrBaby(p) && getCategory(p) !== 'accessories' && getGender(p) !== 'womens',
  },
  {
    slug: 'womens',
    title: "Women's",
    h1: "Women's Official SWPA Hoodies, Tees & Lioness Apparel",
    navLabel: "Women's",
    description: "Women's-fit SWPA apparel — Lioness Edition hoodies, fitted tees, caps and stretch cargo trousers.",
    // Women's = women's-cut adult garments + unisex items explicitly tagged Women's. Never kids/baby items.
    filter: (p) =>
      !isKidsOrBaby(p) &&
      (getGender(p) === 'womens' || (p.tags || []).some((t) => t.toLowerCase() === "women's")),
  },
  {
    slug: 'kids',
    title: 'Kids & Baby',
    h1: 'Kids & Baby Official SWPA Hoodies, Tees & Bodysuits',
    navLabel: 'Kids & Baby',
    description: 'Zero-VAT SWPA hoodies, sweatshirts, t-shirts and organic baby bodysuits for mini patriots.',
    filter: (p) => isKidsOrBaby(p),
  },
  {
    slug: 'tees',
    title: 'Tees & Polos',
    h1: 'Official SWPA Crest T-Shirts & Heavyweight Polo Shirts',
    navLabel: 'Tees & Polos',
    description: 'Crest T-shirts and heavyweight organic polo shirts.',
    filter: (p) => getCategory(p) === 'tees',
  },
  {
    slug: 'hoodies',
    title: 'Hoodies',
    h1: 'Heavyweight Official SWPA Hoodies — UK Tracked Delivery',
    navLabel: 'Hoodies',
    description: 'Heavyweight pullover and full-zip hoodies featuring the SWPA crest.',
    filter: (p) => getCategory(p) === 'hoodies',
  },
  {
    slug: 'bottoms',
    title: 'Joggers & Cargo',
    h1: 'Official SWPA Joggers & Black Stretch Cargo Trousers',
    navLabel: 'Joggers & Cargo',
    description: 'Printed leg joggers, cuffed joggers and stretch cargo trousers featuring the SWPA crest.',
    filter: (p) => getCategory(p) === 'bottoms',
  },
  {
    slug: 'accessories',
    title: 'Accessories',
    h1: 'SWPA Snoods, Car Stickers, Mugs, Caps & Keyrings',
    navLabel: 'Accessories',
    description: 'Pitch-black SWPA snoods, car stickers, keyrings and tote bags.',
    filter: (p) => getCategory(p) === 'accessories',
  },
];

/** Order of links in the main navigation. */
export const NAV_SLUGS = ['mens', 'womens', 'kids', 'tees', 'hoodies', 'bottoms', 'accessories'];

export const ALIASES: Record<string, string> = {
  't-shirts': 'tees',
  't-shirt': 'tees',
  'tee': 'tees',
  'men': 'mens',
  'women': 'womens',
  'baby': 'kids',
  'kids-and-baby': 'kids',
  'joggers': 'bottoms',
  'jogger': 'bottoms',
  'cargo': 'bottoms',
  'cargos': 'bottoms',
  'cargo-trousers': 'bottoms',
};

export function getCollection(slug: string): Collection | undefined {
  const normalized = ALIASES[slug.toLowerCase()] || slug.toLowerCase();
  return COLLECTIONS.find((c) => c.slug === normalized);
}

export function getCollectionProducts(slug: string): Product[] {
  const c = getCollection(slug);
  return c ? PRODUCTS.filter(c.filter) : [];
}

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  tees: 'Tees & Polos',
  hoodies: 'Hoodies',
  bottoms: 'Joggers & Cargo',
  accessories: 'Accessories',
};
