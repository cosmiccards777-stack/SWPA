export interface MatchedReviewProduct {
  handle: string;
  title: string;
  image: string;
  price: string;
}

export interface GoogleReviewItem {
  authorName: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime?: string;
  /** Customer photos paired with this review (local `/images/reviews/...` or proxied Google photo URLs). */
  photos?: string[];
  /** Primary matched product the reviewer purchased (auto-enriched from Inkthreadable orders). */
  productHandle?: string;
  productTitle?: string;
  productImage?: string;
  /** All distinct live SWPA products this verified reviewer ordered. */
  matchedProducts?: MatchedReviewProduct[];
}

export const GOOGLE_REVIEW_URL = 'https://g.page/r/CYj49VVbXsrMEBM/review';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/SWPAMerch/@51.9239239,-2.1728675,17z/data=!4m8!3m7!1s0x450be4fff0270c57:0xccca5e5b55f5f888!8m2!3d51.9239239!4d-2.1728675!9m1!1b1!16s%2Fg%2F11_1zvddst';

/**
 * Verified Google Business Profile reviews snapshot (also used to pair customer photos
 * with live Google Places API reviews, since Google's Places API does not include
 * per-review attached photos inside the `reviews` array).
 *
 * Ordered products & product imagery are auto-matched server-side from live
 * Inkthreadable orders in `/api/reviews/google` without exposing any customer PII.
 */
export const VERIFIED_GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    authorName: 'Deano Burgess',
    authorPhoto:
      'https://lh3.googleusercontent.com/a-/ALV-UjWNBbEFEnpnXkytYCmDFVJjuoKHNQRwLae8q5165jHt6ccZRVxx=w120-h120-p-rp-mo-br100',
    rating: 5,
    text: 'Great quality and fantastic delivery time, very happy with my purchase.',
    relativeTime: 'Dec 2026',
    photos: [],
    productHandle: 'swpa-dover-400-exclusive-hoodie',
    productTitle: 'SWPA Dover 400 Exclusive Hoodie — "We Were There"',
    productImage: '/images/products/dover-400-hoodie-front.webp?v=4',
    matchedProducts: [
      {
        handle: 'swpa-dover-400-exclusive-hoodie',
        title: 'SWPA Dover 400 Exclusive Hoodie — "We Were There"',
        image: '/images/products/dover-400-hoodie-front.webp?v=4',
        price: '44.99',
      },
    ],
  },
  {
    authorName: 'Kev stroud',
    authorPhoto:
      'https://lh3.googleusercontent.com/a-/ALV-UjW66kAsUivGCIDjU458d8rlfQjz7-bqz30BPoWMT8j2GWHXqpU=w120-h120-p-rp-mo-br100',
    rating: 5,
    text: 'Product came quickly and is a high quality',
    relativeTime: 'Dec 2026',
    photos: [],
  },
  {
    authorName: 'Jason Reynolds',
    authorPhoto:
      'https://lh3.googleusercontent.com/a/ACg8ocLArmZzvmZjfaoBbpqEAHkwmiEAlzNMbxY6UsMXgzTIlaCF3pc=w120-h120-p-rp-mo-br100',
    rating: 5,
    text: 'Arrived very fast & I was over the moon with what I purchased.',
    relativeTime: 'Dec 2026',
    photos: [],
    productHandle: 'swpa-snood',
    productTitle: 'SWPA Snood',
    productImage: '/images/products/swpa-snood-black.webp',
    matchedProducts: [
      {
        handle: 'swpa-snood',
        title: 'SWPA Snood',
        image: '/images/products/swpa-snood-black.webp',
        price: '14.99',
      },
    ],
  },
];

export const VERIFIED_GOOGLE_STATS = {
  rating: 5.0,
  userRatingCount: VERIFIED_GOOGLE_REVIEWS.length,
};
