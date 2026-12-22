import { DRAFT_PRODUCT_HANDLES } from '@/lib/store-status';

export interface ProductVariant {
  id: number;
  title: string;
  sku: string | null;
  price: string;
  old_price?: string;
  exact_new_price?: string;
  option1: string | null;
  option2: string | null;
  option3: string | null;
  available: boolean;
  featured_image?: {
    id?: number;
    product_id?: number;
    position?: number;
    created_at?: string;
    updated_at?: string;
    alt?: string | null;
    width?: number;
    height?: number;
    src: string;
    variant_ids?: number[];
    [key: string]: any;
  } | null;
  [key: string]: any;
}

export interface ProductImage {
  id: number;
  src: string;
  alt?: string | null;
  width?: number;
  height?: number;
  [key: string]: any;
}

export interface ProductOption {
  name: string;
  position: number;
  values: string[];
  [key: string]: any;
}

export interface Product {
  id: number;
  title: string;
  handle: string;
  body_html: string;
  vendor: string;
  product_type: string;
  tags: string[];
  variants: ProductVariant[];
  images: ProductImage[];
  options: ProductOption[];
  featuredImage: string;
  startingPrice: string;
  [key: string]: any;
}

/**
 * All 20 products active â€” exact DTF / Left Leg / Front Right Leg API titles confirmed directly by Inkthreadable Support.
 */
export const PAUSED_HANDLES = new Set<string>([]);

export const CATEGORIES = [
  'All',
  'T-Shirts',
  'Hoodies',
  'Cargo Trousers',
  'Joggers',
  'Accessories'
];

const ALL_PRODUCTS: Product[] = [
  {
    "id": 15980001000030,
    "title": "SWPA Dover 400 Exclusive Hoodie â€” \"We Were There\"",
    "handle": "swpa-dover-400-exclusive-hoodie",
    "body_html": "<p><strong>STRICTLY ATTENDEE-ONLY EXCLUSIVE RELEASE (05.09.26).</strong> This limited-edition commemorative hoodie is ONLY available to those who were physically there at Dover 400 and received the private attendee access code.</p><ul><li><strong>2-Sided Custom Print:</strong> Small Dover 400 crest on left chest and oversized full-dimension Dover 400 graphic across the back</li><li>Heavyweight 280gsm 80% ringspun cotton / 20% polyester</li><li>Double fabric hood with self-colour drawcords &amp; kangaroo pouch pocket</li><li>Requires private attendee code to unlock checkout</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Exclusive",
      "Dover 400",
      "Limited Edition",
      "SWPA"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 8720003001,
        "product_id": 15980001000030,
        "position": 1,
        "alt": "SWPA Dover 400 Exclusive Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/dover-400-hoodie-front.webp?v=4"
      },
      {
        "id": 8720003002,
        "product_id": 15980001000030,
        "position": 2,
        "alt": "SWPA Dover 400 Exclusive Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/dover-400-hoodie-back.webp?v=3"
      }
    ],
    "variants": [
      {
        "id": 610003001,
        "product_id": 15980001000030,
        "title": "X-Small",
        "option1": "X-Small",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-XS",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003002,
        "product_id": 15980001000030,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-S",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003003,
        "product_id": 15980001000030,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-M",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003004,
        "product_id": 15980001000030,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-L",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003005,
        "product_id": 15980001000030,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003006,
        "product_id": 15980001000030,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003007,
        "product_id": 15980001000030,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003008,
        "product_id": 15980001000030,
        "title": "4X-Large",
        "option1": "4X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      },
      {
        "id": 610003009,
        "product_id": 15980001000030,
        "title": "5X-Large",
        "option1": "5X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720003001,
          "product_id": 15980001000030,
          "position": 1,
          "alt": "SWPA Dover 400 Exclusive Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/dover-400-hoodie-front.webp?v=4"
        }
      }
    ],
    "featuredImage": "/images/products/dover-400-hoodie-front.webp?v=4",
    "startingPrice": "44.99"
  },
  {
    "id": 15980001000040,
    "title": "Defund The BBC Hoodie",
    "handle": "defund-bbc-hoodie",
    "body_html": "<p><strong>Heavyweight 2-Sided Statement Hoodie.</strong> Features bold distressed &ldquo;DEFUND THE BBC&rdquo; typography with crimson strikethrough printed on the left chest and oversized across the back.</p><ul><li><strong>2-Sided Custom Print:</strong> Left chest graphic + oversized full-width back print</li><li>Heavyweight 280gsm 80% ringspun cotton / 20% polyester</li><li>Double fabric hood with self-colour drawcords &amp; front kangaroo pouch pocket</li><li>Soft cotton-faced fabric with twin-needle stitching</li></ul><p><small>Independent commentary apparel â€” not affiliated with or endorsed by the BBC.</small></p>",
    "vendor": "Independent",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 8720004001,
        "product_id": 15980001000040,
        "position": 1,
        "alt": "Defund The BBC Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/defund-bbc-hoodie-front.webp?v=2"
      },
      {
        "id": 8720004002,
        "product_id": 15980001000040,
        "position": 2,
        "alt": "Defund The BBC Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/defund-bbc-hoodie-back.webp?v=2"
      }
    ],
    "variants": [
      { "id": 610004001, "product_id": 15980001000040, "title": "X-Small", "option1": "X-Small", "option2": null, "option3": null, "sku": "JH001-DBL-XS", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004002, "product_id": 15980001000040, "title": "Small", "option1": "Small", "option2": null, "option3": null, "sku": "JH001-DBL-S", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004003, "product_id": 15980001000040, "title": "Medium", "option1": "Medium", "option2": null, "option3": null, "sku": "JH001-DBL-M", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004004, "product_id": 15980001000040, "title": "Large", "option1": "Large", "option2": null, "option3": null, "sku": "JH001-DBL-L", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004005, "product_id": 15980001000040, "title": "X-Large", "option1": "X-Large", "option2": null, "option3": null, "sku": "JH001-DBL-XL", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004006, "product_id": 15980001000040, "title": "2X-Large", "option1": "2X-Large", "option2": null, "option3": null, "sku": "JH001-DBL-2XL", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004007, "product_id": 15980001000040, "title": "3X-Large", "option1": "3X-Large", "option2": null, "option3": null, "sku": "JH001-DBL-3XL", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004008, "product_id": 15980001000040, "title": "4X-Large", "option1": "4X-Large", "option2": null, "option3": null, "sku": "JH001-DBL-4XL", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } },
      { "id": 610004009, "product_id": 15980001000040, "title": "5X-Large", "option1": "5X-Large", "option2": null, "option3": null, "sku": "JH001-DBL-5XL", "price": "39.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004001, "product_id": 15980001000040, "position": 1, "alt": "Defund The BBC Hoodie Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-hoodie-front.webp?v=2" } }
    ],
    "featuredImage": "/images/products/defund-bbc-hoodie-front.webp?v=2",
    "startingPrice": "39.99"
  },
  {
    "id": 15980001000041,
    "title": "Defund The BBC Classic T-Shirt",
    "handle": "defund-bbc-t-shirt",
    "body_html": "<p><strong>Premium 2-Sided Ringspun Cotton T-Shirt.</strong> Features bold distressed &ldquo;DEFUND THE BBC&rdquo; typography with crimson strikethrough printed on the left chest and oversized across the back.</p><ul><li><strong>2-Sided Custom Print:</strong> Left chest graphic + oversized full-width back print</li><li>100% ringspun combed organic cotton (180gsm)</li><li>Classic crew neck fit with taped neck and shoulders</li><li>Soft-touch breathable finish</li></ul><p><small>Independent commentary apparel â€” not affiliated with or endorsed by the BBC.</small></p>",
    "vendor": "Independent",
    "product_type": "T-Shirts",
    "tags": [
      "T-Shirt",
      "Tees",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 8720004101,
        "product_id": 15980001000041,
        "position": 1,
        "alt": "Defund The BBC Classic T-Shirt Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/defund-bbc-t-shirt-front.webp?v=2"
      },
      {
        "id": 8720004102,
        "product_id": 15980001000041,
        "position": 2,
        "alt": "Defund The BBC Classic T-Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/defund-bbc-t-shirt-back.webp?v=2"
      }
    ],
    "variants": [
      { "id": 610004101, "product_id": 15980001000041, "title": "Small", "option1": "Small", "option2": null, "option3": null, "sku": "STTU964-BLK-S", "price": "21.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004101, "product_id": 15980001000041, "position": 1, "alt": "Defund The BBC Classic T-Shirt Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-t-shirt-front.webp?v=2" } },
      { "id": 610004102, "product_id": 15980001000041, "title": "Medium", "option1": "Medium", "option2": null, "option3": null, "sku": "STTU964-BLK-M", "price": "21.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004101, "product_id": 15980001000041, "position": 1, "alt": "Defund The BBC Classic T-Shirt Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-t-shirt-front.webp?v=2" } },
      { "id": 610004103, "product_id": 15980001000041, "title": "Large", "option1": "Large", "option2": null, "option3": null, "sku": "STTU964-BLK-L", "price": "21.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004101, "product_id": 15980001000041, "position": 1, "alt": "Defund The BBC Classic T-Shirt Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-t-shirt-front.webp?v=2" } },
      { "id": 610004104, "product_id": 15980001000041, "title": "X-Large", "option1": "X-Large", "option2": null, "option3": null, "sku": "STTU964-BLK-XL", "price": "21.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004101, "product_id": 15980001000041, "position": 1, "alt": "Defund The BBC Classic T-Shirt Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-t-shirt-front.webp?v=2" } },
      { "id": 610004105, "product_id": 15980001000041, "title": "2X-Large", "option1": "2X-Large", "option2": null, "option3": null, "sku": "STTU964-BLK-2XL", "price": "21.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004101, "product_id": 15980001000041, "position": 1, "alt": "Defund The BBC Classic T-Shirt Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-t-shirt-front.webp?v=2" } },
      { "id": 610004106, "product_id": 15980001000041, "title": "3X-Large", "option1": "3X-Large", "option2": null, "option3": null, "sku": "STTU964-BLK-3XL", "price": "21.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004101, "product_id": 15980001000041, "position": 1, "alt": "Defund The BBC Classic T-Shirt Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-t-shirt-front.webp?v=2" } }
    ],
    "featuredImage": "/images/products/defund-bbc-t-shirt-front.webp?v=2",
    "startingPrice": "21.99"
  },
  {
    "id": 15980001000042,
    "title": "Defund The BBC Surf Cap",
    "handle": "defund-bbc-cap",
    "body_html": "<p><strong>Structured 5-Panel DTF Printed Cap.</strong> Features crisp, durable Direct-to-Film (DTF) printed &ldquo;DEFUND THE BBC&rdquo; distressed typography with crimson strikethrough across the front crown.</p><ul><li>High-definition DTF front print (crisp detail &amp; fast UK dispatch â€” not embroidered)</li><li>100% cotton mid-weight structured 5-panel surf cap</li><li>Curved peak with tonal stitched eyelets</li><li>Adjustable snapback / strap closure â€” One Size Fits Most</li></ul><p><small>Independent commentary apparel â€” not affiliated with or endorsed by the BBC.</small></p>",
    "vendor": "Independent",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Cap",
      "Hat",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "One Size"
        ]
      }
    ],
    "images": [
      {
        "id": 8720004201,
        "product_id": 15980001000042,
        "position": 1,
        "alt": "Defund The BBC Black Surf Cap",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/defund-bbc-cap-black.webp?v=2"
      }
    ],
    "variants": [
      { "id": 610004201, "product_id": 15980001000042, "title": "One Size", "option1": "One Size", "option2": null, "option3": null, "sku": "AS-1114-BLK", "price": "24.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004201, "product_id": 15980001000042, "position": 1, "alt": "Defund The BBC Black Surf Cap", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-cap-black.webp?v=2" } }
    ],
    "featuredImage": "/images/products/defund-bbc-cap-black.webp?v=2",
    "startingPrice": "24.99"
  },
  {
    "id": 15980001000043,
    "title": "Defund The BBC 11oz Ceramic Mug",
    "handle": "defund-bbc-mug",
    "body_html": "<p><strong>Heavyweight 11oz Gloss Ceramic Mug.</strong> Full-bleed pitch-black wraparound print featuring bold distressed &ldquo;DEFUND THE BBC&rdquo; typography with crimson strikethrough on both sides.</p><ul><li>11oz (325ml) high-gloss ceramic with crisp white interior &amp; handle</li><li>Double-sided full-colour dye-sublimation black wrap (visible for left &amp; right-handed drinkers)</li><li>Dishwasher and microwave safe</li><li>Dispatched in smash-proof protective packaging</li></ul><p><small>Independent commentary merchandise â€” not affiliated with or endorsed by the BBC.</small></p>",
    "vendor": "Independent",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Mug",
      "Gift",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "11oz"
        ]
      }
    ],
    "images": [
      {
        "id": 8720004301,
        "product_id": 15980001000043,
        "position": 1,
        "alt": "Defund The BBC 11oz Ceramic Mug",
        "width": 1200,
        "height": 1200,
        "src": "/images/products/defund-bbc-mug.webp?v=2"
      }
    ],
    "variants": [
      { "id": 610004301, "product_id": 15980001000043, "title": "11oz", "option1": "11oz", "option2": null, "option3": null, "sku": "MUG-CER-WHI", "price": "12.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004301, "product_id": 15980001000043, "position": 1, "alt": "Defund The BBC 11oz Ceramic Mug", "width": 1200, "height": 1200, "src": "/images/products/defund-bbc-mug.webp?v=2" } }
    ],
    "featuredImage": "/images/products/defund-bbc-mug.webp?v=2",
    "startingPrice": "12.99"
  },
  {
    "id": 15980001000044,
    "title": "Defund The BBC Heavyweight Joggers",
    "handle": "defund-bbc-leg-joggers",
    "body_html": "<p><strong>Heavyweight 280gsm Straight-Leg Statement Joggers.</strong> Unisex men&rsquo;s &amp; women&rsquo;s fit featuring bold distressed &ldquo;DEFUND THE BBC&rdquo; typography with crimson strikethrough printed on the upper front right leg.</p><ul><li>Crisp DTF upper right thigh print (no embroidery delays)</li><li>Heavyweight 280gsm soft cotton-faced fleece</li><li>Elasticated waistband with inner drawcord &amp; side entry pockets</li><li>Straight hem leg opening — unisex fit for men &amp; women</li></ul><p><small>Independent commentary apparel — not affiliated with or endorsed by the BBC.</small></p>",
    "vendor": "Independent",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Bottoms",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 8720004401,
        "product_id": 15980001000044,
        "position": 1,
        "alt": "Defund The BBC Heavyweight Joggers Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/defund-bbc-leg-joggers.webp"
      }
    ],
    "variants": [
      { "id": 610004401, "product_id": 15980001000044, "title": "Small", "option1": "Small", "option2": null, "option3": null, "sku": "JH128-DBL-S", "price": "35.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004401, "product_id": 15980001000044, "position": 1, "alt": "Defund The BBC Heavyweight Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-leg-joggers.webp" } },
      { "id": 610004402, "product_id": 15980001000044, "title": "Medium", "option1": "Medium", "option2": null, "option3": null, "sku": "JH128-DBL-M", "price": "35.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004401, "product_id": 15980001000044, "position": 1, "alt": "Defund The BBC Heavyweight Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-leg-joggers.webp" } },
      { "id": 610004403, "product_id": 15980001000044, "title": "Large", "option1": "Large", "option2": null, "option3": null, "sku": "JH128-DBL-L", "price": "35.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004401, "product_id": 15980001000044, "position": 1, "alt": "Defund The BBC Heavyweight Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-leg-joggers.webp" } },
      { "id": 610004404, "product_id": 15980001000044, "title": "X-Large", "option1": "X-Large", "option2": null, "option3": null, "sku": "JH128-DBL-XL", "price": "35.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004401, "product_id": 15980001000044, "position": 1, "alt": "Defund The BBC Heavyweight Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-leg-joggers.webp" } },
      { "id": 610004405, "product_id": 15980001000044, "title": "2X-Large", "option1": "2X-Large", "option2": null, "option3": null, "sku": "JH128-DBL-2XL", "price": "35.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004401, "product_id": 15980001000044, "position": 1, "alt": "Defund The BBC Heavyweight Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-leg-joggers.webp" } },
      { "id": 610004406, "product_id": 15980001000044, "title": "3X-Large", "option1": "3X-Large", "option2": null, "option3": null, "sku": "JH128-DBL-3XL", "price": "35.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004401, "product_id": 15980001000044, "position": 1, "alt": "Defund The BBC Heavyweight Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-leg-joggers.webp" } }
    ],
    "featuredImage": "/images/products/defund-bbc-leg-joggers.webp",
    "startingPrice": "35.99"
  },
  {
    "id": 15980001000045,
    "title": "Defund The BBC Premium Cuffed Joggers",
    "handle": "defund-bbc-cuffed-joggers",
    "body_html": "<p><strong>Premium 300gsm Organic Cotton Cuffed Joggers.</strong> Unisex men&rsquo;s &amp; women&rsquo;s tapered fit with elasticated ankle cuffs and bold distressed &ldquo;DEFUND THE BBC&rdquo; typography with crimson strikethrough printed on the upper front right leg.</p><ul><li>High-definition upper right thigh print (fast UK dispatch)</li><li>Heavyweight 300gsm brushed organic cotton fleece</li><li>Elasticated ribbed ankle cuffs &amp; metal-tipped drawstrings</li><li>Deep side pockets &amp; back pocket — unisex fit for men &amp; women</li></ul><p><small>Independent commentary apparel — not affiliated with or endorsed by the BBC.</small></p>",
    "vendor": "Independent",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Cuffed Joggers",
      "Bottoms",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 8720004501,
        "product_id": 15980001000045,
        "position": 1,
        "alt": "Defund The BBC Premium Cuffed Joggers Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/defund-bbc-cuffed-joggers.webp"
      }
    ],
    "variants": [
      { "id": 610004501, "product_id": 15980001000045, "title": "Small", "option1": "Small", "option2": null, "option3": null, "sku": "STBU185-BLK-S", "price": "44.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004501, "product_id": 15980001000045, "position": 1, "alt": "Defund The BBC Premium Cuffed Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-cuffed-joggers.webp" } },
      { "id": 610004502, "product_id": 15980001000045, "title": "Medium", "option1": "Medium", "option2": null, "option3": null, "sku": "STBU185-BLK-M", "price": "44.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004501, "product_id": 15980001000045, "position": 1, "alt": "Defund The BBC Premium Cuffed Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-cuffed-joggers.webp" } },
      { "id": 610004503, "product_id": 15980001000045, "title": "Large", "option1": "Large", "option2": null, "option3": null, "sku": "STBU185-BLK-L", "price": "44.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004501, "product_id": 15980001000045, "position": 1, "alt": "Defund The BBC Premium Cuffed Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-cuffed-joggers.webp" } },
      { "id": 610004504, "product_id": 15980001000045, "title": "X-Large", "option1": "X-Large", "option2": null, "option3": null, "sku": "STBU185-BLK-XL", "price": "44.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004501, "product_id": 15980001000045, "position": 1, "alt": "Defund The BBC Premium Cuffed Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-cuffed-joggers.webp" } },
      { "id": 610004505, "product_id": 15980001000045, "title": "2X-Large", "option1": "2X-Large", "option2": null, "option3": null, "sku": "STBU185-BLK-2XL", "price": "44.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004501, "product_id": 15980001000045, "position": 1, "alt": "Defund The BBC Premium Cuffed Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-cuffed-joggers.webp" } },
      { "id": 610004506, "product_id": 15980001000045, "title": "3X-Large", "option1": "3X-Large", "option2": null, "option3": null, "sku": "STBU185-BLK-3XL", "price": "44.99", "requires_shipping": true, "taxable": true, "available": true, "featured_image": { "id": 8720004501, "product_id": 15980001000045, "position": 1, "alt": "Defund The BBC Premium Cuffed Joggers Front", "width": 1024, "height": 1200, "src": "/images/products/defund-bbc-cuffed-joggers.webp" } }
    ],
    "featuredImage": "/images/products/defund-bbc-cuffed-joggers.webp",
    "startingPrice": "44.99"
  },
  {
    "id": 15980001000051,
    "title": "Back English Farmers Heavyweight Hoodie",
    "handle": "back-english-farmers-hoodie",
    "body_html": "<p><strong>Heavyweight 2-Sided Statement Hoodie.</strong> Features bold St George&rsquo;s red &amp; white &ldquo;BACK ENGLISH FARMERS&rdquo; heritage tractor &amp; shield artwork printed on the left chest and oversized across the back.</p><ul><li><strong>2-Sided Custom Print:</strong> Left chest graphic + oversized full-width back print</li><li>Heavyweight 280gsm 80% ringspun cotton / 20% polyester</li><li>Double fabric hood with self-colour drawcords &amp; front kangaroo pouch pocket</li><li>Soft cotton-faced fabric with twin-needle stitching &mdash; unisex men&rsquo;s &amp; women&rsquo;s fit</li></ul>",
    "vendor": "Independent",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000501,
        "product_id": 15980001000051,
        "position": 1,
        "alt": "Back English Farmers Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/back-english-farmers-hoodie-front.webp"
      },
      {
        "id": 159800010000502,
        "product_id": 15980001000051,
        "position": 2,
        "alt": "Back English Farmers Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/back-english-farmers-hoodie-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610050001,
        "product_id": 15980001000051,
        "title": "X-Small",
        "option1": "X-Small",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-XS",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050002,
        "product_id": 15980001000051,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-S",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050003,
        "product_id": 15980001000051,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-M",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050004,
        "product_id": 15980001000051,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-L",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050005,
        "product_id": 15980001000051,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050006,
        "product_id": 15980001000051,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050007,
        "product_id": 15980001000051,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050008,
        "product_id": 15980001000051,
        "title": "4X-Large",
        "option1": "4X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      },
      {
        "id": 610050009,
        "product_id": 15980001000051,
        "title": "5X-Large",
        "option1": "5X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000501,
          "product_id": 15980001000051,
          "position": 1,
          "alt": "Back English Farmers Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-hoodie-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/back-english-farmers-hoodie-front.webp",
    "startingPrice": "39.99"
  },
  {
    "id": 15980001000052,
    "title": "Back English Farmers Classic T-Shirt",
    "handle": "back-english-farmers-t-shirt",
    "body_html": "<p><strong>Premium 2-Sided Ringspun Cotton T-Shirt.</strong> Features bold St George&rsquo;s red &amp; white &ldquo;BACK ENGLISH FARMERS&rdquo; heritage tractor &amp; shield artwork printed on the left chest and oversized across the back.</p><ul><li><strong>2-Sided Custom Print:</strong> Left chest graphic + oversized full-width back print</li><li>100% ringspun combed organic cotton (180gsm)</li><li>Classic crew neck fit with taped neck and shoulders</li><li>Soft-touch breathable finish &mdash; unisex men&rsquo;s &amp; women&rsquo;s fit</li></ul>",
    "vendor": "Independent",
    "product_type": "T-Shirts",
    "tags": [
      "T-Shirt",
      "Tees",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000503,
        "product_id": 15980001000052,
        "position": 1,
        "alt": "Back English Farmers T-Shirt Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/back-english-farmers-t-shirt-front.webp"
      },
      {
        "id": 159800010000504,
        "product_id": 15980001000052,
        "position": 2,
        "alt": "Back English Farmers T-Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/back-english-farmers-t-shirt-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610050101,
        "product_id": 15980001000052,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-S",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000503,
          "product_id": 15980001000052,
          "position": 1,
          "alt": "Back English Farmers T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-t-shirt-front.webp"
        }
      },
      {
        "id": 610050102,
        "product_id": 15980001000052,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-M",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000503,
          "product_id": 15980001000052,
          "position": 1,
          "alt": "Back English Farmers T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-t-shirt-front.webp"
        }
      },
      {
        "id": 610050103,
        "product_id": 15980001000052,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-L",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000503,
          "product_id": 15980001000052,
          "position": 1,
          "alt": "Back English Farmers T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-t-shirt-front.webp"
        }
      },
      {
        "id": 610050104,
        "product_id": 15980001000052,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000503,
          "product_id": 15980001000052,
          "position": 1,
          "alt": "Back English Farmers T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-t-shirt-front.webp"
        }
      },
      {
        "id": 610050105,
        "product_id": 15980001000052,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-2XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000503,
          "product_id": 15980001000052,
          "position": 1,
          "alt": "Back English Farmers T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-t-shirt-front.webp"
        }
      },
      {
        "id": 610050106,
        "product_id": 15980001000052,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-3XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000503,
          "product_id": 15980001000052,
          "position": 1,
          "alt": "Back English Farmers T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-t-shirt-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/back-english-farmers-t-shirt-front.webp",
    "startingPrice": "21.99"
  },
  {
    "id": 15980001000053,
    "title": "Back English Farmers Classic Surf Cap",
    "handle": "back-english-farmers-cap",
    "body_html": "<p><strong>Structured 5-Panel DTF Printed Cap.</strong> Features crisp, durable Direct-to-Film (DTF) printed St George&rsquo;s red &amp; white &ldquo;BACK ENGLISH FARMERS&rdquo; heritage tractor &amp; shield artwork across the front crown.</p><ul><li>High-definition DTF front print (crisp detail &amp; fast UK dispatch &mdash; not embroidered)</li><li>100% cotton mid-weight structured 5-panel surf cap</li><li>Curved peak with tonal stitched eyelets</li><li>Adjustable strap closure &mdash; One Size Fits Most</li></ul>",
    "vendor": "Independent",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Cap",
      "Hat",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "One Size"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000505,
        "product_id": 15980001000053,
        "position": 1,
        "alt": "Back English Farmers Black Surf Cap",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/back-english-farmers-cap-black.webp"
      }
    ],
    "variants": [
      {
        "id": 610050201,
        "product_id": 15980001000053,
        "title": "One Size",
        "option1": "One Size",
        "option2": null,
        "option3": null,
        "sku": "AS-1114-BLK",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000505,
          "product_id": 15980001000053,
          "position": 1,
          "alt": "Back English Farmers Black Surf Cap",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-cap-black.webp"
        }
      }
    ],
    "featuredImage": "/images/products/back-english-farmers-cap-black.webp",
    "startingPrice": "24.99"
  },
  {
    "id": 15980001000054,
    "title": "Back English Farmers 11oz Ceramic Mug",
    "handle": "back-english-farmers-mug",
    "body_html": "<p><strong>Heavyweight 11oz Gloss Ceramic Mug.</strong> Full-bleed pitch-black wraparound print featuring bold St George&rsquo;s red &amp; white &ldquo;BACK ENGLISH FARMERS&rdquo; heritage tractor &amp; shield artwork on both sides.</p><ul><li>11oz (325ml) high-gloss ceramic with crisp white interior &amp; handle</li><li>Double-sided full-colour dye-sublimation black wrap (visible for left &amp; right-handed drinkers)</li><li>Dishwasher and microwave safe</li><li>Dispatched in smash-proof protective packaging</li></ul>",
    "vendor": "Independent",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Mug",
      "Gift",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "11oz"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000506,
        "product_id": 15980001000054,
        "position": 1,
        "alt": "Back English Farmers 11oz Ceramic Mug",
        "width": 1200,
        "height": 1200,
        "src": "/images/products/back-english-farmers-mug.webp"
      }
    ],
    "variants": [
      {
        "id": 610050301,
        "product_id": 15980001000054,
        "title": "11oz",
        "option1": "11oz",
        "option2": null,
        "option3": null,
        "sku": "MUG-CER-WHI",
        "price": "12.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000506,
          "product_id": 15980001000054,
          "position": 1,
          "alt": "Back English Farmers 11oz Ceramic Mug",
          "width": 1200,
          "height": 1200,
          "src": "/images/products/back-english-farmers-mug.webp"
        }
      }
    ],
    "featuredImage": "/images/products/back-english-farmers-mug.webp",
    "startingPrice": "12.99"
  },
  {
    "id": 15980001000055,
    "title": "Back English Farmers Heavyweight Joggers",
    "handle": "back-english-farmers-leg-joggers",
    "body_html": "<p><strong>Heavyweight 280gsm Straight-Leg Statement Joggers.</strong> Unisex men&rsquo;s &amp; women&rsquo;s fit featuring bold St George&rsquo;s red &amp; white &ldquo;BACK ENGLISH FARMERS&rdquo; heritage tractor &amp; shield artwork printed on the upper front right leg.</p><ul><li>Crisp DTF upper right thigh print (no embroidery delays)</li><li>Heavyweight 280gsm soft cotton-faced fleece</li><li>Elasticated waistband with inner drawcord &amp; side entry pockets</li><li>Straight hem leg opening &mdash; unisex fit for men &amp; women</li></ul>",
    "vendor": "Independent",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Bottoms",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000507,
        "product_id": 15980001000055,
        "position": 1,
        "alt": "Back English Farmers Heavyweight Joggers",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/back-english-farmers-leg-joggers.webp"
      }
    ],
    "variants": [
      {
        "id": 610050401,
        "product_id": 15980001000055,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-S",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000507,
          "product_id": 15980001000055,
          "position": 1,
          "alt": "Back English Farmers Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-leg-joggers.webp"
        }
      },
      {
        "id": 610050402,
        "product_id": 15980001000055,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-M",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000507,
          "product_id": 15980001000055,
          "position": 1,
          "alt": "Back English Farmers Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-leg-joggers.webp"
        }
      },
      {
        "id": 610050403,
        "product_id": 15980001000055,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-L",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000507,
          "product_id": 15980001000055,
          "position": 1,
          "alt": "Back English Farmers Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-leg-joggers.webp"
        }
      },
      {
        "id": 610050404,
        "product_id": 15980001000055,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000507,
          "product_id": 15980001000055,
          "position": 1,
          "alt": "Back English Farmers Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-leg-joggers.webp"
        }
      },
      {
        "id": 610050405,
        "product_id": 15980001000055,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-2XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000507,
          "product_id": 15980001000055,
          "position": 1,
          "alt": "Back English Farmers Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-leg-joggers.webp"
        }
      },
      {
        "id": 610050406,
        "product_id": 15980001000055,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-3XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000507,
          "product_id": 15980001000055,
          "position": 1,
          "alt": "Back English Farmers Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-leg-joggers.webp"
        }
      }
    ],
    "featuredImage": "/images/products/back-english-farmers-leg-joggers.webp",
    "startingPrice": "35.99"
  },
  {
    "id": 15980001000056,
    "title": "Back English Farmers Premium Cuffed Joggers",
    "handle": "back-english-farmers-cuffed-joggers",
    "body_html": "<p><strong>Premium 300gsm Organic Cotton Cuffed Joggers.</strong> Unisex men&rsquo;s &amp; women&rsquo;s tapered fit with elasticated ankle cuffs and bold St George&rsquo;s red &amp; white &ldquo;BACK ENGLISH FARMERS&rdquo; heritage tractor &amp; shield artwork printed on the upper front right leg.</p><ul><li>High-definition upper right thigh print (fast UK dispatch)</li><li>Heavyweight 300gsm brushed organic cotton fleece</li><li>Elasticated ribbed ankle cuffs &amp; metal-tipped drawstrings</li><li>Deep side pockets &amp; back pocket &mdash; unisex fit for men &amp; women</li></ul>",
    "vendor": "Independent",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Cuffed Joggers",
      "Bottoms",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000508,
        "product_id": 15980001000056,
        "position": 1,
        "alt": "Back English Farmers Premium Cuffed Joggers",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/back-english-farmers-cuffed-joggers.webp"
      }
    ],
    "variants": [
      {
        "id": 610050501,
        "product_id": 15980001000056,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-S",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000508,
          "product_id": 15980001000056,
          "position": 1,
          "alt": "Back English Farmers Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-cuffed-joggers.webp"
        }
      },
      {
        "id": 610050502,
        "product_id": 15980001000056,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-M",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000508,
          "product_id": 15980001000056,
          "position": 1,
          "alt": "Back English Farmers Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-cuffed-joggers.webp"
        }
      },
      {
        "id": 610050503,
        "product_id": 15980001000056,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-L",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000508,
          "product_id": 15980001000056,
          "position": 1,
          "alt": "Back English Farmers Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-cuffed-joggers.webp"
        }
      },
      {
        "id": 610050504,
        "product_id": 15980001000056,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000508,
          "product_id": 15980001000056,
          "position": 1,
          "alt": "Back English Farmers Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-cuffed-joggers.webp"
        }
      },
      {
        "id": 610050505,
        "product_id": 15980001000056,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-2XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000508,
          "product_id": 15980001000056,
          "position": 1,
          "alt": "Back English Farmers Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-cuffed-joggers.webp"
        }
      },
      {
        "id": 610050506,
        "product_id": 15980001000056,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-3XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000508,
          "product_id": 15980001000056,
          "position": 1,
          "alt": "Back English Farmers Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/back-english-farmers-cuffed-joggers.webp"
        }
      }
    ],
    "featuredImage": "/images/products/back-english-farmers-cuffed-joggers.webp",
    "startingPrice": "44.99"
  },
  {
    "id": 15980001000061,
    "title": "Free Speech Is Not A Crime Heavyweight Hoodie",
    "handle": "free-speech-hoodie",
    "body_html": "<p><strong>Heavyweight 2-Sided Statement Hoodie.</strong> Features bold St George&rsquo;s red &amp; white &ldquo;FREE SPEECH IS NOT A CRIME&rdquo; statement graphic printed on the left chest and oversized across the back.</p><ul><li><strong>2-Sided Custom Print:</strong> Left chest graphic + oversized full-width back print</li><li>Heavyweight 280gsm 80% ringspun cotton / 20% polyester</li><li>Double fabric hood with self-colour drawcords &amp; front kangaroo pouch pocket</li><li>Soft cotton-faced fabric with twin-needle stitching &mdash; unisex men&rsquo;s &amp; women&rsquo;s fit</li></ul>",
    "vendor": "Independent",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000601,
        "product_id": 15980001000061,
        "position": 1,
        "alt": "Free Speech Is Not A Crime Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/free-speech-hoodie-front.webp"
      },
      {
        "id": 159800010000602,
        "product_id": 15980001000061,
        "position": 2,
        "alt": "Free Speech Is Not A Crime Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/free-speech-hoodie-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610060001,
        "product_id": 15980001000061,
        "title": "X-Small",
        "option1": "X-Small",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-XS",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060002,
        "product_id": 15980001000061,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-S",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060003,
        "product_id": 15980001000061,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-M",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060004,
        "product_id": 15980001000061,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-L",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060005,
        "product_id": 15980001000061,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060006,
        "product_id": 15980001000061,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060007,
        "product_id": 15980001000061,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060008,
        "product_id": 15980001000061,
        "title": "4X-Large",
        "option1": "4X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      },
      {
        "id": 610060009,
        "product_id": 15980001000061,
        "title": "5X-Large",
        "option1": "5X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000601,
          "product_id": 15980001000061,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-hoodie-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/free-speech-hoodie-front.webp",
    "startingPrice": "39.99"
  },
  {
    "id": 15980001000062,
    "title": "Free Speech Is Not A Crime Classic T-Shirt",
    "handle": "free-speech-t-shirt",
    "body_html": "<p><strong>Premium 2-Sided Ringspun Cotton T-Shirt.</strong> Features bold St George&rsquo;s red &amp; white &ldquo;FREE SPEECH IS NOT A CRIME&rdquo; statement graphic printed on the left chest and oversized across the back.</p><ul><li><strong>2-Sided Custom Print:</strong> Left chest graphic + oversized full-width back print</li><li>100% ringspun combed organic cotton (180gsm)</li><li>Classic crew neck fit with taped neck and shoulders</li><li>Soft-touch breathable finish &mdash; unisex men&rsquo;s &amp; women&rsquo;s fit</li></ul>",
    "vendor": "Independent",
    "product_type": "T-Shirts",
    "tags": [
      "T-Shirt",
      "Tees",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000603,
        "product_id": 15980001000062,
        "position": 1,
        "alt": "Free Speech Is Not A Crime T-Shirt Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/free-speech-t-shirt-front.webp"
      },
      {
        "id": 159800010000604,
        "product_id": 15980001000062,
        "position": 2,
        "alt": "Free Speech Is Not A Crime T-Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/free-speech-t-shirt-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610060101,
        "product_id": 15980001000062,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-S",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000603,
          "product_id": 15980001000062,
          "position": 1,
          "alt": "Free Speech Is Not A Crime T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-t-shirt-front.webp"
        }
      },
      {
        "id": 610060102,
        "product_id": 15980001000062,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-M",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000603,
          "product_id": 15980001000062,
          "position": 1,
          "alt": "Free Speech Is Not A Crime T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-t-shirt-front.webp"
        }
      },
      {
        "id": 610060103,
        "product_id": 15980001000062,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-L",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000603,
          "product_id": 15980001000062,
          "position": 1,
          "alt": "Free Speech Is Not A Crime T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-t-shirt-front.webp"
        }
      },
      {
        "id": 610060104,
        "product_id": 15980001000062,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000603,
          "product_id": 15980001000062,
          "position": 1,
          "alt": "Free Speech Is Not A Crime T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-t-shirt-front.webp"
        }
      },
      {
        "id": 610060105,
        "product_id": 15980001000062,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-2XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000603,
          "product_id": 15980001000062,
          "position": 1,
          "alt": "Free Speech Is Not A Crime T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-t-shirt-front.webp"
        }
      },
      {
        "id": 610060106,
        "product_id": 15980001000062,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-3XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000603,
          "product_id": 15980001000062,
          "position": 1,
          "alt": "Free Speech Is Not A Crime T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-t-shirt-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/free-speech-t-shirt-front.webp",
    "startingPrice": "21.99"
  },
  {
    "id": 15980001000063,
    "title": "Free Speech Is Not A Crime Classic Surf Cap",
    "handle": "free-speech-cap",
    "body_html": "<p><strong>Structured 5-Panel DTF Printed Cap.</strong> Features crisp, durable Direct-to-Film (DTF) printed St George&rsquo;s red &amp; white &ldquo;FREE SPEECH IS NOT A CRIME&rdquo; statement graphic across the front crown.</p><ul><li>High-definition DTF front print (crisp detail &amp; fast UK dispatch &mdash; not embroidered)</li><li>100% cotton mid-weight structured 5-panel surf cap</li><li>Curved peak with tonal stitched eyelets</li><li>Adjustable strap closure &mdash; One Size Fits Most</li></ul>",
    "vendor": "Independent",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Cap",
      "Hat",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "One Size"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000605,
        "product_id": 15980001000063,
        "position": 1,
        "alt": "Free Speech Is Not A Crime Black Surf Cap",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/free-speech-cap-black.webp"
      }
    ],
    "variants": [
      {
        "id": 610060201,
        "product_id": 15980001000063,
        "title": "One Size",
        "option1": "One Size",
        "option2": null,
        "option3": null,
        "sku": "AS-1114-BLK",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000605,
          "product_id": 15980001000063,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Black Surf Cap",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-cap-black.webp"
        }
      }
    ],
    "featuredImage": "/images/products/free-speech-cap-black.webp",
    "startingPrice": "24.99"
  },
  {
    "id": 15980001000064,
    "title": "Free Speech Is Not A Crime 11oz Ceramic Mug",
    "handle": "free-speech-mug",
    "body_html": "<p><strong>Heavyweight 11oz Gloss Ceramic Mug.</strong> Full-bleed pitch-black wraparound print featuring bold St George&rsquo;s red &amp; white &ldquo;FREE SPEECH IS NOT A CRIME&rdquo; statement graphic on both sides.</p><ul><li>11oz (325ml) high-gloss ceramic with crisp white interior &amp; handle</li><li>Double-sided full-colour dye-sublimation black wrap (visible for left &amp; right-handed drinkers)</li><li>Dishwasher and microwave safe</li><li>Dispatched in smash-proof protective packaging</li></ul>",
    "vendor": "Independent",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Mug",
      "Gift",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "11oz"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000606,
        "product_id": 15980001000064,
        "position": 1,
        "alt": "Free Speech Is Not A Crime 11oz Ceramic Mug",
        "width": 1200,
        "height": 1200,
        "src": "/images/products/free-speech-mug.webp"
      }
    ],
    "variants": [
      {
        "id": 610060301,
        "product_id": 15980001000064,
        "title": "11oz",
        "option1": "11oz",
        "option2": null,
        "option3": null,
        "sku": "MUG-CER-WHI",
        "price": "12.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000606,
          "product_id": 15980001000064,
          "position": 1,
          "alt": "Free Speech Is Not A Crime 11oz Ceramic Mug",
          "width": 1200,
          "height": 1200,
          "src": "/images/products/free-speech-mug.webp"
        }
      }
    ],
    "featuredImage": "/images/products/free-speech-mug.webp",
    "startingPrice": "12.99"
  },
  {
    "id": 15980001000065,
    "title": "Free Speech Is Not A Crime Heavyweight Joggers",
    "handle": "free-speech-leg-joggers",
    "body_html": "<p><strong>Heavyweight 280gsm Straight-Leg Statement Joggers.</strong> Unisex men&rsquo;s &amp; women&rsquo;s fit featuring bold St George&rsquo;s red &amp; white &ldquo;FREE SPEECH IS NOT A CRIME&rdquo; statement graphic printed on the upper front right leg.</p><ul><li>Crisp DTF upper right thigh print (no embroidery delays)</li><li>Heavyweight 280gsm soft cotton-faced fleece</li><li>Elasticated waistband with inner drawcord &amp; side entry pockets</li><li>Straight hem leg opening &mdash; unisex fit for men &amp; women</li></ul>",
    "vendor": "Independent",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Bottoms",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000607,
        "product_id": 15980001000065,
        "position": 1,
        "alt": "Free Speech Is Not A Crime Heavyweight Joggers",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/free-speech-leg-joggers.webp"
      }
    ],
    "variants": [
      {
        "id": 610060401,
        "product_id": 15980001000065,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-S",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000607,
          "product_id": 15980001000065,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-leg-joggers.webp"
        }
      },
      {
        "id": 610060402,
        "product_id": 15980001000065,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-M",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000607,
          "product_id": 15980001000065,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-leg-joggers.webp"
        }
      },
      {
        "id": 610060403,
        "product_id": 15980001000065,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-L",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000607,
          "product_id": 15980001000065,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-leg-joggers.webp"
        }
      },
      {
        "id": 610060404,
        "product_id": 15980001000065,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000607,
          "product_id": 15980001000065,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-leg-joggers.webp"
        }
      },
      {
        "id": 610060405,
        "product_id": 15980001000065,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-2XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000607,
          "product_id": 15980001000065,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-leg-joggers.webp"
        }
      },
      {
        "id": 610060406,
        "product_id": 15980001000065,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-3XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000607,
          "product_id": 15980001000065,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Heavyweight Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-leg-joggers.webp"
        }
      }
    ],
    "featuredImage": "/images/products/free-speech-leg-joggers.webp",
    "startingPrice": "35.99"
  },
  {
    "id": 15980001000066,
    "title": "Free Speech Is Not A Crime Premium Cuffed Joggers",
    "handle": "free-speech-cuffed-joggers",
    "body_html": "<p><strong>Premium 300gsm Organic Cotton Cuffed Joggers.</strong> Unisex men&rsquo;s &amp; women&rsquo;s tapered fit with elasticated ankle cuffs and bold St George&rsquo;s red &amp; white &ldquo;FREE SPEECH IS NOT A CRIME&rdquo; statement graphic printed on the upper front right leg.</p><ul><li>High-definition upper right thigh print (fast UK dispatch)</li><li>Heavyweight 300gsm brushed organic cotton fleece</li><li>Elasticated ribbed ankle cuffs &amp; metal-tipped drawstrings</li><li>Deep side pockets &amp; back pocket &mdash; unisex fit for men &amp; women</li></ul>",
    "vendor": "Independent",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Cuffed Joggers",
      "Bottoms",
      "Men's",
      "Women's",
      "Unisex",
      "Statement"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 159800010000608,
        "product_id": 15980001000066,
        "position": 1,
        "alt": "Free Speech Is Not A Crime Premium Cuffed Joggers",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/free-speech-cuffed-joggers.webp"
      }
    ],
    "variants": [
      {
        "id": 610060501,
        "product_id": 15980001000066,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-S",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000608,
          "product_id": 15980001000066,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-cuffed-joggers.webp"
        }
      },
      {
        "id": 610060502,
        "product_id": 15980001000066,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-M",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000608,
          "product_id": 15980001000066,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-cuffed-joggers.webp"
        }
      },
      {
        "id": 610060503,
        "product_id": 15980001000066,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-L",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000608,
          "product_id": 15980001000066,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-cuffed-joggers.webp"
        }
      },
      {
        "id": 610060504,
        "product_id": 15980001000066,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000608,
          "product_id": 15980001000066,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-cuffed-joggers.webp"
        }
      },
      {
        "id": 610060505,
        "product_id": 15980001000066,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-2XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000608,
          "product_id": 15980001000066,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-cuffed-joggers.webp"
        }
      },
      {
        "id": 610060506,
        "product_id": 15980001000066,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-3XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 159800010000608,
          "product_id": 15980001000066,
          "position": 1,
          "alt": "Free Speech Is Not A Crime Premium Cuffed Joggers",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/free-speech-cuffed-joggers.webp"
        }
      }
    ],
    "featuredImage": "/images/products/free-speech-cuffed-joggers.webp",
    "startingPrice": "44.99"
  },
  {
    "id": 15975639318912,
    "title": "Original SWPA NIGHT PATROL HOODIE.",
    "handle": "original-swpa-night-patrol-hoodie",
    "body_html": "<p><b>Material:Â </b>80% ringspun cotton/20% polyester.</p>\n\n<ul>\n\t<li>Drop shoulder style.</li>\n\t<li>Soft cotton faced fabric.</li>\n\t<li>Double fabric hood with self colour drawcord.</li>\n\t<li>Front pouch pocket with small hidden opening for ear phone cord feed.</li>\n\t<li>Ribbed cuffs and hem.</li>\n\t<li>Twin needle stitching.</li>\n\t<li>WRAP Certified Production.</li>\n</ul>\n\n<p><b>Weight:Â </b>280 gsm</p>\n",
    "published_at": "2026-09-30T22:42:28+01:00",
    "created_at": "2026-09-30T22:42:28+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [],
    "variants": [
      {
        "id": 60011090215296,
        "title": "Deep Black / X-Small",
        "option1": "Deep Black",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DBL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090248064,
        "title": "Deep Black / Small",
        "option1": "Deep Black",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DBL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 2,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090280832,
        "title": "Deep Black / Medium",
        "option1": "Deep Black",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DBL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 3,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090313600,
        "title": "Deep Black / Large",
        "option1": "Deep Black",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DBL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 4,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090346368,
        "title": "Deep Black / X-Large",
        "option1": "Deep Black",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DBL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 5,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090379136,
        "title": "Deep Black / 2X-Large",
        "option1": "Deep Black",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 6,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090411904,
        "title": "Deep Black / 3X-Large",
        "option1": "Deep Black",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 7,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090444672,
        "title": "Deep Black / 4X-Large",
        "option1": "Deep Black",
        "option2": "4X-Large",
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 8,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 60011090477440,
        "title": "Deep Black / 5X-Large",
        "option1": "Deep Black",
        "option2": "5X-Large",
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87259889828224,
          "product_id": 15975639318912,
          "position": 1,
          "created_at": "2026-09-30T22:43:09+01:00",
          "updated_at": "2026-09-30T22:43:11+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
          "variant_ids": [
            60011090215296,
            60011090248064,
            60011090280832,
            60011090313600,
            60011090346368,
            60011090379136,
            60011090411904,
            60011090444672,
            60011090477440
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 9,
        "product_id": 15975639318912,
        "created_at": "2026-09-30T22:42:30+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      }
    ],
    "images": [
      {
        "id": 87259889828224,
        "created_at": "2026-09-30T22:43:09+01:00",
        "position": 1,
        "updated_at": "2026-09-30T22:43:11+01:00",
        "product_id": 15975639318912,
        "variant_ids": [
          60011090215296,
          60011090248064,
          60011090280832,
          60011090313600,
          60011090346368,
          60011090379136,
          60011090411904,
          60011090444672,
          60011090477440
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87259889860992,
        "created_at": "2026-09-30T22:43:09+01:00",
        "position": 2,
        "updated_at": "2026-09-30T22:43:11+01:00",
        "product_id": 15975639318912,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-43ae89c323c1f02cb1b66e1cb7e620a4.png?v=1790804591",
        "width": 1024,
        "height": 1200
      }
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Deep Black"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-91c854ae960ebe6e114f8eac9ad14bda.png?v=1790804591",
    "startingPrice": "39.99"
  },
  {
    "id": 15969930215808,
    "title": "SWPA Womenâ€™s Lioness Crest Hoodie",
    "handle": "awdis-college-hoodie-7691-7691",
    "body_html": "<p><b>Material:Â </b>80% ringspun cotton/20% polyester.</p>\n\n<ul>\n\t<li>Drop shoulder style.</li>\n\t<li>Soft cotton faced fabric.</li>\n\t<li>Double fabric hood with self colour drawcord.</li>\n\t<li>Front pouch pocket with small hidden opening for ear phone cord feed.</li>\n\t<li>Ribbed cuffs and hem.</li>\n\t<li>Twin needle stitching.</li>\n\t<li>WRAP Certified Production.</li>\n</ul>\n\n<p><b>Weight:Â </b>280 gsm</p>\n",
    "published_at": "2026-09-28T00:47:48+01:00",
    "created_at": "2026-09-28T00:47:48+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [],
    "variants": [
      {
        "id": 59984988897664,
        "title": "Candyfloss Pink / X-Small",
        "option1": "Candyfloss Pink",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-CFP-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339373952,
          "product_id": 15969930215808,
          "position": 1,
          "created_at": "2026-09-28T00:48:02+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
          "variant_ids": [
            59984988897664,
            59984988930432,
            59984988963200,
            59984988995968,
            59984989028736,
            59984989061504,
            59984989094272
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984988930432,
        "title": "Candyfloss Pink / Small",
        "option1": "Candyfloss Pink",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-CFP-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339373952,
          "product_id": 15969930215808,
          "position": 1,
          "created_at": "2026-09-28T00:48:02+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
          "variant_ids": [
            59984988897664,
            59984988930432,
            59984988963200,
            59984988995968,
            59984989028736,
            59984989061504,
            59984989094272
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 2,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984988963200,
        "title": "Candyfloss Pink / Medium",
        "option1": "Candyfloss Pink",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-CFP-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339373952,
          "product_id": 15969930215808,
          "position": 1,
          "created_at": "2026-09-28T00:48:02+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
          "variant_ids": [
            59984988897664,
            59984988930432,
            59984988963200,
            59984988995968,
            59984989028736,
            59984989061504,
            59984989094272
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 3,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984988995968,
        "title": "Candyfloss Pink / Large",
        "option1": "Candyfloss Pink",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-CFP-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339373952,
          "product_id": 15969930215808,
          "position": 1,
          "created_at": "2026-09-28T00:48:02+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
          "variant_ids": [
            59984988897664,
            59984988930432,
            59984988963200,
            59984988995968,
            59984989028736,
            59984989061504,
            59984989094272
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 4,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989028736,
        "title": "Candyfloss Pink / X-Large",
        "option1": "Candyfloss Pink",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-CFP-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339373952,
          "product_id": 15969930215808,
          "position": 1,
          "created_at": "2026-09-28T00:48:02+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
          "variant_ids": [
            59984988897664,
            59984988930432,
            59984988963200,
            59984988995968,
            59984989028736,
            59984989061504,
            59984989094272
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 5,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989061504,
        "title": "Candyfloss Pink / 2X-Large",
        "option1": "Candyfloss Pink",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-CFP-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339373952,
          "product_id": 15969930215808,
          "position": 1,
          "created_at": "2026-09-28T00:48:02+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
          "variant_ids": [
            59984988897664,
            59984988930432,
            59984988963200,
            59984988995968,
            59984989028736,
            59984989061504,
            59984989094272
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 6,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989094272,
        "title": "Candyfloss Pink / 3X-Large",
        "option1": "Candyfloss Pink",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-CFP-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339373952,
          "product_id": 15969930215808,
          "position": 1,
          "created_at": "2026-09-28T00:48:02+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
          "variant_ids": [
            59984988897664,
            59984988930432,
            59984988963200,
            59984988995968,
            59984989028736,
            59984989061504,
            59984989094272
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 7,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989127040,
        "title": "Deep Black / X-Small",
        "option1": "Deep Black",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DBL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 8,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989159808,
        "title": "Deep Black / Small",
        "option1": "Deep Black",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DBL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 9,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989192576,
        "title": "Deep Black / Medium",
        "option1": "Deep Black",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DBL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 10,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989225344,
        "title": "Deep Black / Large",
        "option1": "Deep Black",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DBL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 11,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989258112,
        "title": "Deep Black / X-Large",
        "option1": "Deep Black",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DBL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 12,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989290880,
        "title": "Deep Black / 2X-Large",
        "option1": "Deep Black",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 13,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989323648,
        "title": "Deep Black / 3X-Large",
        "option1": "Deep Black",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 14,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989356416,
        "title": "Deep Black / 4X-Large",
        "option1": "Deep Black",
        "option2": "4X-Large",
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 15,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989389184,
        "title": "Deep Black / 5X-Large",
        "option1": "Deep Black",
        "option2": "5X-Large",
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339439488,
          "product_id": 15969930215808,
          "position": 3,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
          "variant_ids": [
            59984989127040,
            59984989159808,
            59984989192576,
            59984989225344,
            59984989258112,
            59984989290880,
            59984989323648,
            59984989356416,
            59984989389184
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 16,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989421952,
        "title": "Digital Lavender / X-Small",
        "option1": "Digital Lavender",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DTL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339472256,
          "product_id": 15969930215808,
          "position": 4,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:06+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
          "variant_ids": [
            59984989421952,
            59984989454720,
            59984989487488,
            59984989520256,
            59984989553024,
            59984989585792,
            59984989618560
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 17,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989454720,
        "title": "Digital Lavender / Small",
        "option1": "Digital Lavender",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DTL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339472256,
          "product_id": 15969930215808,
          "position": 4,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:06+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
          "variant_ids": [
            59984989421952,
            59984989454720,
            59984989487488,
            59984989520256,
            59984989553024,
            59984989585792,
            59984989618560
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 18,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989487488,
        "title": "Digital Lavender / Medium",
        "option1": "Digital Lavender",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DTL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339472256,
          "product_id": 15969930215808,
          "position": 4,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:06+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
          "variant_ids": [
            59984989421952,
            59984989454720,
            59984989487488,
            59984989520256,
            59984989553024,
            59984989585792,
            59984989618560
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 19,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989520256,
        "title": "Digital Lavender / Large",
        "option1": "Digital Lavender",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DTL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339472256,
          "product_id": 15969930215808,
          "position": 4,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:06+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
          "variant_ids": [
            59984989421952,
            59984989454720,
            59984989487488,
            59984989520256,
            59984989553024,
            59984989585792,
            59984989618560
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 20,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989553024,
        "title": "Digital Lavender / X-Large",
        "option1": "Digital Lavender",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DTL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339472256,
          "product_id": 15969930215808,
          "position": 4,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:06+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
          "variant_ids": [
            59984989421952,
            59984989454720,
            59984989487488,
            59984989520256,
            59984989553024,
            59984989585792,
            59984989618560
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 21,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989585792,
        "title": "Digital Lavender / 2X-Large",
        "option1": "Digital Lavender",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DTL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339472256,
          "product_id": 15969930215808,
          "position": 4,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:06+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
          "variant_ids": [
            59984989421952,
            59984989454720,
            59984989487488,
            59984989520256,
            59984989553024,
            59984989585792,
            59984989618560
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 22,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984989618560,
        "title": "Digital Lavender / 3X-Large",
        "option1": "Digital Lavender",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DTL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339472256,
          "product_id": 15969930215808,
          "position": 4,
          "created_at": "2026-09-28T00:48:03+01:00",
          "updated_at": "2026-09-28T00:48:06+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
          "variant_ids": [
            59984989421952,
            59984989454720,
            59984989487488,
            59984989520256,
            59984989553024,
            59984989585792,
            59984989618560
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 23,
        "product_id": 15969930215808,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      }
    ],
    "images": [
      {
        "id": 87189339373952,
        "created_at": "2026-09-28T00:48:02+01:00",
        "position": 1,
        "updated_at": "2026-09-28T00:48:05+01:00",
        "product_id": 15969930215808,
        "variant_ids": [
          59984988897664,
          59984988930432,
          59984988963200,
          59984988995968,
          59984989028736,
          59984989061504,
          59984989094272
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87189339406720,
        "created_at": "2026-09-28T00:48:03+01:00",
        "position": 2,
        "updated_at": "2026-09-28T00:48:05+01:00",
        "product_id": 15969930215808,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-47c3b7d471b17eede29a971d82a31d05.png?v=1790552885",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87189339439488,
        "created_at": "2026-09-28T00:48:03+01:00",
        "position": 3,
        "updated_at": "2026-09-28T00:48:05+01:00",
        "product_id": 15969930215808,
        "variant_ids": [
          59984989127040,
          59984989159808,
          59984989192576,
          59984989225344,
          59984989258112,
          59984989290880,
          59984989323648,
          59984989356416,
          59984989389184
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-8ab5cbaf7de1a69ae77e42d9560686d8.png?v=1790552885",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87189339472256,
        "created_at": "2026-09-28T00:48:03+01:00",
        "position": 4,
        "updated_at": "2026-09-28T00:48:06+01:00",
        "product_id": 15969930215808,
        "variant_ids": [
          59984989421952,
          59984989454720,
          59984989487488,
          59984989520256,
          59984989553024,
          59984989585792,
          59984989618560
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-4fa1efacf8d5c708902554dafff9b14a.png?v=1790552886",
        "width": 1024,
        "height": 1200
      }
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Candyfloss Pink",
          "Deep Black",
          "Digital Lavender"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-c589e027ddb2ddd4c9a55d8b1c452bff.png?v=1790552885",
    "startingPrice": "39.99"
  },
  {
    "id": 15980001000016,
    "title": "SWPA Women's Classic Crest Hoodie",
    "handle": "swpa-womens-classic-crest-hoodie",
    "body_html": "<p><b>Material:Â </b>80% ringspun cotton/20% polyester.</p>\n\n<ul>\n\t<li>Drop shoulder style.</li>\n\t<li>Soft cotton faced fabric.</li>\n\t<li>Double fabric hood with self colour drawcord.</li>\n\t<li>Front pouch pocket with small hidden opening for ear phone cord feed.</li>\n\t<li>Ribbed cuffs and hem.</li>\n\t<li>Twin needle stitching.</li>\n\t<li>WRAP Certified Production.</li>\n</ul>\n\n<p><b>Weight:Â </b>280 gsm</p>\n",
    "published_at": "2026-09-28T00:47:48+01:00",
    "created_at": "2026-09-28T00:47:48+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Women's",
      "SWPA",
      "Classic"
    ],
    "variants": [
      {
        "id": 610001601,
        "title": "Candyfloss Pink / X-Small",
        "option1": "Candyfloss Pink",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-CFP-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900001,
          "product_id": 15980001000016,
          "position": 1,
          "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-pink-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001602,
        "title": "Candyfloss Pink / Small",
        "option1": "Candyfloss Pink",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-CFP-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900001,
          "product_id": 15980001000016,
          "position": 1,
          "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-pink-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 2,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001603,
        "title": "Candyfloss Pink / Medium",
        "option1": "Candyfloss Pink",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-CFP-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900001,
          "product_id": 15980001000016,
          "position": 1,
          "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-pink-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 3,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001604,
        "title": "Candyfloss Pink / Large",
        "option1": "Candyfloss Pink",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-CFP-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900001,
          "product_id": 15980001000016,
          "position": 1,
          "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-pink-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 4,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001605,
        "title": "Candyfloss Pink / X-Large",
        "option1": "Candyfloss Pink",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-CFP-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900001,
          "product_id": 15980001000016,
          "position": 1,
          "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-pink-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 5,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001606,
        "title": "Candyfloss Pink / 2X-Large",
        "option1": "Candyfloss Pink",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-CFP-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900001,
          "product_id": 15980001000016,
          "position": 1,
          "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-pink-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 6,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001607,
        "title": "Candyfloss Pink / 3X-Large",
        "option1": "Candyfloss Pink",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-CFP-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900001,
          "product_id": 15980001000016,
          "position": 1,
          "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-pink-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 7,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001608,
        "title": "Deep Black / X-Small",
        "option1": "Deep Black",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DBL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 8,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001609,
        "title": "Deep Black / Small",
        "option1": "Deep Black",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DBL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 9,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001610,
        "title": "Deep Black / Medium",
        "option1": "Deep Black",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DBL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 10,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001611,
        "title": "Deep Black / Large",
        "option1": "Deep Black",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DBL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 11,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001612,
        "title": "Deep Black / X-Large",
        "option1": "Deep Black",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DBL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 12,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001613,
        "title": "Deep Black / 2X-Large",
        "option1": "Deep Black",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 13,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001614,
        "title": "Deep Black / 3X-Large",
        "option1": "Deep Black",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 14,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001615,
        "title": "Deep Black / 4X-Large",
        "option1": "Deep Black",
        "option2": "4X-Large",
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 15,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001616,
        "title": "Deep Black / 5X-Large",
        "option1": "Deep Black",
        "option2": "5X-Large",
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900003,
          "product_id": 15980001000016,
          "position": 3,
          "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-black-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 16,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001617,
        "title": "Digital Lavender / X-Small",
        "option1": "Digital Lavender",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DTL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900004,
          "product_id": 15980001000016,
          "position": 4,
          "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 17,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001618,
        "title": "Digital Lavender / Small",
        "option1": "Digital Lavender",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DTL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900004,
          "product_id": 15980001000016,
          "position": 4,
          "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 18,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001619,
        "title": "Digital Lavender / Medium",
        "option1": "Digital Lavender",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DTL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900004,
          "product_id": 15980001000016,
          "position": 4,
          "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 19,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001620,
        "title": "Digital Lavender / Large",
        "option1": "Digital Lavender",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DTL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900004,
          "product_id": 15980001000016,
          "position": 4,
          "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 20,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001621,
        "title": "Digital Lavender / X-Large",
        "option1": "Digital Lavender",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DTL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900004,
          "product_id": 15980001000016,
          "position": 4,
          "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 21,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001622,
        "title": "Digital Lavender / 2X-Large",
        "option1": "Digital Lavender",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DTL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900004,
          "product_id": 15980001000016,
          "position": 4,
          "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 22,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 610001623,
        "title": "Digital Lavender / 3X-Large",
        "option1": "Digital Lavender",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DTL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189339900004,
          "product_id": 15980001000016,
          "position": 4,
          "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 23,
        "product_id": 15980001000016,
        "created_at": "2026-09-28T00:47:49+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      }
    ],
    "images": [
      {
        "id": 87189339900001,
        "product_id": 15980001000016,
        "position": 1,
        "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/womens-classic-hoodie-pink-front.webp"
      },
      {
        "id": 87189339900002,
        "product_id": 15980001000016,
        "position": 2,
        "alt": "SWPA Women's Classic Crest Hoodie Candyfloss Pink Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/womens-classic-hoodie-pink-back.webp"
      },
      {
        "id": 87189339900003,
        "product_id": 15980001000016,
        "position": 3,
        "alt": "SWPA Women's Classic Crest Hoodie Deep Black Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/womens-classic-hoodie-black-front.webp"
      },
      {
        "id": 87189339900004,
        "product_id": 15980001000016,
        "position": 4,
        "alt": "SWPA Women's Classic Crest Hoodie Digital Lavender Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/womens-classic-hoodie-lavender-front.webp"
      }
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Candyfloss Pink",
          "Deep Black",
          "Digital Lavender"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "featuredImage": "/images/products/womens-classic-hoodie-pink-front.webp",
    "startingPrice": "39.99"
  },
  {
    "id": 15969930150272,
    "title": "SWPA Womenâ€™s Night Patrol Hoodie â€“ Lioness Edition",
    "handle": "awdis-college-hoodie-swpa-womens-night-patrol-hoodie",
    "body_html": "<p><b>Material:Â </b>80% ringspun cotton/20% polyester.</p>\n\n<ul>\n\t<li>Drop shoulder style.</li>\n\t<li>Soft cotton faced fabric.</li>\n\t<li>Double fabric hood with self colour drawcord.</li>\n\t<li>Front pouch pocket with small hidden opening for ear phone cord feed.</li>\n\t<li>Ribbed cuffs and hem.</li>\n\t<li>Twin needle stitching.</li>\n\t<li>WRAP Certified Production.</li>\n</ul>\n\n<p><b>Weight:Â </b>280 gsm</p>\n",
    "published_at": "2026-09-28T00:46:19+01:00",
    "created_at": "2026-09-28T00:46:19+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [],
    "variants": [
      {
        "id": 59984986571136,
        "title": "Candyfloss Pink / X-Small",
        "option1": "Candyfloss Pink",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-CFP-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189335409024,
          "product_id": 15969930150272,
          "position": 1,
          "created_at": "2026-09-28T00:47:14+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
          "variant_ids": [
            59984986571136,
            59984986603904,
            59984986636672,
            59984986669440,
            59984986702208,
            59984986734976,
            59984986767744
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986603904,
        "title": "Candyfloss Pink / Small",
        "option1": "Candyfloss Pink",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-CFP-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189335409024,
          "product_id": 15969930150272,
          "position": 1,
          "created_at": "2026-09-28T00:47:14+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
          "variant_ids": [
            59984986571136,
            59984986603904,
            59984986636672,
            59984986669440,
            59984986702208,
            59984986734976,
            59984986767744
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 2,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986636672,
        "title": "Candyfloss Pink / Medium",
        "option1": "Candyfloss Pink",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-CFP-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189335409024,
          "product_id": 15969930150272,
          "position": 1,
          "created_at": "2026-09-28T00:47:14+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
          "variant_ids": [
            59984986571136,
            59984986603904,
            59984986636672,
            59984986669440,
            59984986702208,
            59984986734976,
            59984986767744
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 3,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986669440,
        "title": "Candyfloss Pink / Large",
        "option1": "Candyfloss Pink",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-CFP-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189335409024,
          "product_id": 15969930150272,
          "position": 1,
          "created_at": "2026-09-28T00:47:14+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
          "variant_ids": [
            59984986571136,
            59984986603904,
            59984986636672,
            59984986669440,
            59984986702208,
            59984986734976,
            59984986767744
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 4,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986702208,
        "title": "Candyfloss Pink / X-Large",
        "option1": "Candyfloss Pink",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-CFP-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189335409024,
          "product_id": 15969930150272,
          "position": 1,
          "created_at": "2026-09-28T00:47:14+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
          "variant_ids": [
            59984986571136,
            59984986603904,
            59984986636672,
            59984986669440,
            59984986702208,
            59984986734976,
            59984986767744
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 5,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986734976,
        "title": "Candyfloss Pink / 2X-Large",
        "option1": "Candyfloss Pink",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-CFP-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189335409024,
          "product_id": 15969930150272,
          "position": 1,
          "created_at": "2026-09-28T00:47:14+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
          "variant_ids": [
            59984986571136,
            59984986603904,
            59984986636672,
            59984986669440,
            59984986702208,
            59984986734976,
            59984986767744
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 6,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986767744,
        "title": "Candyfloss Pink / 3X-Large",
        "option1": "Candyfloss Pink",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-CFP-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189335409024,
          "product_id": 15969930150272,
          "position": 1,
          "created_at": "2026-09-28T00:47:14+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
          "variant_ids": [
            59984986571136,
            59984986603904,
            59984986636672,
            59984986669440,
            59984986702208,
            59984986734976,
            59984986767744
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 7,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986800512,
        "title": "Deep Black / X-Small",
        "option1": "Deep Black",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DBL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 8,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986833280,
        "title": "Deep Black / Small",
        "option1": "Deep Black",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DBL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 9,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986866048,
        "title": "Deep Black / Medium",
        "option1": "Deep Black",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DBL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 10,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986898816,
        "title": "Deep Black / Large",
        "option1": "Deep Black",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DBL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 11,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986931584,
        "title": "Deep Black / X-Large",
        "option1": "Deep Black",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DBL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 12,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986964352,
        "title": "Deep Black / 2X-Large",
        "option1": "Deep Black",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 13,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984986997120,
        "title": "Deep Black / 3X-Large",
        "option1": "Deep Black",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 14,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987029888,
        "title": "Deep Black / 4X-Large",
        "option1": "Deep Black",
        "option2": "4X-Large",
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 15,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987062656,
        "title": "Deep Black / 5X-Large",
        "option1": "Deep Black",
        "option2": "5X-Large",
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336031616,
          "product_id": 15969930150272,
          "position": 3,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:17+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
          "variant_ids": [
            59984986800512,
            59984986833280,
            59984986866048,
            59984986898816,
            59984986931584,
            59984986964352,
            59984986997120,
            59984987029888,
            59984987062656
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 16,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987095424,
        "title": "Digital Lavender / X-Small",
        "option1": "Digital Lavender",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DTL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336064384,
          "product_id": 15969930150272,
          "position": 4,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:18+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
          "variant_ids": [
            59984987095424,
            59984987128192,
            59984987160960,
            59984987193728,
            59984987226496,
            59984987259264,
            59984987292032
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 17,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987128192,
        "title": "Digital Lavender / Small",
        "option1": "Digital Lavender",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DTL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336064384,
          "product_id": 15969930150272,
          "position": 4,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:18+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
          "variant_ids": [
            59984987095424,
            59984987128192,
            59984987160960,
            59984987193728,
            59984987226496,
            59984987259264,
            59984987292032
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 18,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987160960,
        "title": "Digital Lavender / Medium",
        "option1": "Digital Lavender",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DTL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336064384,
          "product_id": 15969930150272,
          "position": 4,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:18+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
          "variant_ids": [
            59984987095424,
            59984987128192,
            59984987160960,
            59984987193728,
            59984987226496,
            59984987259264,
            59984987292032
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 19,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987193728,
        "title": "Digital Lavender / Large",
        "option1": "Digital Lavender",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DTL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336064384,
          "product_id": 15969930150272,
          "position": 4,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:18+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
          "variant_ids": [
            59984987095424,
            59984987128192,
            59984987160960,
            59984987193728,
            59984987226496,
            59984987259264,
            59984987292032
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 20,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987226496,
        "title": "Digital Lavender / X-Large",
        "option1": "Digital Lavender",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DTL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336064384,
          "product_id": 15969930150272,
          "position": 4,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:18+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
          "variant_ids": [
            59984987095424,
            59984987128192,
            59984987160960,
            59984987193728,
            59984987226496,
            59984987259264,
            59984987292032
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 21,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987259264,
        "title": "Digital Lavender / 2X-Large",
        "option1": "Digital Lavender",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DTL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336064384,
          "product_id": 15969930150272,
          "position": 4,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:18+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
          "variant_ids": [
            59984987095424,
            59984987128192,
            59984987160960,
            59984987193728,
            59984987226496,
            59984987259264,
            59984987292032
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 22,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984987292032,
        "title": "Digital Lavender / 3X-Large",
        "option1": "Digital Lavender",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DTL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189336064384,
          "product_id": 15969930150272,
          "position": 4,
          "created_at": "2026-09-28T00:47:15+01:00",
          "updated_at": "2026-09-28T00:47:18+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
          "variant_ids": [
            59984987095424,
            59984987128192,
            59984987160960,
            59984987193728,
            59984987226496,
            59984987259264,
            59984987292032
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 23,
        "product_id": 15969930150272,
        "created_at": "2026-09-28T00:46:20+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      }
    ],
    "images": [
      {
        "id": 87189335409024,
        "created_at": "2026-09-28T00:47:14+01:00",
        "position": 1,
        "updated_at": "2026-09-28T00:47:17+01:00",
        "product_id": 15969930150272,
        "variant_ids": [
          59984986571136,
          59984986603904,
          59984986636672,
          59984986669440,
          59984986702208,
          59984986734976,
          59984986767744
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87189335966080,
        "created_at": "2026-09-28T00:47:15+01:00",
        "position": 2,
        "updated_at": "2026-09-28T00:47:17+01:00",
        "product_id": 15969930150272,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4891e7bc09f36d6d84d0003bc3abadf.png?v=1790552837",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87189336031616,
        "created_at": "2026-09-28T00:47:15+01:00",
        "position": 3,
        "updated_at": "2026-09-28T00:47:17+01:00",
        "product_id": 15969930150272,
        "variant_ids": [
          59984986800512,
          59984986833280,
          59984986866048,
          59984986898816,
          59984986931584,
          59984986964352,
          59984986997120,
          59984987029888,
          59984987062656
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-734c83ec06bfbbf39c3b197240a63376.png?v=1790552837",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87189336064384,
        "created_at": "2026-09-28T00:47:15+01:00",
        "position": 4,
        "updated_at": "2026-09-28T00:47:18+01:00",
        "product_id": 15969930150272,
        "variant_ids": [
          59984987095424,
          59984987128192,
          59984987160960,
          59984987193728,
          59984987226496,
          59984987259264,
          59984987292032
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-b85c1408b8cb529f6229d7d6bdf9f278.png?v=1790552838",
        "width": 1024,
        "height": 1200
      }
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Candyfloss Pink",
          "Deep Black",
          "Digital Lavender"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.png?v=1790552837",
    "startingPrice": "39.99"
  },
  {
    "id": 15969929429376,
    "title": "SWPA Night Patrol Hoodie â€“ Black",
    "handle": "awdis-college-hoodie-black-night-patrol-hoodie-mens",
    "body_html": "<p><b>Material:Â </b>80% ringspun cotton/20% polyester.</p>\n\n<ul>\n\t<li>Drop shoulder style.</li>\n\t<li>Soft cotton faced fabric.</li>\n\t<li>Double fabric hood with self colour drawcord.</li>\n\t<li>Front pouch pocket with small hidden opening for ear phone cord feed.</li>\n\t<li>Ribbed cuffs and hem.</li>\n\t<li>Twin needle stitching.</li>\n\t<li>WRAP Certified Production.</li>\n</ul>\n\n<p><b>Weight:Â </b>280 gsm</p>\n",
    "published_at": "2026-09-28T00:41:09+01:00",
    "created_at": "2026-09-28T00:41:09+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [],
    "variants": [
      {
        "id": 59984974414208,
        "title": "Deep Black / X-Small",
        "option1": "Deep Black",
        "option2": "X-Small",
        "option3": null,
        "sku": "JH001-DBL-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974446976,
        "title": "Deep Black / Small",
        "option1": "Deep Black",
        "option2": "Small",
        "option3": null,
        "sku": "JH001-DBL-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 2,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974479744,
        "title": "Deep Black / Medium",
        "option1": "Deep Black",
        "option2": "Medium",
        "option3": null,
        "sku": "JH001-DBL-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 3,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974512512,
        "title": "Deep Black / Large",
        "option1": "Deep Black",
        "option2": "Large",
        "option3": null,
        "sku": "JH001-DBL-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 4,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974545280,
        "title": "Deep Black / X-Large",
        "option1": "Deep Black",
        "option2": "X-Large",
        "option3": null,
        "sku": "JH001-DBL-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 5,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974578048,
        "title": "Deep Black / 2X-Large",
        "option1": "Deep Black",
        "option2": "2X-Large",
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 6,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974610816,
        "title": "Deep Black / 3X-Large",
        "option1": "Deep Black",
        "option2": "3X-Large",
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 7,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974643584,
        "title": "Deep Black / 4X-Large",
        "option1": "Deep Black",
        "option2": "4X-Large",
        "option3": null,
        "sku": "JH001-DBL-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 8,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      },
      {
        "id": 59984974676352,
        "title": "Deep Black / 5X-Large",
        "option1": "Deep Black",
        "option2": "5X-Large",
        "option3": null,
        "sku": "JH001-DBL-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87189319385472,
          "product_id": 15969929429376,
          "position": 1,
          "created_at": "2026-09-28T00:42:02+01:00",
          "updated_at": "2026-09-28T00:42:05+01:00",
          "alt": "Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
          "variant_ids": [
            59984974414208,
            59984974446976,
            59984974479744,
            59984974512512,
            59984974545280,
            59984974578048,
            59984974610816,
            59984974643584,
            59984974676352
          ]
        },
        "available": true,
        "price": "39.99",
        "grams": 200,
        "compare_at_price": null,
        "position": 9,
        "product_id": 15969929429376,
        "created_at": "2026-09-28T00:41:10+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "23.99",
        "exact_new_price": "28.11"
      }
    ],
    "images": [
      {
        "id": 87189319385472,
        "created_at": "2026-09-28T00:42:02+01:00",
        "position": 1,
        "updated_at": "2026-09-28T00:42:05+01:00",
        "product_id": 15969929429376,
        "variant_ids": [
          59984974414208,
          59984974446976,
          59984974479744,
          59984974512512,
          59984974545280,
          59984974578048,
          59984974610816,
          59984974643584,
          59984974676352
        ],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
        "width": 1024,
        "height": 1200
      },
      {
        "id": 87189319418240,
        "created_at": "2026-09-28T00:42:02+01:00",
        "position": 2,
        "updated_at": "2026-09-28T00:42:05+01:00",
        "product_id": 15969929429376,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-774c3284cde1e8b085bffa02c6eae351.png?v=1790552525",
        "width": 1024,
        "height": 1200
      }
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Deep Black"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "X-Small",
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large",
          "4X-Large",
          "5X-Large"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-efa804dec56bc178afae4306ba233204.png?v=1790552525",
    "startingPrice": "39.99"
  },
  {
    "id": 15961085280640,
    "title": "Women's Stretch Cargo Trousers",
    "handle": "womens-plain-black-stretch-cargo-trousers",
    "body_html": "<p>Women's stretch cargo trousers with a regular workwear fit. Breathable four-way stretch fabric keeps you comfortable and fresh all day, with durable easy-care construction and practical multi-pocket storage.</p><p><strong>Fabric:</strong> 42% Polyester, 33% Recycled Polyester, 19% Viscose, 6% Elastane.</p><p><strong>Fabric Weight:</strong> 210 gsm.</p><p><strong>Key Features:</strong></p><ul><li>Breathable four-way stretch for easy movement and all-day comfort</li><li>Durable, crease-resistant and easy-care</li><li>Buttoned waistband, drawcord and zip fly</li><li>Multiple mobile-friendly, coin and zip pockets</li><li>Hem vents for easier movement</li><li>Inside leg: 74 cm</li></ul><p><strong>Washing Instructions:</strong> Wash at 30Â°C. Do not tumble dry. Do not iron.</p>",
    "published_at": "2026-09-22T03:55:12+01:00",
    "created_at": "2026-09-22T03:55:11+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Cargo Trousers",
    "tags": [
      "Black",
      "Bottoms",
      "Cargo Trousers",
      "Plain",
      "Unbranded",
      "Women's",
      "Workwear"
    ],
    "variants": [
      {
        "id": 59943376191871,
        "title": "Calm Pink / XS",
        "option1": "Calm Pink",
        "option2": "XS",
        "option3": null,
        "sku": "NN600-CMP-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191872,
        "title": "Calm Pink / S",
        "option1": "Calm Pink",
        "option2": "S",
        "option3": null,
        "sku": "NN600-CMP-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 2,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191873,
        "title": "Calm Pink / M",
        "option1": "Calm Pink",
        "option2": "M",
        "option3": null,
        "sku": "NN600-CMP-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 3,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191874,
        "title": "Calm Pink / L",
        "option1": "Calm Pink",
        "option2": "L",
        "option3": null,
        "sku": "NN600-CMP-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 4,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191875,
        "title": "Calm Pink / XL",
        "option1": "Calm Pink",
        "option2": "XL",
        "option3": null,
        "sku": "NN600-CMP-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 5,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191876,
        "title": "Calm Pink / 2XL",
        "option1": "Calm Pink",
        "option2": "2XL",
        "option3": null,
        "sku": "NN600-CMP-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 6,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191877,
        "title": "Calm Pink / 3XL",
        "option1": "Calm Pink",
        "option2": "3XL",
        "option3": null,
        "sku": "NN600-CMP-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 7,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191878,
        "title": "Calm Pink / 4XL",
        "option1": "Calm Pink",
        "option2": "4XL",
        "option3": null,
        "sku": "NN600-CMP-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 8,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191879,
        "title": "Calm Pink / 5XL",
        "option1": "Calm Pink",
        "option2": "5XL",
        "option3": null,
        "sku": "NN600-CMP-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990001,
          "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Calm Pink"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 9,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191880,
        "title": "Black / XS",
        "option1": "Black",
        "option2": "XS",
        "option3": null,
        "sku": "NN600-BLK-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 10,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191881,
        "title": "Black / S",
        "option1": "Black",
        "option2": "S",
        "option3": null,
        "sku": "NN600-BLK-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 11,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191882,
        "title": "Black / M",
        "option1": "Black",
        "option2": "M",
        "option3": null,
        "sku": "NN600-BLK-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 12,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191883,
        "title": "Black / L",
        "option1": "Black",
        "option2": "L",
        "option3": null,
        "sku": "NN600-BLK-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 13,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191884,
        "title": "Black / XL",
        "option1": "Black",
        "option2": "XL",
        "option3": null,
        "sku": "NN600-BLK-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 14,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191885,
        "title": "Black / 2XL",
        "option1": "Black",
        "option2": "2XL",
        "option3": null,
        "sku": "NN600-BLK-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 15,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191886,
        "title": "Black / 3XL",
        "option1": "Black",
        "option2": "3XL",
        "option3": null,
        "sku": "NN600-BLK-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 16,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191887,
        "title": "Black / 4XL",
        "option1": "Black",
        "option2": "4XL",
        "option3": null,
        "sku": "NN600-BLK-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 17,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191888,
        "title": "Black / 5XL",
        "option1": "Black",
        "option2": "5XL",
        "option3": null,
        "sku": "NN600-BLK-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990002,
          "src": "/images/products/womens-cargo-black.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 18,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191889,
        "title": "Ceil Blue / XS",
        "option1": "Ceil Blue",
        "option2": "XS",
        "option3": null,
        "sku": "NN600-CLB-XS",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 19,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191890,
        "title": "Ceil Blue / S",
        "option1": "Ceil Blue",
        "option2": "S",
        "option3": null,
        "sku": "NN600-CLB-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 20,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191891,
        "title": "Ceil Blue / M",
        "option1": "Ceil Blue",
        "option2": "M",
        "option3": null,
        "sku": "NN600-CLB-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 21,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191892,
        "title": "Ceil Blue / L",
        "option1": "Ceil Blue",
        "option2": "L",
        "option3": null,
        "sku": "NN600-CLB-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 22,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191893,
        "title": "Ceil Blue / XL",
        "option1": "Ceil Blue",
        "option2": "XL",
        "option3": null,
        "sku": "NN600-CLB-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 23,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191894,
        "title": "Ceil Blue / 2XL",
        "option1": "Ceil Blue",
        "option2": "2XL",
        "option3": null,
        "sku": "NN600-CLB-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 24,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191895,
        "title": "Ceil Blue / 3XL",
        "option1": "Ceil Blue",
        "option2": "3XL",
        "option3": null,
        "sku": "NN600-CLB-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 25,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191896,
        "title": "Ceil Blue / 4XL",
        "option1": "Ceil Blue",
        "option2": "4XL",
        "option3": null,
        "sku": "NN600-CLB-4XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 26,
        "product_id": 15961085280640
      },
      {
        "id": 59943376191897,
        "title": "Ceil Blue / 5XL",
        "option1": "Ceil Blue",
        "option2": "5XL",
        "option3": null,
        "sku": "NN600-CLB-5XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990003,
          "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
          "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
        },
        "available": true,
        "price": "45.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 27,
        "product_id": 15961085280640
      }
    ],
    "images": [
      {
        "id": 990001,
        "src": "/images/products/womens-cargo-calm-pink.jpg?v=2",
        "alt": "Women's Stretch Cargo Trousers - Calm Pink"
      },
      {
        "id": 990002,
        "src": "/images/products/womens-cargo-black.jpg?v=2",
        "alt": "Women's Stretch Cargo Trousers - Black"
      },
      {
        "id": 990003,
        "src": "/images/products/womens-cargo-ceil-blue.jpg?v=2",
        "alt": "Women's Stretch Cargo Trousers - Ceil Blue"
      }
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Calm Pink",
          "Black",
          "Ceil Blue"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "XS",
          "S",
          "M",
          "L",
          "XL",
          "2XL",
          "3XL",
          "4XL",
          "5XL"
        ]
      }
    ],
    "featuredImage": "/images/products/womens-cargo-calm-pink.jpg?v=2",
    "startingPrice": "45.99"
  },
  {
    "id": 15961085247872,
    "title": "Men's Black Stretch Cargo Trousers",
    "handle": "mens-plain-black-stretch-cargo-trousers",
    "body_html": "<p>Black men's stretch cargo trousers featuring the official Southwest Patriots Alliance crest on the left leg. Regular workwear fit with breathable four-way stretch fabric, durable easy-care construction, and practical multi-pocket storage.</p><p><strong>Fabric:</strong> 42% Polyester, 33% Recycled Polyester, 19% Viscose, 6% Elastane.</p><p><strong>Fabric Weight:</strong> 210 gsm.</p><p><strong>Key Features:</strong></p><ul><li>Official SWPA crest on left leg</li><li>Breathable four-way stretch for easy movement and all-day comfort</li><li>Durable, crease-resistant and easy-care</li><li>Buttoned waistband, drawcord and zip fly</li><li>Multiple mobile-friendly, coin and zip pockets</li><li>Hem vents for easier movement</li><li>Regular leg: 75 cm / Long leg: 86 cm</li></ul><p><strong>Washing Instructions:</strong> Wash at 30Â°C. Do not tumble dry. Do not iron.</p>",
    "published_at": "2026-09-22T03:55:09+01:00",
    "created_at": "2026-09-22T03:55:08+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Cargo Trousers",
    "tags": [
      "Black",
      "Bottoms",
      "Cargo Trousers",
      "Men's",
      "Plain",
      "Unbranded",
      "Workwear"
    ],
    "variants": [
      {
        "id": 59943375798656,
        "title": "Black / S",
        "option1": "Black",
        "option2": "S",
        "option3": null,
        "sku": "NN500-BLK-S",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990101,
          "src": "/images/products/mens-cargo-black.jpg?v=2",
          "alt": "Men's Black Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "46.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15961085247872
      },
      {
        "id": 59943375798657,
        "title": "Black / M",
        "option1": "Black",
        "option2": "M",
        "option3": null,
        "sku": "NN500-BLK-M",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990101,
          "src": "/images/products/mens-cargo-black.jpg?v=2",
          "alt": "Men's Black Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "46.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 2,
        "product_id": 15961085247872
      },
      {
        "id": 59943375798658,
        "title": "Black / L",
        "option1": "Black",
        "option2": "L",
        "option3": null,
        "sku": "NN500-BLK-L",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990101,
          "src": "/images/products/mens-cargo-black.jpg?v=2",
          "alt": "Men's Black Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "46.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 3,
        "product_id": 15961085247872
      },
      {
        "id": 59943375798659,
        "title": "Black / XL",
        "option1": "Black",
        "option2": "XL",
        "option3": null,
        "sku": "NN500-BLK-XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990101,
          "src": "/images/products/mens-cargo-black.jpg?v=2",
          "alt": "Men's Black Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "46.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 4,
        "product_id": 15961085247872
      },
      {
        "id": 59943375798660,
        "title": "Black / 2XL",
        "option1": "Black",
        "option2": "2XL",
        "option3": null,
        "sku": "NN500-BLK-2XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990101,
          "src": "/images/products/mens-cargo-black.jpg?v=2",
          "alt": "Men's Black Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "52.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 5,
        "product_id": 15961085247872
      },
      {
        "id": 59943375798661,
        "title": "Black / 3XL",
        "option1": "Black",
        "option2": "3XL",
        "option3": null,
        "sku": "NN500-BLK-3XL",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 990101,
          "src": "/images/products/mens-cargo-black.jpg?v=2",
          "alt": "Men's Black Stretch Cargo Trousers - Black"
        },
        "available": true,
        "price": "52.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 6,
        "product_id": 15961085247872
      }
    ],
    "images": [
      {
        "id": 990101,
        "src": "/images/products/mens-cargo-black.jpg?v=2",
        "alt": "Men's Black Stretch Cargo Trousers - SWPA Crest"
      }
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Black"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "S",
          "M",
          "L",
          "XL",
          "2XL",
          "3XL"
        ]
      }
    ],
    "featuredImage": "/images/products/mens-cargo-black.jpg?v=2",
    "startingPrice": "46.99"
  },
  {
    "id": 15961082921344,
    "title": "SWPA Snood",
    "handle": "swpa-snood",
    "body_html": "<p><strong>SWPA Snood</strong></p>\n<p>A pitch-black seamless multi-use neck gaiter featuring the centered Southwest Patriots Alliance lion crest. Wear it as a snood, neck warmer, headband, bandana or non-medical face covering.</p>\n<ul>\n<li>One size fits all â€” seamless tubular design for comfort</li>\n<li>100% breathable microfibre polyester</li>\n<li>Full-coverage dye-sublimation print in deep black with crisp centered SWPA crest</li>\n<li>Machine washable, quick-drying and reusable</li>\n<li><strong>Separate Postage &amp; 5-Day Production:</strong> Custom dye-sublimation takes <strong>5 working days</strong> to produce and dispatches from a <strong>second supplier</strong>. If ordered alongside hoodies or other items, your snood will arrive in <strong>separate postage on a different day later</strong> (at no extra shipping cost).</li>\n</ul>\n<p><small>Note: Because of the all-over dye-sublimation process, subtle print creasing along natural fold lines is normal. This product is not personal protective equipment (PPE) or a medical face covering.</small></p>",
    "published_at": "2026-09-22T03:49:42+01:00",
    "created_at": "2026-09-22T03:49:35+01:00",
    "updated_at": "2026-11-28T18:05:00+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Snoods & Neck Gaiters",
    "tags": [
      "Accessories",
      "Black",
      "Neck Gaiter",
      "One Size",
      "Snood",
      "SWPA"
    ],
    "variants": [
      {
        "id": 59943368327552,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "option3": null,
        "sku": "BB900-WHI",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": {
          "id": 87061928345984,
          "product_id": 15961082921344,
          "position": 1,
          "created_at": "2026-09-22T03:49:36+01:00",
          "updated_at": "2026-11-28T18:05:00+00:00",
          "alt": "SWPA Snood - Pitch Black with Centered Crest",
          "width": 1200,
          "height": 1200,
          "src": "/images/products/swpa-snood-black.jpg",
          "variant_ids": [
            59943368327552
          ]
        },
        "available": true,
        "price": "14.99",
        "grams": 50,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15961082921344,
        "created_at": "2026-09-22T03:49:41+01:00",
        "updated_at": "2026-11-28T18:05:00+00:00",
        "old_price": "9.99",
        "exact_new_price": "13.69"
      }
    ],
    "images": [
      {
        "id": 87061928345984,
        "created_at": "2026-09-22T03:49:36+01:00",
        "position": 1,
        "updated_at": "2026-11-28T18:05:00+00:00",
        "product_id": 15961082921344,
        "variant_ids": [
          59943368327552
        ],
        "src": "/images/products/swpa-snood-black.jpg",
        "width": 1200,
        "height": 1200
      }
    ],
    "options": [
      {
        "name": "Title",
        "position": 1,
        "values": [
          "Default Title"
        ]
      }
    ],
    "featuredImage": "/images/products/swpa-snood-black.jpg",
    "startingPrice": "14.99"
  },
  {
    "id": 15961026691456,
    "title": "SWPA Classic Crest Weatherproof Car Sticker â€“ 3Ã—4in",
    "handle": "swpa-weatherproof-car-sticker-3-4in",
    "body_html": "<p>Small SWPA kiss-cut vinyl sticker suitable for cars, windows and other smooth surfaces. Waterproof and designed for outdoor use for up to 18 months.</p>",
    "published_at": "2026-09-22T02:58:59+01:00",
    "created_at": "2026-09-22T01:56:04+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "3x4",
      "Accessories",
      "Car Sticker",
      "SWPA",
      "Vinyl Sticker"
    ],
    "variants": [
      {
        "id": 59943222378880,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "option3": null,
        "sku": "STICKER-DC-W-75x100mm",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": null,
        "available": true,
        "price": "4.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15961026691456,
        "created_at": "2026-09-22T01:56:04+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "4.99",
        "exact_new_price": "8.54"
      }
    ],
    "images": [
      {
        "id": 87061623931264,
        "created_at": "2026-09-22T03:22:03+01:00",
        "position": 1,
        "updated_at": "2026-09-22T03:22:06+01:00",
        "product_id": 15961026691456,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-classic-crest-sew-on-patch_de11e2b5-eede-48d2-83f2-48cf4bf2b41f.png?v=1790043726",
        "width": 1254,
        "height": 1254
      }
    ],
    "options": [
      {
        "name": "Title",
        "position": 1,
        "values": [
          "Default Title"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-classic-crest-sew-on-patch_de11e2b5-eede-48d2-83f2-48cf4bf2b41f.png?v=1790043726",
    "startingPrice": "4.99"
  },
  {
    "id": 15961044550016,
    "title": "SWPA â€œStop the Boatsâ€ Rectangular Car Sticker",
    "handle": "swpa-stop-the-boats-rectangular-car-sticker",
    "body_html": "<p>Rectangular SWPA car sticker featuring the â€œStop the Boatsâ€ design with a Union Jack background, masked megaphone figure and British heraldic details. Vinyl sticker suitable for cars, windows and other smooth surfaces. Waterproof and designed for outdoor use for up to 18 months.</p>",
    "published_at": "2026-09-22T02:58:55+01:00",
    "created_at": "2026-09-22T02:43:54+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "British",
      "Car Sticker",
      "Rectangle",
      "Stop the Boats",
      "SWPA",
      "Vinyl Sticker"
    ],
    "variants": [
      {
        "id": 59943309902208,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "option3": null,
        "sku": "STICKER-DC-W-75x100mm",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": null,
        "available": true,
        "price": "4.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15961044550016,
        "created_at": "2026-09-22T02:43:54+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "4.99",
        "exact_new_price": "8.54"
      }
    ],
    "images": [
      {
        "id": 87061507703168,
        "created_at": "2026-09-22T02:43:09+01:00",
        "position": 1,
        "updated_at": "2026-09-22T02:43:12+01:00",
        "product_id": 15961044550016,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-stop-the-boats-rectangle-car-sticker.png?v=1790041392",
        "width": 1448,
        "height": 1086
      }
    ],
    "options": [
      {
        "name": "Title",
        "position": 1,
        "values": [
          "Default Title"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-stop-the-boats-rectangle-car-sticker.png?v=1790041392",
    "startingPrice": "4.99"
  },
  {
    "id": 15961044484480,
    "title": "SWPA â€œWhose Streets? Our Streets!â€ Car Sticker",
    "handle": "swpa-whose-streets-our-streets-car-sticker",
    "body_html": "<p>SWPA car sticker featuring the â€œWhose Streets? Our Streets!â€ design with a Union Jack background, masked megaphone figure and British heraldic details. Kiss-cut vinyl sticker suitable for cars, windows and other smooth surfaces. Waterproof and designed for outdoor use for up to 18 months.</p>",
    "published_at": "2026-09-22T02:58:54+01:00",
    "created_at": "2026-09-22T02:43:48+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "British",
      "Car Sticker",
      "SWPA",
      "Vinyl Sticker",
      "Whose Streets"
    ],
    "variants": [
      {
        "id": 59943309836672,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "option3": null,
        "sku": "STICKER-DC-W-75x100mm",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": null,
        "available": true,
        "price": "4.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15961044484480,
        "created_at": "2026-09-22T02:43:48+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "4.99",
        "exact_new_price": "8.54"
      }
    ],
    "images": [
      {
        "id": 87061507309952,
        "created_at": "2026-09-22T02:42:53+01:00",
        "position": 1,
        "updated_at": "2026-09-22T02:42:56+01:00",
        "product_id": 15961044484480,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-whose-streets-our-streets-car-sticker.png?v=1790041376",
        "width": 1254,
        "height": 1254
      }
    ],
    "options": [
      {
        "name": "Title",
        "position": 1,
        "values": [
          "Default Title"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-whose-streets-our-streets-car-sticker.png?v=1790041376",
    "startingPrice": "4.99"
  },
  {
    "id": 15961044517248,
    "title": "SWPA â€œStop the Boatsâ€ Round Car Sticker",
    "handle": "swpa-stop-the-boats-round-car-sticker",
    "body_html": "<p>Round SWPA car sticker featuring the â€œStop the Boatsâ€ design with a Union Jack background, masked megaphone figure and British heraldic details. Vinyl sticker suitable for cars, windows and other smooth surfaces. Waterproof and designed for outdoor use for up to 18 months.</p>",
    "published_at": "2026-09-22T02:58:53+01:00",
    "created_at": "2026-09-22T02:43:51+01:00",
    "updated_at": "2026-11-13T23:30:50+00:00",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "British",
      "Car Sticker",
      "Round",
      "Stop the Boats",
      "SWPA",
      "Vinyl Sticker"
    ],
    "variants": [
      {
        "id": 59943309869440,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "option3": null,
        "sku": "STICKER-DC-W-75x100mm",
        "requires_shipping": true,
        "taxable": true,
        "featured_image": null,
        "available": true,
        "price": "4.99",
        "grams": 0,
        "compare_at_price": null,
        "position": 1,
        "product_id": 15961044517248,
        "created_at": "2026-09-22T02:43:51+01:00",
        "updated_at": "2026-11-13T23:30:50+00:00",
        "old_price": "4.99",
        "exact_new_price": "8.54"
      }
    ],
    "images": [
      {
        "id": 87061507506560,
        "created_at": "2026-09-22T02:43:01+01:00",
        "position": 1,
        "updated_at": "2026-09-22T02:43:04+01:00",
        "product_id": 15961044517248,
        "variant_ids": [],
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-stop-the-boats-round-car-sticker.png?v=1790041384",
        "width": 1254,
        "height": 1254
      }
    ],
    "options": [
      {
        "name": "Title",
        "position": 1,
        "values": [
          "Default Title"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-stop-the-boats-round-car-sticker.png?v=1790041384",
    "startingPrice": "4.99"
  },
  {
    "id": 15960998871424,
    "title": "SWPA Bag for Life - Long Handles",
    "handle": "swpa-bag-for-life-long-handles",
    "body_html": "<p><b>Material:Â </b>100% cotton.</p>\n\n<ul>\n\t<li>Carry/shoulder straps (67cm long).</li>\n\t<li>Capacity 10 litres.</li>\n</ul>\n\n<p><b>Weight:Â </b>140 gsm.</p>\n",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [],
    "variants": [
      {
        "id": 59943132496256,
        "title": "Black",
        "sku": "W101-BLK",
        "price": "11.99",
        "old_price": "7.99",
        "exact_new_price": "11.63",
        "option1": "Black",
        "option2": null,
        "option3": null,
        "available": true,
        "featured_image": {
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-893edb350b8410a1315c1d59daf14b38.png?v=1790029624",
          "alt": "SWPA Bag for Life - Long Handles"
        },
        "requires_shipping": true,
        "taxable": true
      }
    ],
    "images": [
      {
        "id": 1,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-893edb350b8410a1315c1d59daf14b38.png?v=1790029624",
        "alt": "SWPA Bag for Life - Long Handles"
      }
    ],
    "options": [
      {
        "name": "Title",
        "position": 1,
        "values": [
          "Default Title"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-893edb350b8410a1315c1d59daf14b38.png?v=1790029624",
    "startingPrice": "11.99"
  },
  {
    "id": 15960998412672,
    "title": "SWPA Bottle Opener Keyring",
    "handle": "swpa-bottle-opener-keyring",
    "body_html": "",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [],
    "variants": [
      {
        "id": 59943130726784,
        "title": "White",
        "sku": "BOTTLE-OP-WHI",
        "price": "9.99",
        "old_price": "5.99",
        "exact_new_price": "9.57",
        "option1": "White",
        "option2": null,
        "option3": null,
        "available": true,
        "featured_image": {
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bbdbb703d2b2b7745ece552a7d7bdecf.png?v=1790029285",
          "alt": "SWPA Bottle Opener Keyring"
        },
        "requires_shipping": true,
        "taxable": true
      }
    ],
    "images": [
      {
        "id": 1,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bbdbb703d2b2b7745ece552a7d7bdecf.png?v=1790029285",
        "alt": "SWPA Bottle Opener Keyring"
      }
    ],
    "options": [
      {
        "name": "Title",
        "position": 1,
        "values": [
          "Default Title"
        ]
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bbdbb703d2b2b7745ece552a7d7bdecf.png?v=1790029285",
    "startingPrice": "9.99"
  },
  {
    "id": 15980001000001,
    "title": "SWPA Classic Pullover Hoodie",
    "handle": "swpa-classic-pullover-hoodie",
    "body_html": "<p>Heavyweight 2-sided pullover hoodie featuring the official Southwest Patriots Alliance crest on the chest and a full-dimension crest printed large across the back.</p><ul><li>Double-sided print (Chest crest + oversized back crest)</li><li>Front kangaroo pouch pocket</li><li>Double fabric hood with self-colour drawcords</li><li>Ribbed cuffs and hem</li><li>Soft cotton-faced fabric</li></ul><p><b>Weight:</b> 280 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Pullover",
      "SWPA",
      "Unisex",
      "Classic"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 86982128140672,
        "position": 1,
        "alt": "SWPA Classic Pullover Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424"
      },
      {
        "id": 86982128140673,
        "position": 2,
        "alt": "SWPA Classic Pullover Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/classic-pullover-hoodie-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610000101,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-S",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "32.99",
        "exact_new_price": "36.99",
        "featured_image": {
          "id": 86982128140672,
          "position": 1,
          "alt": "SWPA Classic Pullover Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424"
        }
      },
      {
        "id": 610000102,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-M",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "32.99",
        "exact_new_price": "36.99",
        "featured_image": {
          "id": 86982128140672,
          "position": 1,
          "alt": "SWPA Classic Pullover Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424"
        }
      },
      {
        "id": 610000103,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-L",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "32.99",
        "exact_new_price": "36.99",
        "featured_image": {
          "id": 86982128140672,
          "position": 1,
          "alt": "SWPA Classic Pullover Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424"
        }
      },
      {
        "id": 610000104,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "32.99",
        "exact_new_price": "36.99",
        "featured_image": {
          "id": 86982128140672,
          "position": 1,
          "alt": "SWPA Classic Pullover Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424"
        }
      },
      {
        "id": 610000105,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-2XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "32.99",
        "exact_new_price": "36.99",
        "featured_image": {
          "id": 86982128140672,
          "position": 1,
          "alt": "SWPA Classic Pullover Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424"
        }
      },
      {
        "id": 610000106,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH001-DBL-3XL",
        "price": "39.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "35.99",
        "exact_new_price": "39.99",
        "featured_image": {
          "id": 86982128140672,
          "position": 1,
          "alt": "SWPA Classic Pullover Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424"
        }
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-d82f3dfcb50eff239e3a86199f956afe.png?v=1789638424",
    "startingPrice": "39.99"
  },
  {
    "id": 15980001000002,
    "title": "SWPA Printed Zip-Up Hoodie",
    "handle": "swpa-printed-zip-up-hoodie",
    "body_html": "<p>Premium full zip hoodie featuring the official Southwest Patriots Alliance crest on the left chest.</p><ul><li>Full length covered front zip</li><li>Double fabric hood with matching drawcords</li><li>Front split pouch pockets</li><li>Twin needle stitching detail</li><li>Soft brushed fleece interior</li></ul><p><b>Weight:</b> 280 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Zip-Up",
      "SWPA",
      "Unisex"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 87060764721536,
        "position": 1,
        "alt": "SWPA Printed Zip-Up Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604"
      }
    ],
    "variants": [
      {
        "id": 610000201,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "STSU207-BLK-S",
        "price": "41.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "37.99",
        "exact_new_price": "37.99",
        "featured_image": {
          "id": 87060764721536,
          "position": 1,
          "alt": "SWPA Printed Zip-Up Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604"
        }
      },
      {
        "id": 610000202,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "STSU207-BLK-M",
        "price": "41.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "37.99",
        "exact_new_price": "37.99",
        "featured_image": {
          "id": 87060764721536,
          "position": 1,
          "alt": "SWPA Printed Zip-Up Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604"
        }
      },
      {
        "id": 610000203,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "STSU207-BLK-L",
        "price": "41.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "37.99",
        "exact_new_price": "37.99",
        "featured_image": {
          "id": 87060764721536,
          "position": 1,
          "alt": "SWPA Printed Zip-Up Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604"
        }
      },
      {
        "id": 610000204,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "STSU207-BLK-XL",
        "price": "41.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "37.99",
        "exact_new_price": "37.99",
        "featured_image": {
          "id": 87060764721536,
          "position": 1,
          "alt": "SWPA Printed Zip-Up Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604"
        }
      },
      {
        "id": 610000205,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "STSU207-BLK-2XL",
        "price": "41.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "37.99",
        "exact_new_price": "37.99",
        "featured_image": {
          "id": 87060764721536,
          "position": 1,
          "alt": "SWPA Printed Zip-Up Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604"
        }
      },
      {
        "id": 610000206,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "STSU207-BLK-3XL",
        "price": "41.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "37.99",
        "exact_new_price": "37.99",
        "featured_image": {
          "id": 87060764721536,
          "position": 1,
          "alt": "SWPA Printed Zip-Up Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604"
        }
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7cff930099ccbc518d124ce9797fd172.png?v=1790031604",
    "startingPrice": "41.99"
  },
  {
    "id": 15980001000003,
    "title": "SWPA Classic T-Shirt",
    "handle": "swpa-classic-t-shirt",
    "body_html": "<p>Premium heavyweight 2-sided ringspun cotton t-shirt featuring the high-definition Southwest Patriots Alliance crest on the chest and an oversized full-dimension crest on the back.</p><ul><li>Double-sided print (Chest crest + oversized back crest)</li><li>100% ringspun combed cotton</li><li>Classic crew neck fit</li><li>Taped neck and shoulders for durability</li><li>Soft-touch feel and breathable finish</li></ul><p><b>Weight:</b> 180 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "tags": [
      "T-Shirt",
      "Tees",
      "Men's",
      "SWPA",
      "Unisex",
      "Cotton"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 86982214582656,
        "position": 1,
        "alt": "SWPA Classic T-Shirt Front",
        "width": 1024,
        "height": 1200,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666"
      },
      {
        "id": 86982214582657,
        "position": 2,
        "alt": "SWPA Classic T-Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/classic-t-shirt-back.webp?v=2"
      }
    ],
    "variants": [
      {
        "id": 610000301,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-S",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 86982214582656,
          "position": 1,
          "alt": "SWPA Classic T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666"
        }
      },
      {
        "id": 610000302,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-M",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 86982214582656,
          "position": 1,
          "alt": "SWPA Classic T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666"
        }
      },
      {
        "id": 610000303,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-L",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 86982214582656,
          "position": 1,
          "alt": "SWPA Classic T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666"
        }
      },
      {
        "id": 610000304,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 86982214582656,
          "position": 1,
          "alt": "SWPA Classic T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666"
        }
      },
      {
        "id": 610000305,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-2XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 86982214582656,
          "position": 1,
          "alt": "SWPA Classic T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666"
        }
      },
      {
        "id": 610000306,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "STTU964-BLK-3XL",
        "price": "21.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 86982214582656,
          "position": 1,
          "alt": "SWPA Classic T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666"
        }
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-19ea01b03007700e63351115a35f8aa2.png?v=1789638666",
    "startingPrice": "21.99"
  },
  {
    "id": 15980001000004,
    "title": "SWPA Women's Fitted T-Shirt",
    "handle": "swpa-womens-fitted-t-shirt",
    "body_html": "<p>Tailored 2-sided women's fitted ringspun cotton t-shirt featuring the Southwest Patriots Alliance crest on the left chest and a large full-dimension crest across the back.</p><ul><li>Double-sided print (Chest crest + oversized back crest)</li><li>100% semi-combed ringspun cotton</li><li>Fitted silhouette with side seams</li><li>Flattering ribbed collar and cap sleeves</li><li>Ultra soft and lightweight feel</li></ul><p><b>Weight:</b> 150 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "tags": [
      "T-Shirt",
      "Tees",
      "Women's",
      "SWPA",
      "Fitted"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 86982425182592,
        "position": 1,
        "alt": "SWPA Women's Fitted T-Shirt Front",
        "width": 1024,
        "height": 1200,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-0bdd04944c9ad900c6b64ad0a4fc043a.png?v=1789639343"
      },
      {
        "id": 86982425182593,
        "position": 2,
        "alt": "SWPA Women's Fitted T-Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/womens-fitted-t-shirt-back.webp?v=2"
      }
    ],
    "variants": [
      {
        "id": 610000401,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-S",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "20.99",
        "exact_new_price": "20.99",
        "featured_image": {
          "id": 86982425182592,
          "position": 1,
          "alt": "SWPA Women's Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-0bdd04944c9ad900c6b64ad0a4fc043a.png?v=1789639343"
        }
      },
      {
        "id": 610000402,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-M",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "20.99",
        "exact_new_price": "20.99",
        "featured_image": {
          "id": 86982425182592,
          "position": 1,
          "alt": "SWPA Women's Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-0bdd04944c9ad900c6b64ad0a4fc043a.png?v=1789639343"
        }
      },
      {
        "id": 610000403,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-L",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "20.99",
        "exact_new_price": "20.99",
        "featured_image": {
          "id": 86982425182592,
          "position": 1,
          "alt": "SWPA Women's Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-0bdd04944c9ad900c6b64ad0a4fc043a.png?v=1789639343"
        }
      },
      {
        "id": 610000404,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-XL",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "20.99",
        "exact_new_price": "20.99",
        "featured_image": {
          "id": 86982425182592,
          "position": 1,
          "alt": "SWPA Women's Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-0bdd04944c9ad900c6b64ad0a4fc043a.png?v=1789639343"
        }
      },
      {
        "id": 610000405,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-2XL",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "20.99",
        "exact_new_price": "20.99",
        "featured_image": {
          "id": 86982425182592,
          "position": 1,
          "alt": "SWPA Women's Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-0bdd04944c9ad900c6b64ad0a4fc043a.png?v=1789639343"
        }
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-0bdd04944c9ad900c6b64ad0a4fc043a.png?v=1789639343",
    "startingPrice": "24.99"
  },
  {
    "id": 15980001000015,
    "title": "SWPA Women's Lioness Fitted T-Shirt",
    "handle": "swpa-womens-lioness-t-shirt",
    "body_html": "<p>Tailored 2-sided women's fitted ringspun cotton t-shirt featuring the official SW Patriots Women Lioness crest on the chest and an oversized lioness crest printed large across the back.</p><ul><li>Double-sided print (Left chest Lioness crest + oversized back Lioness crest)</li><li>100% semi-combed ringspun cotton</li><li>Fitted silhouette with side seams</li><li>Flattering ribbed collar and cap sleeves</li><li>Ultra soft and lightweight feel</li></ul><p><b>Weight:</b> 150 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "tags": [
      "T-Shirt",
      "Tees",
      "Women's",
      "SWPA",
      "Lioness",
      "Fitted"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 870619950001,
        "position": 1,
        "alt": "SWPA Women's Lioness Fitted T-Shirt Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/womens-lioness-tee-front.webp?v=2"
      },
      {
        "id": 870619950002,
        "position": 2,
        "alt": "SWPA Women's Lioness Fitted T-Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/womens-lioness-tee-back.webp?v=2"
      }
    ],
    "variants": [
      {
        "id": 610001501,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-S",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 870619950001,
          "position": 1,
          "alt": "SWPA Women's Lioness Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-lioness-tee-front.webp?v=2"
        }
      },
      {
        "id": 610001502,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-M",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 870619950001,
          "position": 1,
          "alt": "SWPA Women's Lioness Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-lioness-tee-front.webp?v=2"
        }
      },
      {
        "id": 610001503,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-L",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 870619950001,
          "position": 1,
          "alt": "SWPA Women's Lioness Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-lioness-tee-front.webp?v=2"
        }
      },
      {
        "id": 610001504,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-XL",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 870619950001,
          "position": 1,
          "alt": "SWPA Women's Lioness Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-lioness-tee-front.webp?v=2"
        }
      },
      {
        "id": 610001505,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "GD72-BLK-2XL",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 870619950001,
          "position": 1,
          "alt": "SWPA Women's Lioness Fitted T-Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/womens-lioness-tee-front.webp?v=2"
        }
      }
    ],
    "featuredImage": "/images/products/womens-lioness-tee-front.webp?v=2",
    "startingPrice": "24.99"
  },
  {
    "id": 15980001000005,
    "title": "SWPA Classic Polo Shirt",
    "handle": "swpa-classic-polo-shirt",
    "body_html": "<p>Heavyweight 2-sided organic pique polo shirt featuring the printed Southwest Patriots Alliance crest on the left chest and a large full-dimension crest across the back.</p><ul><li>Double-sided print (Left chest DTF crest + oversized back crest)</li><li>100% organic combed ringspun cotton pique</li><li>Two-button placket with dyed-to-match buttons</li><li>Flat knit ribbed collar and cuffs</li><li>Side seam vents for unrestricted movement</li></ul><p><b>Weight:</b> 240 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "Polo Shirts",
    "tags": [
      "Polo",
      "Men's",
      "SWPA",
      "Unisex",
      "Polo Shirts"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 87060619166080,
        "position": 1,
        "alt": "SWPA Classic Polo Shirt Front",
        "width": 1024,
        "height": 1200,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444"
      },
      {
        "id": 87060619166081,
        "position": 2,
        "alt": "SWPA Classic Polo Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/classic-polo-back.webp?v=2"
      }
    ],
    "variants": [
      {
        "id": 610000501,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "EMB-STPU222-BLK-S",
        "price": "34.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 87060619166080,
          "position": 1,
          "alt": "SWPA Classic Polo Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444"
        }
      },
      {
        "id": 610000502,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "EMB-STPU222-BLK-M",
        "price": "34.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 87060619166080,
          "position": 1,
          "alt": "SWPA Classic Polo Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444"
        }
      },
      {
        "id": 610000503,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "EMB-STPU222-BLK-L",
        "price": "34.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 87060619166080,
          "position": 1,
          "alt": "SWPA Classic Polo Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444"
        }
      },
      {
        "id": 610000504,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "EMB-STPU222-BLK-XL",
        "price": "34.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 87060619166080,
          "position": 1,
          "alt": "SWPA Classic Polo Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444"
        }
      },
      {
        "id": 610000505,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "EMB-STPU222-BLK-2XL",
        "price": "34.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "16.99",
        "exact_new_price": "16.99",
        "featured_image": {
          "id": 87060619166080,
          "position": 1,
          "alt": "SWPA Classic Polo Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444"
        }
      },
      {
        "id": 610000506,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "EMB-STPU222-BLK-3XL",
        "price": "34.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "17.99",
        "exact_new_price": "17.99",
        "featured_image": {
          "id": 87060619166080,
          "position": 1,
          "alt": "SWPA Classic Polo Shirt Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444"
        }
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-7b612dc40f58625e6eb59397cc0ead1f.png?v=1790029444",
    "startingPrice": "34.99"
  },
  {
    "id": 15980001000007,
    "title": "SWPA Leg Joggers",
    "handle": "swpa-leg-joggers",
    "body_html": "<p>Heavyweight fleece straight leg sweatpants featuring the vertical SWPA sword & crest graphic boldly printed down the leg.</p><ul><li>Striking vertical SWPA sword print on the right leg</li><li>Elasticated waistband with inner drawcord</li><li>Side entry pockets</li><li>Straight hem leg opening</li></ul><p><b>Weight:</b> 280 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Bottoms",
      "SWPA",
      "Unisex",
      "Pants"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 87060580336000,
        "position": 1,
        "alt": "SWPA Leg Joggers Front",
        "width": 1024,
        "height": 1200,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783"
      }
    ],
    "variants": [
      {
        "id": 610000701,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-S",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "33.99",
        "exact_new_price": "33.99",
        "featured_image": {
          "id": 87060580336000,
          "position": 1,
          "alt": "SWPA Leg Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783"
        }
      },
      {
        "id": 610000702,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-M",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "33.99",
        "exact_new_price": "33.99",
        "featured_image": {
          "id": 87060580336000,
          "position": 1,
          "alt": "SWPA Leg Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783"
        }
      },
      {
        "id": 610000703,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-L",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "33.99",
        "exact_new_price": "33.99",
        "featured_image": {
          "id": 87060580336000,
          "position": 1,
          "alt": "SWPA Leg Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783"
        }
      },
      {
        "id": 610000704,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "33.99",
        "exact_new_price": "33.99",
        "featured_image": {
          "id": 87060580336000,
          "position": 1,
          "alt": "SWPA Leg Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783"
        }
      },
      {
        "id": 610000705,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-2XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "33.99",
        "exact_new_price": "33.99",
        "featured_image": {
          "id": 87060580336000,
          "position": 1,
          "alt": "SWPA Leg Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783"
        }
      },
      {
        "id": 610000706,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH128-DBL-3XL",
        "price": "35.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "33.99",
        "exact_new_price": "33.99",
        "featured_image": {
          "id": 87060580336000,
          "position": 1,
          "alt": "SWPA Leg Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783"
        }
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-77ad9ef43ec55bdb195caadb06999525.png?v=1790028783",
    "startingPrice": "35.99"
  },
  {
    "id": 15980001000008,
    "title": "SWPA Printed Cuffed Joggers",
    "handle": "swpa-printed-cuffed-joggers",
    "body_html": "<p>Premium cuffed sweatpants with elasticated ankle cuffs and the full vertical SWPA sword graphic printed down the leg.</p><ul><li>Elasticated ribbed ankle cuffs</li><li>Elasticated waistband with metal-tipped drawstrings</li><li>Bold vertical SWPA sword artwork printed on the leg</li><li>Deep side pockets and back pocket</li></ul><p><b>Weight:</b> 300 gsm</p>",
    "vendor": "SWPA Merch",
    "product_type": "Joggers",
    "tags": [
      "Joggers",
      "Cuffed Joggers",
      "Bottoms",
      "SWPA",
      "Unisex",
      "Pants"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large",
          "3X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 87061324136832,
        "position": 1,
        "alt": "SWPA Printed Cuffed Joggers Front",
        "width": 1024,
        "height": 1200,
        "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680"
      }
    ],
    "variants": [
      {
        "id": 610000801,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-S",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "40.99",
        "exact_new_price": "40.99",
        "featured_image": {
          "id": 87061324136832,
          "position": 1,
          "alt": "SWPA Printed Cuffed Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680"
        }
      },
      {
        "id": 610000802,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-M",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "40.99",
        "exact_new_price": "40.99",
        "featured_image": {
          "id": 87061324136832,
          "position": 1,
          "alt": "SWPA Printed Cuffed Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680"
        }
      },
      {
        "id": 610000803,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-L",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "40.99",
        "exact_new_price": "40.99",
        "featured_image": {
          "id": 87061324136832,
          "position": 1,
          "alt": "SWPA Printed Cuffed Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680"
        }
      },
      {
        "id": 610000804,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "40.99",
        "exact_new_price": "40.99",
        "featured_image": {
          "id": 87061324136832,
          "position": 1,
          "alt": "SWPA Printed Cuffed Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680"
        }
      },
      {
        "id": 610000805,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-2XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "40.99",
        "exact_new_price": "40.99",
        "featured_image": {
          "id": 87061324136832,
          "position": 1,
          "alt": "SWPA Printed Cuffed Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680"
        }
      },
      {
        "id": 610000806,
        "title": "3X-Large",
        "option1": "3X-Large",
        "option2": null,
        "option3": null,
        "sku": "STBU185-BLK-3XL",
        "price": "44.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "old_price": "40.99",
        "exact_new_price": "40.99",
        "featured_image": {
          "id": 87061324136832,
          "position": 1,
          "alt": "SWPA Printed Cuffed Joggers Front",
          "width": 1024,
          "height": 1200,
          "src": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680"
        }
      }
    ],
    "featuredImage": "https://cdn.shopify.com/s/files/1/1020/0249/1776/files/mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f-3052-4a6f-a263-99512f88ef1b.png?v=1790037680",
    "startingPrice": "44.99"
  },
  {
    "id": 15980001000010,
    "title": "SWPA Classic Crest 11oz Mug",
    "handle": "swpa-classic-crest-mug",
    "body_html": "<p>Heavyweight glossy white 11oz ceramic mug featuring the official Southwest Patriots Alliance lion crest printed crisp on both sides.</p><ul><li>11oz (325ml) high-gloss white ceramic</li><li>Double-sided full-colour dye-sublimation print (visible for left &amp; right-handed drinkers)</li><li>Dishwasher and microwave safe</li><li>Dispatched in smash-proof protective packaging</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Mug",
      "Homeware",
      "SWPA"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "11oz"
        ]
      }
    ],
    "images": [
      {
        "id": 87061990001,
        "position": 1,
        "alt": "SWPA Classic Crest 11oz Ceramic Mug",
        "width": 1200,
        "height": 1200,
        "src": "/images/products/mug-classic-crest.jpg"
      }
    ],
    "variants": [
      {
        "id": 610001001,
        "title": "11oz",
        "option1": "11oz",
        "option2": null,
        "option3": null,
        "sku": "MUG-CER-WHI",
        "price": "9.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 87061990001,
          "position": 1,
          "alt": "SWPA Classic Crest 11oz Ceramic Mug",
          "width": 1200,
          "height": 1200,
          "src": "/images/products/mug-classic-crest.jpg"
        }
      }
    ],
    "featuredImage": "/images/products/mug-classic-crest.jpg",
    "startingPrice": "9.99"
  },
  {
    "id": 15980001000011,
    "title": "SWPA Women's Lioness 11oz Mug",
    "handle": "swpa-womens-lioness-mug",
    "body_html": "<p>Heavyweight glossy white 11oz ceramic mug featuring the official SW Patriots Women Lioness crest printed crisp on both sides.</p><ul><li>11oz (325ml) high-gloss white ceramic</li><li>Double-sided full-colour dye-sublimation print (visible for left &amp; right-handed drinkers)</li><li>Dishwasher and microwave safe</li><li>Dispatched in smash-proof protective packaging</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Mug",
      "Women's",
      "Lioness",
      "Homeware",
      "SWPA"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "11oz"
        ]
      }
    ],
    "images": [
      {
        "id": 87061990002,
        "position": 1,
        "alt": "SWPA Women's Lioness 11oz Ceramic Mug",
        "width": 1200,
        "height": 1200,
        "src": "/images/products/mug-womens-lioness.jpg"
      }
    ],
    "variants": [
      {
        "id": 610001101,
        "title": "11oz",
        "option1": "11oz",
        "option2": null,
        "option3": null,
        "sku": "MUG-CER-WHI",
        "price": "9.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 87061990002,
          "position": 1,
          "alt": "SWPA Women's Lioness 11oz Ceramic Mug",
          "width": 1200,
          "height": 1200,
          "src": "/images/products/mug-womens-lioness.jpg"
        }
      }
    ],
    "featuredImage": "/images/products/mug-womens-lioness.jpg",
    "startingPrice": "9.99"
  },
  {
    "id": 15980001000012,
    "title": "SWPA \"One Faith, One Nation\" 11oz Mug",
    "handle": "swpa-one-nation-mug",
    "body_html": "<p>Heavyweight glossy white 11oz ceramic mug featuring the full Southwest Patriots Alliance â€” One Faith, One Nation, One People crest printed crisp on both sides.</p><ul><li>11oz (325ml) high-gloss white ceramic</li><li>Double-sided full-colour dye-sublimation print (visible for left &amp; right-handed drinkers)</li><li>Dishwasher and microwave safe</li><li>Dispatched in smash-proof protective packaging</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Accessories",
      "Mug",
      "Homeware",
      "SWPA"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "11oz"
        ]
      }
    ],
    "images": [
      {
        "id": 87061990003,
        "position": 1,
        "alt": "SWPA One Faith One Nation 11oz Ceramic Mug",
        "width": 1200,
        "height": 1200,
        "src": "/images/products/mug-one-nation.jpg"
      }
    ],
    "variants": [
      {
        "id": 610001201,
        "title": "11oz",
        "option1": "11oz",
        "option2": null,
        "option3": null,
        "sku": "MUG-CER-WHI",
        "price": "9.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 87061990003,
          "position": 1,
          "alt": "SWPA One Faith One Nation 11oz Ceramic Mug",
          "width": 1200,
          "height": 1200,
          "src": "/images/products/mug-one-nation.jpg"
        }
      }
    ],
    "featuredImage": "/images/products/mug-one-nation.jpg",
    "startingPrice": "9.99"
  },
  {
    "id": 15980001000021,
    "title": "SWPA Classic Crest Cap",
    "handle": "swpa-classic-trucker-cap",
    "body_html": "<p>Premium lightweight outdoor cap made from 100% recycled quick-dry nylon, featuring the crisp DTF-printed Southwest Patriots Alliance Classic Crest on the front panel.</p><ul><li>Unstructured mid-profile single front panel</li><li>100% recycled quick-dry nylon with tonal under-peak lining</li><li>Adjustable plastic snapback closure (One Size Fits All)</li><li>Crisp high-definition DTF front print</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Cap",
      "Accessories",
      "Men's",
      "Unisex",
      "SWPA"
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Black"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002111,
        "product_id": 15980001000021,
        "position": 1,
        "alt": "SWPA Classic Crest Cap Black",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/cap-surf-classic-black.webp?v=2"
      }
    ],
    "variants": [
      {
        "id": 610002101,
        "product_id": 15980001000021,
        "title": "Black",
        "option1": "Black",
        "option2": null,
        "option3": null,
        "sku": "AS-1114-BLK",
        "price": "25.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002111,
          "product_id": 15980001000021,
          "position": 1,
          "alt": "SWPA Classic Crest Cap Black",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/cap-surf-classic-black.webp?v=2"
        }
      }
    ],
    "featuredImage": "/images/products/cap-surf-classic-black.webp?v=2",
    "startingPrice": "25.99"
  },
  {
    "id": 15980001000022,
    "title": "SWPA Women's Lioness Cap",
    "handle": "swpa-womens-lioness-trucker-cap",
    "body_html": "<p>Premium lightweight outdoor cap made from 100% recycled quick-dry nylon, featuring the crisp DTF-printed SW Patriots Women Lioness Crest on the front panel.</p><ul><li>Available in Bubblegum Pink &amp; Black</li><li>Unstructured mid-profile single front panel</li><li>100% recycled quick-dry nylon with tonal under-peak lining</li><li>Adjustable plastic snapback closure (One Size Fits All)</li><li>Crisp high-definition DTF front print</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Cap",
      "Accessories",
      "Women's",
      "Lioness",
      "SWPA"
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Bubblegum Pink",
          "Black"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002211,
        "product_id": 15980001000022,
        "position": 1,
        "alt": "SWPA Women's Lioness Cap Bubblegum Pink",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/cap-surf-lioness-pink.webp?v=2"
      },
      {
        "id": 8720002212,
        "product_id": 15980001000022,
        "position": 2,
        "alt": "SWPA Women's Lioness Cap Black",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/cap-surf-lioness-black.webp?v=2"
      }
    ],
    "variants": [
      {
        "id": 610002201,
        "product_id": 15980001000022,
        "title": "Bubblegum Pink",
        "option1": "Bubblegum Pink",
        "option2": null,
        "option3": null,
        "sku": "AS-1114-BUB",
        "price": "25.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002211,
          "product_id": 15980001000022,
          "position": 1,
          "alt": "SWPA Women's Lioness Cap Bubblegum Pink",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/cap-surf-lioness-pink.webp?v=2"
        }
      },
      {
        "id": 610002202,
        "product_id": 15980001000022,
        "title": "Black",
        "option1": "Black",
        "option2": null,
        "option3": null,
        "sku": "AS-1114-BLK",
        "price": "25.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002212,
          "product_id": 15980001000022,
          "position": 2,
          "alt": "SWPA Women's Lioness Cap Black",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/cap-surf-lioness-black.webp?v=2"
        }
      }
    ],
    "featuredImage": "/images/products/cap-surf-lioness-pink.webp?v=2",
    "startingPrice": "25.99"
  },
  {
    "id": 15980001000023,
    "title": "SWPA 14oz Stainless Steel Travel Mug",
    "handle": "swpa-stainless-travel-mug",
    "body_html": "<p>Insulated 14oz matte-white stainless steel travel mug featuring the full-colour Southwest Patriots Alliance crest printed on both sides.</p><ul><li>14oz durable stainless steel construction</li><li>Matte white finish with ergonomic black handle &amp; secure sip lid</li><li>Tapered base fits standard car cup holders</li><li>Hand wash recommended (not microwave safe)</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "tags": [
      "Mug",
      "Travel Mug",
      "Accessories",
      "SWPA",
      "Gift"
    ],
    "options": [
      {
        "name": "Style",
        "position": 1,
        "values": [
          "14oz Matte White"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002301,
        "product_id": 15980001000023,
        "position": 1,
        "alt": "SWPA 14oz Stainless Steel Travel Mug",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/travel-mug-classic-crest.webp?v=2"
      }
    ],
    "variants": [
      {
        "id": 610002301,
        "product_id": 15980001000023,
        "title": "14oz Matte White",
        "option1": "14oz Matte White",
        "option2": null,
        "option3": null,
        "sku": "TRA-STL-WHI",
        "price": "24.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002301,
          "product_id": 15980001000023,
          "position": 1,
          "alt": "SWPA 14oz Stainless Steel Travel Mug",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/travel-mug-classic-crest.webp?v=2"
        }
      }
    ],
    "featuredImage": "/images/products/travel-mug-classic-crest.webp?v=2",
    "startingPrice": "24.99"
  },
  {
    "id": 15980001000024,
    "title": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie",
    "handle": "swpa-heavyweight-440gsm-hoodie",
    "body_html": "<p><strong>Our thickest, heaviest winter hoodie â€” built at an ultra-heavy 440gsm weight</strong> (nearly 60% thicker than standard hoodies). Features the official SWPA Classic Crest on the chest and an oversized full-dimension crest across the back.</p><ul><li>Ultra-thick 440gsm brushed inner fleece (70% Ringspun Cotton / 30% Recycled Polyester)</li><li>Double-sided print (Chest crest + oversized back crest)</li><li>Oversized boxy streetwear fit with heavy ribbed cuffs &amp; hem</li><li>Structured three-panel double fabric hood (no drawcords)</li><li>Kangaroo pouch pocket with built-in inner phone pocket</li><li>Qualifies automatically for FREE Tracked UK Delivery</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Heavyweight",
      "440gsm",
      "Men's",
      "Unisex",
      "SWPA"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002401,
        "product_id": 15980001000024,
        "position": 1,
        "alt": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/heavy-440gsm-hoodie-front.webp"
      },
      {
        "id": 8720002402,
        "product_id": 15980001000024,
        "position": 2,
        "alt": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/heavy-440gsm-hoodie-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610002401,
        "product_id": 15980001000024,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-S",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002401,
          "product_id": 15980001000024,
          "position": 1,
          "alt": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-hoodie-front.webp"
        }
      },
      {
        "id": 610002402,
        "product_id": 15980001000024,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-M",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002401,
          "product_id": 15980001000024,
          "position": 1,
          "alt": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-hoodie-front.webp"
        }
      },
      {
        "id": 610002403,
        "product_id": 15980001000024,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-L",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002401,
          "product_id": 15980001000024,
          "position": 1,
          "alt": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-hoodie-front.webp"
        }
      },
      {
        "id": 610002404,
        "product_id": 15980001000024,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-XL",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002401,
          "product_id": 15980001000024,
          "position": 1,
          "alt": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-hoodie-front.webp"
        }
      },
      {
        "id": 610002405,
        "product_id": 15980001000024,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-2XL",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002401,
          "product_id": 15980001000024,
          "position": 1,
          "alt": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-hoodie-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/heavy-440gsm-hoodie-front.webp",
    "startingPrice": "62.99"
  },
  {
    "id": 15980001000025,
    "title": "SWPA Kids Classic Crest Hoodie",
    "handle": "swpa-kids-classic-hoodie",
    "body_html": "<p>Warm 280gsm kids pullover hoodie featuring the official SWPA Classic Crest on the chest and large across the back â€” matching the adult range.</p><ul><li>Double-sided print (Front chest crest + large back crest)</li><li>80% Ringspun Cotton / 20% Polyester soft cotton-faced fabric (280gsm)</li><li>No drawcords (complies with UK/EU child safety regulations)</li><li>Double fabric hood, front kangaroo pouch pocket, ribbed cuffs &amp; hem</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Kids",
      "SWPA",
      "Classic"
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Deep Black",
          "Candyfloss Pink",
          "Digital Lavender"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "Age 3â€“4",
          "Age 5â€“6",
          "Age 7â€“8",
          "Age 9â€“11",
          "Age 12â€“13"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002501,
        "product_id": 15980001000025,
        "position": 1,
        "alt": "SWPA Kids Classic Crest Hoodie Deep Black Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-hoodie-black-front.webp"
      },
      {
        "id": 8720002502,
        "product_id": 15980001000025,
        "position": 2,
        "alt": "SWPA Kids Classic Crest Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-hoodie-black-back.webp?v=2"
      },
      {
        "id": 8720002503,
        "product_id": 15980001000025,
        "position": 3,
        "alt": "SWPA Kids Classic Crest Hoodie Candyfloss Pink Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-hoodie-pink-front.webp"
      },
      {
        "id": 8720002504,
        "product_id": 15980001000025,
        "position": 4,
        "alt": "SWPA Kids Classic Crest Hoodie Digital Lavender Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-hoodie-lavender-front.webp"
      }
    ],
    "variants": [
      {
        "id": 610002501,
        "product_id": 15980001000025,
        "title": "Deep Black / Age 3â€“4",
        "option1": "Deep Black",
        "option2": "Age 3â€“4",
        "option3": null,
        "sku": "JH001B-DBL-3-4",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002501,
          "product_id": 15980001000025,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-black-front.webp"
        }
      },
      {
        "id": 610002502,
        "product_id": 15980001000025,
        "title": "Deep Black / Age 5â€“6",
        "option1": "Deep Black",
        "option2": "Age 5â€“6",
        "option3": null,
        "sku": "JH001B-DBL-5-6",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002501,
          "product_id": 15980001000025,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-black-front.webp"
        }
      },
      {
        "id": 610002503,
        "product_id": 15980001000025,
        "title": "Deep Black / Age 7â€“8",
        "option1": "Deep Black",
        "option2": "Age 7â€“8",
        "option3": null,
        "sku": "JH001B-DBL-7-8",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002501,
          "product_id": 15980001000025,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-black-front.webp"
        }
      },
      {
        "id": 610002504,
        "product_id": 15980001000025,
        "title": "Deep Black / Age 9â€“11",
        "option1": "Deep Black",
        "option2": "Age 9â€“11",
        "option3": null,
        "sku": "JH001B-DBL-9-11",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002501,
          "product_id": 15980001000025,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-black-front.webp"
        }
      },
      {
        "id": 610002505,
        "product_id": 15980001000025,
        "title": "Deep Black / Age 12â€“13",
        "option1": "Deep Black",
        "option2": "Age 12â€“13",
        "option3": null,
        "sku": "JH001B-DBL-12-13",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002501,
          "product_id": 15980001000025,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Hoodie Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-black-front.webp"
        }
      },
      {
        "id": 610002506,
        "product_id": 15980001000025,
        "title": "Candyfloss Pink / Age 3â€“4",
        "option1": "Candyfloss Pink",
        "option2": "Age 3â€“4",
        "option3": null,
        "sku": "JH001B-CFP-3-4",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002503,
          "product_id": 15980001000025,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-pink-front.webp"
        }
      },
      {
        "id": 610002507,
        "product_id": 15980001000025,
        "title": "Candyfloss Pink / Age 5â€“6",
        "option1": "Candyfloss Pink",
        "option2": "Age 5â€“6",
        "option3": null,
        "sku": "JH001B-CFP-5-6",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002503,
          "product_id": 15980001000025,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-pink-front.webp"
        }
      },
      {
        "id": 610002508,
        "product_id": 15980001000025,
        "title": "Candyfloss Pink / Age 7â€“8",
        "option1": "Candyfloss Pink",
        "option2": "Age 7â€“8",
        "option3": null,
        "sku": "JH001B-CFP-7-8",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002503,
          "product_id": 15980001000025,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-pink-front.webp"
        }
      },
      {
        "id": 610002509,
        "product_id": 15980001000025,
        "title": "Candyfloss Pink / Age 9â€“11",
        "option1": "Candyfloss Pink",
        "option2": "Age 9â€“11",
        "option3": null,
        "sku": "JH001B-CFP-9-11",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002503,
          "product_id": 15980001000025,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-pink-front.webp"
        }
      },
      {
        "id": 610002510,
        "product_id": 15980001000025,
        "title": "Candyfloss Pink / Age 12â€“13",
        "option1": "Candyfloss Pink",
        "option2": "Age 12â€“13",
        "option3": null,
        "sku": "JH001B-CFP-12-13",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002503,
          "product_id": 15980001000025,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Hoodie Candyfloss Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-pink-front.webp"
        }
      },
      {
        "id": 610002511,
        "product_id": 15980001000025,
        "title": "Digital Lavender / Age 3â€“4",
        "option1": "Digital Lavender",
        "option2": "Age 3â€“4",
        "option3": null,
        "sku": "JH001B-DTL-3-4",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002504,
          "product_id": 15980001000025,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-lavender-front.webp"
        }
      },
      {
        "id": 610002512,
        "product_id": 15980001000025,
        "title": "Digital Lavender / Age 5â€“6",
        "option1": "Digital Lavender",
        "option2": "Age 5â€“6",
        "option3": null,
        "sku": "JH001B-DTL-5-6",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002504,
          "product_id": 15980001000025,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-lavender-front.webp"
        }
      },
      {
        "id": 610002513,
        "product_id": 15980001000025,
        "title": "Digital Lavender / Age 7â€“8",
        "option1": "Digital Lavender",
        "option2": "Age 7â€“8",
        "option3": null,
        "sku": "JH001B-DTL-7-8",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002504,
          "product_id": 15980001000025,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-lavender-front.webp"
        }
      },
      {
        "id": 610002514,
        "product_id": 15980001000025,
        "title": "Digital Lavender / Age 9â€“11",
        "option1": "Digital Lavender",
        "option2": "Age 9â€“11",
        "option3": null,
        "sku": "JH001B-DTL-9-11",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002504,
          "product_id": 15980001000025,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-lavender-front.webp"
        }
      },
      {
        "id": 610002515,
        "product_id": 15980001000025,
        "title": "Digital Lavender / Age 12â€“13",
        "option1": "Digital Lavender",
        "option2": "Age 12â€“13",
        "option3": null,
        "sku": "JH001B-DTL-12-13",
        "price": "31.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002504,
          "product_id": 15980001000025,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Hoodie Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-hoodie-lavender-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/kids-hoodie-black-front.webp",
    "startingPrice": "31.99"
  },
  {
    "id": 15980001000026,
    "title": "SWPA Kids Classic Crest Sweatshirt",
    "handle": "swpa-kids-classic-sweatshirt",
    "body_html": "<p>Cosy 280gsm kids crewneck sweatshirt featuring the official SWPA Classic Crest on the chest and large across the back.</p><ul><li>Double-sided print (Front chest crest + large back crest)</li><li>80% Ringspun Cotton / 20% Polyester soft cotton-faced fabric (280gsm)</li><li>Classic drop-shoulder crewneck fit with ribbed collar, cuffs &amp; hem</li><li>WRAP-certified production</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Sweatshirt",
      "Hoodie",
      "Kids",
      "SWPA",
      "Classic"
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Deep Black",
          "Baby Pink",
          "Digital Lavender"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "Age 3â€“4",
          "Age 5â€“6",
          "Age 7â€“8",
          "Age 9â€“11",
          "Age 12â€“13"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002601,
        "product_id": 15980001000026,
        "position": 1,
        "alt": "SWPA Kids Classic Crest Sweatshirt Deep Black Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-sweat-black-front.webp"
      },
      {
        "id": 8720002602,
        "product_id": 15980001000026,
        "position": 2,
        "alt": "SWPA Kids Classic Crest Sweatshirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-sweat-black-back.webp"
      },
      {
        "id": 8720002603,
        "product_id": 15980001000026,
        "position": 3,
        "alt": "SWPA Kids Classic Crest Sweatshirt Baby Pink Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-sweat-pink-front.webp"
      },
      {
        "id": 8720002604,
        "product_id": 15980001000026,
        "position": 4,
        "alt": "SWPA Kids Classic Crest Sweatshirt Digital Lavender Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-sweat-lavender-front.webp"
      }
    ],
    "variants": [
      {
        "id": 610002601,
        "product_id": 15980001000026,
        "title": "Deep Black / Age 3â€“4",
        "option1": "Deep Black",
        "option2": "Age 3â€“4",
        "option3": null,
        "sku": "JH030B-DBL-3-4",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002601,
          "product_id": 15980001000026,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Sweatshirt Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-black-front.webp"
        }
      },
      {
        "id": 610002602,
        "product_id": 15980001000026,
        "title": "Deep Black / Age 5â€“6",
        "option1": "Deep Black",
        "option2": "Age 5â€“6",
        "option3": null,
        "sku": "JH030B-DBL-5-6",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002601,
          "product_id": 15980001000026,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Sweatshirt Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-black-front.webp"
        }
      },
      {
        "id": 610002603,
        "product_id": 15980001000026,
        "title": "Deep Black / Age 7â€“8",
        "option1": "Deep Black",
        "option2": "Age 7â€“8",
        "option3": null,
        "sku": "JH030B-DBL-7-8",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002601,
          "product_id": 15980001000026,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Sweatshirt Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-black-front.webp"
        }
      },
      {
        "id": 610002604,
        "product_id": 15980001000026,
        "title": "Deep Black / Age 9â€“11",
        "option1": "Deep Black",
        "option2": "Age 9â€“11",
        "option3": null,
        "sku": "JH030B-DBL-9-11",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002601,
          "product_id": 15980001000026,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Sweatshirt Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-black-front.webp"
        }
      },
      {
        "id": 610002605,
        "product_id": 15980001000026,
        "title": "Deep Black / Age 12â€“13",
        "option1": "Deep Black",
        "option2": "Age 12â€“13",
        "option3": null,
        "sku": "JH030B-DBL-12-13",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002601,
          "product_id": 15980001000026,
          "position": 1,
          "alt": "SWPA Kids Classic Crest Sweatshirt Deep Black Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-black-front.webp"
        }
      },
      {
        "id": 610002606,
        "product_id": 15980001000026,
        "title": "Baby Pink / Age 3â€“4",
        "option1": "Baby Pink",
        "option2": "Age 3â€“4",
        "option3": null,
        "sku": "JH030B-BPI-3-4",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002603,
          "product_id": 15980001000026,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Sweatshirt Baby Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-pink-front.webp"
        }
      },
      {
        "id": 610002607,
        "product_id": 15980001000026,
        "title": "Baby Pink / Age 5â€“6",
        "option1": "Baby Pink",
        "option2": "Age 5â€“6",
        "option3": null,
        "sku": "JH030B-BPI-5-6",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002603,
          "product_id": 15980001000026,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Sweatshirt Baby Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-pink-front.webp"
        }
      },
      {
        "id": 610002608,
        "product_id": 15980001000026,
        "title": "Baby Pink / Age 7â€“8",
        "option1": "Baby Pink",
        "option2": "Age 7â€“8",
        "option3": null,
        "sku": "JH030B-BPI-7-8",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002603,
          "product_id": 15980001000026,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Sweatshirt Baby Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-pink-front.webp"
        }
      },
      {
        "id": 610002609,
        "product_id": 15980001000026,
        "title": "Baby Pink / Age 9â€“11",
        "option1": "Baby Pink",
        "option2": "Age 9â€“11",
        "option3": null,
        "sku": "JH030B-BPI-9-11",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002603,
          "product_id": 15980001000026,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Sweatshirt Baby Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-pink-front.webp"
        }
      },
      {
        "id": 610002610,
        "product_id": 15980001000026,
        "title": "Baby Pink / Age 12â€“13",
        "option1": "Baby Pink",
        "option2": "Age 12â€“13",
        "option3": null,
        "sku": "JH030B-BPI-12-13",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002603,
          "product_id": 15980001000026,
          "position": 3,
          "alt": "SWPA Kids Classic Crest Sweatshirt Baby Pink Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-pink-front.webp"
        }
      },
      {
        "id": 610002611,
        "product_id": 15980001000026,
        "title": "Digital Lavender / Age 3â€“4",
        "option1": "Digital Lavender",
        "option2": "Age 3â€“4",
        "option3": null,
        "sku": "JH030B-DTL-3-4",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002604,
          "product_id": 15980001000026,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Sweatshirt Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-lavender-front.webp"
        }
      },
      {
        "id": 610002612,
        "product_id": 15980001000026,
        "title": "Digital Lavender / Age 5â€“6",
        "option1": "Digital Lavender",
        "option2": "Age 5â€“6",
        "option3": null,
        "sku": "JH030B-DTL-5-6",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002604,
          "product_id": 15980001000026,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Sweatshirt Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-lavender-front.webp"
        }
      },
      {
        "id": 610002613,
        "product_id": 15980001000026,
        "title": "Digital Lavender / Age 7â€“8",
        "option1": "Digital Lavender",
        "option2": "Age 7â€“8",
        "option3": null,
        "sku": "JH030B-DTL-7-8",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002604,
          "product_id": 15980001000026,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Sweatshirt Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-lavender-front.webp"
        }
      },
      {
        "id": 610002614,
        "product_id": 15980001000026,
        "title": "Digital Lavender / Age 9â€“11",
        "option1": "Digital Lavender",
        "option2": "Age 9â€“11",
        "option3": null,
        "sku": "JH030B-DTL-9-11",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002604,
          "product_id": 15980001000026,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Sweatshirt Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-lavender-front.webp"
        }
      },
      {
        "id": 610002615,
        "product_id": 15980001000026,
        "title": "Digital Lavender / Age 12â€“13",
        "option1": "Digital Lavender",
        "option2": "Age 12â€“13",
        "option3": null,
        "sku": "JH030B-DTL-12-13",
        "price": "27.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002604,
          "product_id": 15980001000026,
          "position": 4,
          "alt": "SWPA Kids Classic Crest Sweatshirt Digital Lavender Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-sweat-lavender-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/kids-sweat-black-front.webp",
    "startingPrice": "27.99"
  },
  {
    "id": 15980001000027,
    "title": "SWPA Kids Classic T-Shirt",
    "handle": "swpa-kids-classic-t-shirt",
    "body_html": "<p>Midweight 180gsm 100% cotton kids t-shirt featuring the official SWPA Classic Crest on the chest and large across the back.</p><ul><li>Double-sided print (Front chest crest + large back crest)</li><li>100% Cotton midweight 180gsm relaxed fit</li><li>Ribbed crew neck with taped back neck &amp; side seams</li><li>Matching style to the adult SWPA Classic T-Shirt</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "tags": [
      "T-Shirt",
      "Tees",
      "Kids",
      "SWPA",
      "Classic"
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Solid Charcoal"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "Age 3â€“4",
          "Age 5â€“6",
          "Age 7â€“8",
          "Age 9â€“11",
          "Age 12â€“13"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002701,
        "product_id": 15980001000027,
        "position": 1,
        "alt": "SWPA Kids Classic T-Shirt Solid Charcoal Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-tee-charcoal-front.webp"
      },
      {
        "id": 8720002702,
        "product_id": 15980001000027,
        "position": 2,
        "alt": "SWPA Kids Classic T-Shirt Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/kids-tee-charcoal-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610002701,
        "product_id": 15980001000027,
        "title": "Solid Charcoal / Age 3â€“4",
        "option1": "Solid Charcoal",
        "option2": "Age 3â€“4",
        "option3": null,
        "sku": "AT002J-SOC-3-4",
        "price": "18.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002701,
          "product_id": 15980001000027,
          "position": 1,
          "alt": "SWPA Kids Classic T-Shirt Solid Charcoal Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-tee-charcoal-front.webp"
        }
      },
      {
        "id": 610002702,
        "product_id": 15980001000027,
        "title": "Solid Charcoal / Age 5â€“6",
        "option1": "Solid Charcoal",
        "option2": "Age 5â€“6",
        "option3": null,
        "sku": "AT002J-SOC-5-6",
        "price": "18.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002701,
          "product_id": 15980001000027,
          "position": 1,
          "alt": "SWPA Kids Classic T-Shirt Solid Charcoal Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-tee-charcoal-front.webp"
        }
      },
      {
        "id": 610002703,
        "product_id": 15980001000027,
        "title": "Solid Charcoal / Age 7â€“8",
        "option1": "Solid Charcoal",
        "option2": "Age 7â€“8",
        "option3": null,
        "sku": "AT002J-SOC-7-8",
        "price": "18.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002701,
          "product_id": 15980001000027,
          "position": 1,
          "alt": "SWPA Kids Classic T-Shirt Solid Charcoal Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-tee-charcoal-front.webp"
        }
      },
      {
        "id": 610002704,
        "product_id": 15980001000027,
        "title": "Solid Charcoal / Age 9â€“11",
        "option1": "Solid Charcoal",
        "option2": "Age 9â€“11",
        "option3": null,
        "sku": "AT002J-SOC-9-11",
        "price": "18.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002701,
          "product_id": 15980001000027,
          "position": 1,
          "alt": "SWPA Kids Classic T-Shirt Solid Charcoal Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-tee-charcoal-front.webp"
        }
      },
      {
        "id": 610002705,
        "product_id": 15980001000027,
        "title": "Solid Charcoal / Age 12â€“13",
        "option1": "Solid Charcoal",
        "option2": "Age 12â€“13",
        "option3": null,
        "sku": "AT002J-SOC-12-13",
        "price": "18.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002701,
          "product_id": 15980001000027,
          "position": 1,
          "alt": "SWPA Kids Classic T-Shirt Solid Charcoal Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/kids-tee-charcoal-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/kids-tee-charcoal-front.webp",
    "startingPrice": "18.99"
  },
  {
    "id": 15980001000028,
    "title": "SWPA Organic Baby Bodysuit",
    "handle": "swpa-baby-bodysuit",
    "body_html": "<p>Ultra-soft 100% organic ringspun combed cotton babygrow featuring the official Southwest Patriots Alliance crest printed on the front.</p><ul><li>Front DTF print (gentle, crisp, baby-safe finish â€” no back print)</li><li>100% Organic Ringspun Combed Cotton (210gsm)</li><li>Easy snap placket at the shoulder &amp; snap closure at the bottom</li><li>1Ã—1 rib binding at neck collar and leg openings</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "tags": [
      "Baby",
      "Kids",
      "Bodysuit",
      "SWPA",
      "Organic"
    ],
    "options": [
      {
        "name": "Colour",
        "position": 1,
        "values": [
          "Black",
          "Blue Soul",
          "Cotton Pink"
        ]
      },
      {
        "name": "Size",
        "position": 2,
        "values": [
          "0â€“3 Months",
          "3â€“6 Months",
          "6â€“12 Months",
          "12â€“18 Months"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002801,
        "product_id": 15980001000028,
        "position": 1,
        "alt": "SWPA Baby Bodysuit Black",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/baby-bodysuit-black.webp?v=3"
      },
      {
        "id": 8720002802,
        "product_id": 15980001000028,
        "position": 2,
        "alt": "SWPA Baby Bodysuit Blue Soul",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/baby-bodysuit-blue.webp?v=3"
      },
      {
        "id": 8720002803,
        "product_id": 15980001000028,
        "position": 3,
        "alt": "SWPA Baby Bodysuit Cotton Pink",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/baby-bodysuit-pink.webp?v=3"
      }
    ],
    "variants": [
      {
        "id": 610002801,
        "product_id": 15980001000028,
        "title": "Black / 0â€“3 Months",
        "option1": "Black",
        "option2": "0â€“3 Months",
        "option3": null,
        "sku": "STUB103-BLK-0-3",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002801,
          "product_id": 15980001000028,
          "position": 1,
          "alt": "SWPA Baby Bodysuit Black",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-black.webp?v=3"
        }
      },
      {
        "id": 610002802,
        "product_id": 15980001000028,
        "title": "Black / 3â€“6 Months",
        "option1": "Black",
        "option2": "3â€“6 Months",
        "option3": null,
        "sku": "STUB103-BLK-3-6",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002801,
          "product_id": 15980001000028,
          "position": 1,
          "alt": "SWPA Baby Bodysuit Black",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-black.webp?v=3"
        }
      },
      {
        "id": 610002803,
        "product_id": 15980001000028,
        "title": "Black / 6â€“12 Months",
        "option1": "Black",
        "option2": "6â€“12 Months",
        "option3": null,
        "sku": "STUB103-BLK-6-12",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002801,
          "product_id": 15980001000028,
          "position": 1,
          "alt": "SWPA Baby Bodysuit Black",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-black.webp?v=3"
        }
      },
      {
        "id": 610002804,
        "product_id": 15980001000028,
        "title": "Black / 12â€“18 Months",
        "option1": "Black",
        "option2": "12â€“18 Months",
        "option3": null,
        "sku": "STUB103-BLK-12-18",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002801,
          "product_id": 15980001000028,
          "position": 1,
          "alt": "SWPA Baby Bodysuit Black",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-black.webp?v=3"
        }
      },
      {
        "id": 610002805,
        "product_id": 15980001000028,
        "title": "Blue Soul / 0â€“3 Months",
        "option1": "Blue Soul",
        "option2": "0â€“3 Months",
        "option3": null,
        "sku": "STUB103-BLS-0-3",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002802,
          "product_id": 15980001000028,
          "position": 2,
          "alt": "SWPA Baby Bodysuit Blue Soul",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-blue.webp?v=3"
        }
      },
      {
        "id": 610002806,
        "product_id": 15980001000028,
        "title": "Blue Soul / 3â€“6 Months",
        "option1": "Blue Soul",
        "option2": "3â€“6 Months",
        "option3": null,
        "sku": "STUB103-BLS-3-6",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002802,
          "product_id": 15980001000028,
          "position": 2,
          "alt": "SWPA Baby Bodysuit Blue Soul",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-blue.webp?v=3"
        }
      },
      {
        "id": 610002807,
        "product_id": 15980001000028,
        "title": "Blue Soul / 6â€“12 Months",
        "option1": "Blue Soul",
        "option2": "6â€“12 Months",
        "option3": null,
        "sku": "STUB103-BLS-6-12",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002802,
          "product_id": 15980001000028,
          "position": 2,
          "alt": "SWPA Baby Bodysuit Blue Soul",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-blue.webp?v=3"
        }
      },
      {
        "id": 610002808,
        "product_id": 15980001000028,
        "title": "Blue Soul / 12â€“18 Months",
        "option1": "Blue Soul",
        "option2": "12â€“18 Months",
        "option3": null,
        "sku": "STUB103-BLS-12-18",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002802,
          "product_id": 15980001000028,
          "position": 2,
          "alt": "SWPA Baby Bodysuit Blue Soul",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-blue.webp?v=3"
        }
      },
      {
        "id": 610002809,
        "product_id": 15980001000028,
        "title": "Cotton Pink / 0â€“3 Months",
        "option1": "Cotton Pink",
        "option2": "0â€“3 Months",
        "option3": null,
        "sku": "STUB103-CPK-0-3",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002803,
          "product_id": 15980001000028,
          "position": 3,
          "alt": "SWPA Baby Bodysuit Cotton Pink",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-pink.webp?v=3"
        }
      },
      {
        "id": 610002810,
        "product_id": 15980001000028,
        "title": "Cotton Pink / 3â€“6 Months",
        "option1": "Cotton Pink",
        "option2": "3â€“6 Months",
        "option3": null,
        "sku": "STUB103-CPK-3-6",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002803,
          "product_id": 15980001000028,
          "position": 3,
          "alt": "SWPA Baby Bodysuit Cotton Pink",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-pink.webp?v=3"
        }
      },
      {
        "id": 610002811,
        "product_id": 15980001000028,
        "title": "Cotton Pink / 6â€“12 Months",
        "option1": "Cotton Pink",
        "option2": "6â€“12 Months",
        "option3": null,
        "sku": "STUB103-CPK-6-12",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002803,
          "product_id": 15980001000028,
          "position": 3,
          "alt": "SWPA Baby Bodysuit Cotton Pink",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-pink.webp?v=3"
        }
      },
      {
        "id": 610002812,
        "product_id": 15980001000028,
        "title": "Cotton Pink / 12â€“18 Months",
        "option1": "Cotton Pink",
        "option2": "12â€“18 Months",
        "option3": null,
        "sku": "STUB103-CPK-12-18",
        "price": "17.99",
        "requires_shipping": true,
        "taxable": false,
        "available": true,
        "featured_image": {
          "id": 8720002803,
          "product_id": 15980001000028,
          "position": 3,
          "alt": "SWPA Baby Bodysuit Cotton Pink",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/baby-bodysuit-pink.webp?v=3"
        }
      }
    ],
    "featuredImage": "/images/products/baby-bodysuit-black.webp?v=3",
    "startingPrice": "17.99"
  },
  {
    "id": 15980001000029,
    "title": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie",
    "handle": "swpa-womens-heavyweight-440gsm-hoodie",
    "body_html": "<p><strong>Our thickest, heaviest winter hoodie â€” built at an ultra-heavy 440gsm weight</strong> (nearly 60% thicker than standard hoodies). Features the official SW Patriots Women Lioness crest on the chest and an oversized full-dimension Lioness crest across the back.</p><ul><li>Ultra-thick 440gsm brushed inner fleece (70% Ringspun Cotton / 30% Recycled Polyester)</li><li>Double-sided print (Left chest Lioness crest + oversized back Lioness crest)</li><li>Oversized boxy streetwear fit with heavy ribbed cuffs &amp; hem</li><li>Structured three-panel double fabric hood (no drawcords)</li><li>Kangaroo pouch pocket with built-in inner phone pocket</li><li>Qualifies automatically for FREE Tracked UK Delivery</li></ul>",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "tags": [
      "Hoodie",
      "Heavyweight",
      "440gsm",
      "Women's",
      "Lioness",
      "SWPA"
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": [
          "Small",
          "Medium",
          "Large",
          "X-Large",
          "2X-Large"
        ]
      }
    ],
    "images": [
      {
        "id": 8720002901,
        "product_id": 15980001000029,
        "position": 1,
        "alt": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie Front",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/heavy-440gsm-lioness-front.webp"
      },
      {
        "id": 8720002902,
        "product_id": 15980001000029,
        "position": 2,
        "alt": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie Back",
        "width": 1024,
        "height": 1200,
        "src": "/images/products/heavy-440gsm-lioness-back.webp"
      }
    ],
    "variants": [
      {
        "id": 610002901,
        "product_id": 15980001000029,
        "title": "Small",
        "option1": "Small",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-S",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002901,
          "product_id": 15980001000029,
          "position": 1,
          "alt": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-lioness-front.webp"
        }
      },
      {
        "id": 610002902,
        "product_id": 15980001000029,
        "title": "Medium",
        "option1": "Medium",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-M",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002901,
          "product_id": 15980001000029,
          "position": 1,
          "alt": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-lioness-front.webp"
        }
      },
      {
        "id": 610002903,
        "product_id": 15980001000029,
        "title": "Large",
        "option1": "Large",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-L",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002901,
          "product_id": 15980001000029,
          "position": 1,
          "alt": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-lioness-front.webp"
        }
      },
      {
        "id": 610002904,
        "product_id": 15980001000029,
        "title": "X-Large",
        "option1": "X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-XL",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002901,
          "product_id": 15980001000029,
          "position": 1,
          "alt": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-lioness-front.webp"
        }
      },
      {
        "id": 610002905,
        "product_id": 15980001000029,
        "title": "2X-Large",
        "option1": "2X-Large",
        "option2": null,
        "option3": null,
        "sku": "JH120-DBL-2XL",
        "price": "62.99",
        "requires_shipping": true,
        "taxable": true,
        "available": true,
        "featured_image": {
          "id": 8720002901,
          "product_id": 15980001000029,
          "position": 1,
          "alt": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie Front",
          "width": 1024,
          "height": 1200,
          "src": "/images/products/heavy-440gsm-lioness-front.webp"
        }
      }
    ],
    "featuredImage": "/images/products/heavy-440gsm-lioness-front.webp",
    "startingPrice": "62.99"
  }
];

export const PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (p) => !PAUSED_HANDLES.has(p.handle) && !DRAFT_PRODUCT_HANDLES.has(p.handle)
);

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getProductsByType(type: string): Product[] {
  if (type === 'All') return PRODUCTS;
  return PRODUCTS.filter((p) => p.product_type.toLowerCase() === type.toLowerCase());
}
