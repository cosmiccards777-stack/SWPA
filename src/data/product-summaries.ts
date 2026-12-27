/**
 * Lightweight client-safe product summaries (generated from src/data/products.ts).
 * Keeps ~280KB of full product HTML descriptions and full variant matrices out of
 * homepage, header search, cart drawer, and upsell client bundles for fast mobile LCP/TBT.
 */

export interface ProductColorSwatch {
  name: string;
  hex: string;
}

export interface ProductDefaultVariant {
  id: number;
  price: string;
  sku: string;
  size: string | null;
  color: string | null;
  image: string;
}

export interface ProductSummary {
  id: number;
  handle: string;
  title: string;
  vendor: string;
  product_type: string;
  startingPrice: string;
  featuredImage: string;
  hoverImage?: string;
  colors: ProductColorSwatch[];
  variantCount: number;
  defaultVariant?: ProductDefaultVariant;
  badge?: string;
  freeUkDelivery: boolean;
  isKids: boolean;
}

export const PRODUCT_SUMMARIES: ProductSummary[] = [
  {
    "id": 15980001000030,
    "handle": "swpa-dover-400-exclusive-hoodie",
    "title": "SWPA Dover 400 Exclusive Hoodie â€” \"We Were There\"",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "44.99",
    "featuredImage": "/images/products/dover-400-hoodie-front.webp?v=4",
    "hoverImage": "/images/products/dover-400-hoodie-back.webp?v=3",
    "colors": [],
    "variantCount": 9,
    "defaultVariant": {
      "id": 610003001,
      "price": "44.99",
      "sku": "JH001-DBL-XS",
      "size": "X-Small",
      "color": null,
      "image": "/images/products/dover-400-hoodie-front.webp?v=4"
    },
    "badge": "Limited Drop",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000040,
    "handle": "defund-bbc-hoodie",
    "title": "Defund The BBC Hoodie",
    "vendor": "Independent",
    "product_type": "Hoodies",
    "startingPrice": "39.99",
    "featuredImage": "/images/products/defund-bbc-hoodie-front.webp?v=2",
    "hoverImage": "/images/products/defund-bbc-hoodie-back.webp?v=2",
    "colors": [],
    "variantCount": 9,
    "defaultVariant": {
      "id": 610004001,
      "price": "39.99",
      "sku": "JH001-DBL-XS",
      "size": "X-Small",
      "color": null,
      "image": "/images/products/defund-bbc-hoodie-front.webp?v=2"
    },
    "badge": "New Drop",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000041,
    "handle": "defund-bbc-t-shirt",
    "title": "Defund The BBC Classic T-Shirt",
    "vendor": "Independent",
    "product_type": "T-Shirts",
    "startingPrice": "21.99",
    "featuredImage": "/images/products/defund-bbc-t-shirt-front.webp?v=2",
    "hoverImage": "/images/products/defund-bbc-t-shirt-back.webp?v=2",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610004101,
      "price": "21.99",
      "sku": "STTU964-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/defund-bbc-t-shirt-front.webp?v=2"
    },
    "badge": "New Drop",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000042,
    "handle": "defund-bbc-cap",
    "title": "Defund The BBC Surf Cap",
    "vendor": "Independent",
    "product_type": "Accessories",
    "startingPrice": "24.99",
    "featuredImage": "/images/products/defund-bbc-cap-black.webp?v=2",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 610004201,
      "price": "24.99",
      "sku": "AS-1114-BLK",
      "size": "One Size",
      "color": null,
      "image": "/images/products/defund-bbc-cap-black.webp?v=2"
    },
    "badge": "New Drop",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000043,
    "handle": "defund-bbc-mug",
    "title": "Defund The BBC 11oz Ceramic Mug",
    "vendor": "Independent",
    "product_type": "Accessories",
    "startingPrice": "12.99",
    "featuredImage": "/images/products/defund-bbc-mug.webp?v=5",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 610004301,
      "price": "12.99",
      "sku": "MUG-CER-WHI",
      "size": "11oz",
      "color": null,
      "image": "/images/products/defund-bbc-mug.webp?v=5"
    },
    "badge": "New Drop",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000044,
    "handle": "defund-bbc-leg-joggers",
    "title": "Defund The BBC Heavyweight Joggers",
    "vendor": "Independent",
    "product_type": "Joggers",
    "startingPrice": "35.99",
    "featuredImage": "/images/products/defund-bbc-leg-joggers.webp",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610004401,
      "price": "35.99",
      "sku": "JH128-DBL-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/defund-bbc-leg-joggers.webp"
    },
    "badge": "New Drop",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000045,
    "handle": "defund-bbc-cuffed-joggers",
    "title": "Defund The BBC Premium Cuffed Joggers",
    "vendor": "Independent",
    "product_type": "Joggers",
    "startingPrice": "44.99",
    "featuredImage": "/images/products/defund-bbc-cuffed-joggers.webp",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610004501,
      "price": "44.99",
      "sku": "STBU185-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/defund-bbc-cuffed-joggers.webp"
    },
    "badge": "New Drop",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15975639318912,
    "handle": "original-swpa-night-patrol-hoodie",
    "title": "Original SWPA NIGHT PATROL HOODIE.",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "39.99",
    "featuredImage": "/images/products/swpa-mockup-91c854ae960ebe6e114f8eac9ad14bda.webp",
    "hoverImage": "/images/products/swpa-mockup-43ae89c323c1f02cb1b66e1cb7e620a4.webp",
    "colors": [
      {
        "name": "Deep Black",
        "hex": "#111317"
      }
    ],
    "variantCount": 9,
    "defaultVariant": {
      "id": 60011090215296,
      "price": "39.99",
      "sku": "JH001-DBL-XS",
      "size": "X-Small",
      "color": "Deep Black",
      "image": "/images/products/swpa-mockup-91c854ae960ebe6e114f8eac9ad14bda.webp"
    },
    "badge": "Best Seller",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15969930215808,
    "handle": "awdis-college-hoodie-7691-7691",
    "title": "SWPA Womenâ€™s Lioness Crest Hoodie",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "39.99",
    "featuredImage": "/images/products/swpa-mockup-c589e027ddb2ddd4c9a55d8b1c452bff.webp",
    "hoverImage": "/images/products/swpa-mockup-47c3b7d471b17eede29a971d82a31d05.webp",
    "colors": [
      {
        "name": "Candyfloss Pink",
        "hex": "#f9a8d4"
      },
      {
        "name": "Deep Black",
        "hex": "#111317"
      },
      {
        "name": "Digital Lavender",
        "hex": "#c4b5fd"
      }
    ],
    "variantCount": 23,
    "defaultVariant": {
      "id": 59984988897664,
      "price": "39.99",
      "sku": "JH001-CFP-XS",
      "size": "X-Small",
      "color": "Candyfloss Pink",
      "image": "/images/products/swpa-mockup-c589e027ddb2ddd4c9a55d8b1c452bff.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000016,
    "handle": "swpa-womens-classic-crest-hoodie",
    "title": "SWPA Women's Classic Crest Hoodie",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "39.99",
    "featuredImage": "/images/products/womens-classic-hoodie-pink-front.webp",
    "hoverImage": "/images/products/womens-classic-hoodie-pink-back.webp",
    "colors": [
      {
        "name": "Candyfloss Pink",
        "hex": "#f9a8d4"
      },
      {
        "name": "Deep Black",
        "hex": "#111317"
      },
      {
        "name": "Digital Lavender",
        "hex": "#c4b5fd"
      }
    ],
    "variantCount": 23,
    "defaultVariant": {
      "id": 610001601,
      "price": "39.99",
      "sku": "JH001-CFP-XS",
      "size": "X-Small",
      "color": "Candyfloss Pink",
      "image": "/images/products/womens-classic-hoodie-pink-front.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15969930150272,
    "handle": "awdis-college-hoodie-swpa-womens-night-patrol-hoodie",
    "title": "SWPA Womenâ€™s Night Patrol Hoodie â€“ Lioness Edition",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "39.99",
    "featuredImage": "/images/products/swpa-mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.webp",
    "hoverImage": "/images/products/swpa-mockup-f4891e7bc09f36d6d84d0003bc3abadf.webp",
    "colors": [
      {
        "name": "Candyfloss Pink",
        "hex": "#f9a8d4"
      },
      {
        "name": "Deep Black",
        "hex": "#111317"
      },
      {
        "name": "Digital Lavender",
        "hex": "#c4b5fd"
      }
    ],
    "variantCount": 23,
    "defaultVariant": {
      "id": 59984986571136,
      "price": "39.99",
      "sku": "JH001-CFP-XS",
      "size": "X-Small",
      "color": "Candyfloss Pink",
      "image": "/images/products/swpa-mockup-f4a76dbf9b5fa89c113fabae80c4e5b3.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15969929429376,
    "handle": "awdis-college-hoodie-black-night-patrol-hoodie-mens",
    "title": "SWPA Night Patrol Hoodie â€“ Black",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "39.99",
    "featuredImage": "/images/products/swpa-mockup-efa804dec56bc178afae4306ba233204.webp",
    "hoverImage": "/images/products/swpa-mockup-774c3284cde1e8b085bffa02c6eae351.webp",
    "colors": [
      {
        "name": "Deep Black",
        "hex": "#111317"
      }
    ],
    "variantCount": 9,
    "defaultVariant": {
      "id": 59984974414208,
      "price": "39.99",
      "sku": "JH001-DBL-XS",
      "size": "X-Small",
      "color": "Deep Black",
      "image": "/images/products/swpa-mockup-efa804dec56bc178afae4306ba233204.webp"
    },
    "badge": "Best Seller",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15961085280640,
    "handle": "womens-plain-black-stretch-cargo-trousers",
    "title": "Women's Stretch Cargo Trousers",
    "vendor": "SWPA Merch",
    "product_type": "Cargo Trousers",
    "startingPrice": "45.99",
    "featuredImage": "/images/products/womens-cargo-calm-pink.webp?v=2",
    "hoverImage": "/images/products/womens-cargo-black.webp?v=2",
    "colors": [
      {
        "name": "Calm Pink",
        "hex": "#f472b6"
      },
      {
        "name": "Black",
        "hex": "#111317"
      },
      {
        "name": "Ceil Blue",
        "hex": "#60a5fa"
      }
    ],
    "variantCount": 27,
    "defaultVariant": {
      "id": 59943376191871,
      "price": "45.99",
      "sku": "NN600-CMP-XS",
      "size": "XS",
      "color": "Calm Pink",
      "image": "/images/products/womens-cargo-calm-pink.webp?v=2"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15961085247872,
    "handle": "mens-plain-black-stretch-cargo-trousers",
    "title": "Men's Black Stretch Cargo Trousers",
    "vendor": "SWPA Merch",
    "product_type": "Cargo Trousers",
    "startingPrice": "46.99",
    "featuredImage": "/images/products/mens-cargo-black.webp?v=2",
    "colors": [
      {
        "name": "Black",
        "hex": "#111317"
      }
    ],
    "variantCount": 6,
    "defaultVariant": {
      "id": 59943375798656,
      "price": "46.99",
      "sku": "NN500-BLK-S",
      "size": "S",
      "color": "Black",
      "image": "/images/products/mens-cargo-black.webp?v=2"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15961082921344,
    "handle": "swpa-snood",
    "title": "SWPA Snood",
    "vendor": "SWPA Merch",
    "product_type": "Snoods & Neck Gaiters",
    "startingPrice": "14.99",
    "featuredImage": "/images/products/swpa-snood-black.webp",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 59943368327552,
      "price": "14.99",
      "sku": "BB900-WHI",
      "size": null,
      "color": null,
      "image": "/images/products/swpa-snood-black.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15961026691456,
    "handle": "swpa-weatherproof-car-sticker-3-4in",
    "title": "SWPA Classic Crest Weatherproof Car Sticker â€“ 3Ã—4in",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "4.99",
    "featuredImage": "/images/products/swpa-classic-crest-sew-on-patch_de11e2b5-eede-48.webp",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 59943222378880,
      "price": "4.99",
      "sku": "STICKER-DC-W-75x100mm",
      "size": null,
      "color": null,
      "image": "/images/products/swpa-classic-crest-sew-on-patch_de11e2b5-eede-48.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15961044550016,
    "handle": "swpa-stop-the-boats-rectangular-car-sticker",
    "title": "SWPA â€œStop the Boatsâ€ Rectangular Car Sticker",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "4.99",
    "featuredImage": "/images/products/swpa-stop-the-boats-rectangle-car-sticker.webp",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 59943309902208,
      "price": "4.99",
      "sku": "STICKER-DC-W-75x100mm",
      "size": null,
      "color": null,
      "image": "/images/products/swpa-stop-the-boats-rectangle-car-sticker.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15961044484480,
    "handle": "swpa-whose-streets-our-streets-car-sticker",
    "title": "SWPA â€œWhose Streets? Our Streets!â€ Car Sticker",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "4.99",
    "featuredImage": "/images/products/swpa-whose-streets-our-streets-car-sticker.webp",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 59943309836672,
      "price": "4.99",
      "sku": "STICKER-DC-W-75x100mm",
      "size": null,
      "color": null,
      "image": "/images/products/swpa-whose-streets-our-streets-car-sticker.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15961044517248,
    "handle": "swpa-stop-the-boats-round-car-sticker",
    "title": "SWPA â€œStop the Boatsâ€ Round Car Sticker",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "4.99",
    "featuredImage": "/images/products/swpa-stop-the-boats-round-car-sticker.webp",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 59943309869440,
      "price": "4.99",
      "sku": "STICKER-DC-W-75x100mm",
      "size": null,
      "color": null,
      "image": "/images/products/swpa-stop-the-boats-round-car-sticker.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15960998871424,
    "handle": "swpa-bag-for-life-long-handles",
    "title": "SWPA Bag for Life - Long Handles",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "11.99",
    "featuredImage": "/images/products/swpa-mockup-893edb350b8410a1315c1d59daf14b38.webp",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 59943132496256,
      "price": "11.99",
      "sku": "W101-BLK",
      "size": "Black",
      "color": null,
      "image": "/images/products/swpa-mockup-893edb350b8410a1315c1d59daf14b38.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15960998412672,
    "handle": "swpa-bottle-opener-keyring",
    "title": "SWPA Bottle Opener Keyring",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "9.99",
    "featuredImage": "/images/products/swpa-mockup-bbdbb703d2b2b7745ece552a7d7bdecf.webp",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 59943130726784,
      "price": "9.99",
      "sku": "BOTTLE-OP-WHI",
      "size": "White",
      "color": null,
      "image": "/images/products/swpa-mockup-bbdbb703d2b2b7745ece552a7d7bdecf.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000001,
    "handle": "swpa-classic-pullover-hoodie",
    "title": "SWPA Classic Pullover Hoodie",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "39.99",
    "featuredImage": "/images/products/swpa-mockup-d82f3dfcb50eff239e3a86199f956afe.webp",
    "hoverImage": "/images/products/classic-pullover-hoodie-back.webp",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610000101,
      "price": "39.99",
      "sku": "JH001-DBL-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/swpa-mockup-d82f3dfcb50eff239e3a86199f956afe.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000002,
    "handle": "swpa-printed-zip-up-hoodie",
    "title": "SWPA Printed Zip-Up Hoodie",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "41.99",
    "featuredImage": "/images/products/swpa-mockup-7cff930099ccbc518d124ce9797fd172.webp",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610000201,
      "price": "41.99",
      "sku": "STSU207-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/swpa-mockup-7cff930099ccbc518d124ce9797fd172.webp"
    },
    "badge": "Best Seller",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000003,
    "handle": "swpa-classic-t-shirt",
    "title": "SWPA Classic T-Shirt",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "startingPrice": "21.99",
    "featuredImage": "/images/products/swpa-mockup-19ea01b03007700e63351115a35f8aa2.webp",
    "hoverImage": "/images/products/classic-t-shirt-back.webp?v=2",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610000301,
      "price": "21.99",
      "sku": "STTU964-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/swpa-mockup-19ea01b03007700e63351115a35f8aa2.webp"
    },
    "badge": "Best Seller",
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000004,
    "handle": "swpa-womens-fitted-t-shirt",
    "title": "SWPA Women's Fitted T-Shirt",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "startingPrice": "24.99",
    "featuredImage": "/images/products/swpa-mockup-0bdd04944c9ad900c6b64ad0a4fc043a.webp",
    "hoverImage": "/images/products/womens-fitted-t-shirt-back.webp?v=2",
    "colors": [],
    "variantCount": 5,
    "defaultVariant": {
      "id": 610000401,
      "price": "24.99",
      "sku": "GD72-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/swpa-mockup-0bdd04944c9ad900c6b64ad0a4fc043a.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000015,
    "handle": "swpa-womens-lioness-t-shirt",
    "title": "SWPA Women's Lioness Fitted T-Shirt",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "startingPrice": "24.99",
    "featuredImage": "/images/products/womens-lioness-tee-front.webp?v=2",
    "hoverImage": "/images/products/womens-lioness-tee-back.webp?v=2",
    "colors": [],
    "variantCount": 5,
    "defaultVariant": {
      "id": 610001501,
      "price": "24.99",
      "sku": "GD72-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/womens-lioness-tee-front.webp?v=2"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000005,
    "handle": "swpa-classic-polo-shirt",
    "title": "SWPA Classic Polo Shirt",
    "vendor": "SWPA Merch",
    "product_type": "Polo Shirts",
    "startingPrice": "34.99",
    "featuredImage": "/images/products/swpa-mockup-7b612dc40f58625e6eb59397cc0ead1f.webp",
    "hoverImage": "/images/products/classic-polo-back.webp?v=2",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610000501,
      "price": "34.99",
      "sku": "EMB-STPU222-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/swpa-mockup-7b612dc40f58625e6eb59397cc0ead1f.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000007,
    "handle": "swpa-leg-joggers",
    "title": "SWPA Leg Joggers",
    "vendor": "SWPA Merch",
    "product_type": "Joggers",
    "startingPrice": "35.99",
    "featuredImage": "/images/products/swpa-mockup-77ad9ef43ec55bdb195caadb06999525.webp",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610000701,
      "price": "35.99",
      "sku": "JH128-DBL-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/swpa-mockup-77ad9ef43ec55bdb195caadb06999525.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000008,
    "handle": "swpa-printed-cuffed-joggers",
    "title": "SWPA Printed Cuffed Joggers",
    "vendor": "SWPA Merch",
    "product_type": "Joggers",
    "startingPrice": "44.99",
    "featuredImage": "/images/products/swpa-mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f.webp",
    "colors": [],
    "variantCount": 6,
    "defaultVariant": {
      "id": 610000801,
      "price": "44.99",
      "sku": "STBU185-BLK-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/swpa-mockup-bdc72bca16406e65c4be13305ca198c4_4e3f061f.webp"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000010,
    "handle": "swpa-classic-crest-mug",
    "title": "SWPA Classic Crest 11oz Mug",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "9.99",
    "featuredImage": "/images/products/mug-classic-crest.webp?v=5",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 610001001,
      "price": "9.99",
      "sku": "MUG-CER-WHI",
      "size": "11oz",
      "color": null,
      "image": "/images/products/mug-classic-crest.webp?v=5"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000011,
    "handle": "swpa-womens-lioness-mug",
    "title": "SWPA Women's Lioness 11oz Mug",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "9.99",
    "featuredImage": "/images/products/mug-womens-lioness.webp?v=5",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 610001101,
      "price": "9.99",
      "sku": "MUG-CER-WHI",
      "size": "11oz",
      "color": null,
      "image": "/images/products/mug-womens-lioness.webp?v=5"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000012,
    "handle": "swpa-one-nation-mug",
    "title": "SWPA \"One Faith, One Nation\" 11oz Mug",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "9.99",
    "featuredImage": "/images/products/mug-one-nation.webp?v=5",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 610001201,
      "price": "9.99",
      "sku": "MUG-CER-WHI",
      "size": "11oz",
      "color": null,
      "image": "/images/products/mug-one-nation.webp?v=5"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000021,
    "handle": "swpa-classic-trucker-cap",
    "title": "SWPA Classic Crest Cap",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "25.99",
    "featuredImage": "/images/products/cap-surf-classic-black.webp?v=2",
    "colors": [
      {
        "name": "Black",
        "hex": "#111317"
      }
    ],
    "variantCount": 1,
    "defaultVariant": {
      "id": 610002101,
      "price": "25.99",
      "sku": "AS-1114-BLK",
      "size": null,
      "color": "Black",
      "image": "/images/products/cap-surf-classic-black.webp?v=2"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000022,
    "handle": "swpa-womens-lioness-trucker-cap",
    "title": "SWPA Women's Lioness Cap",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "25.99",
    "featuredImage": "/images/products/cap-surf-lioness-pink.webp?v=2",
    "hoverImage": "/images/products/cap-surf-lioness-black.webp?v=2",
    "colors": [
      {
        "name": "Bubblegum Pink",
        "hex": "#6b7280"
      },
      {
        "name": "Black",
        "hex": "#111317"
      }
    ],
    "variantCount": 2,
    "defaultVariant": {
      "id": 610002201,
      "price": "25.99",
      "sku": "AS-1114-BUB",
      "size": null,
      "color": "Bubblegum Pink",
      "image": "/images/products/cap-surf-lioness-pink.webp?v=2"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000023,
    "handle": "swpa-stainless-travel-mug",
    "title": "SWPA 14oz Stainless Steel Travel Mug",
    "vendor": "SWPA Merch",
    "product_type": "Accessories",
    "startingPrice": "24.99",
    "featuredImage": "/images/products/travel-mug-classic-crest.webp?v=2",
    "colors": [],
    "variantCount": 1,
    "defaultVariant": {
      "id": 610002301,
      "price": "24.99",
      "sku": "TRA-STL-WHI",
      "size": "14oz Matte White",
      "color": null,
      "image": "/images/products/travel-mug-classic-crest.webp?v=2"
    },
    "freeUkDelivery": false,
    "isKids": false
  },
  {
    "id": 15980001000024,
    "handle": "swpa-heavyweight-440gsm-hoodie",
    "title": "SWPA Ultra-Heavyweight 440gsm Winter Hoodie",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "62.99",
    "featuredImage": "/images/products/heavy-440gsm-hoodie-front.webp",
    "hoverImage": "/images/products/heavy-440gsm-hoodie-back.webp",
    "colors": [],
    "variantCount": 5,
    "defaultVariant": {
      "id": 610002401,
      "price": "62.99",
      "sku": "JH120-DBL-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/heavy-440gsm-hoodie-front.webp"
    },
    "badge": "440gsm Heavy",
    "freeUkDelivery": true,
    "isKids": false
  },
  {
    "id": 15980001000025,
    "handle": "swpa-kids-classic-hoodie",
    "title": "SWPA Kids Classic Crest Hoodie",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "31.99",
    "featuredImage": "/images/products/kids-hoodie-black-front.webp",
    "hoverImage": "/images/products/kids-hoodie-black-back.webp?v=2",
    "colors": [
      {
        "name": "Deep Black",
        "hex": "#111317"
      },
      {
        "name": "Candyfloss Pink",
        "hex": "#f9a8d4"
      },
      {
        "name": "Digital Lavender",
        "hex": "#c4b5fd"
      }
    ],
    "variantCount": 15,
    "defaultVariant": {
      "id": 610002501,
      "price": "31.99",
      "sku": "JH001B-DBL-3-4",
      "size": "Age 3â€“4",
      "color": "Deep Black",
      "image": "/images/products/kids-hoodie-black-front.webp"
    },
    "badge": "Zero-VAT Kids",
    "freeUkDelivery": false,
    "isKids": true
  },
  {
    "id": 15980001000026,
    "handle": "swpa-kids-classic-sweatshirt",
    "title": "SWPA Kids Classic Crest Sweatshirt",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "27.99",
    "featuredImage": "/images/products/kids-sweat-black-front.webp",
    "hoverImage": "/images/products/kids-sweat-black-back.webp",
    "colors": [
      {
        "name": "Deep Black",
        "hex": "#111317"
      },
      {
        "name": "Baby Pink",
        "hex": "#6b7280"
      },
      {
        "name": "Digital Lavender",
        "hex": "#c4b5fd"
      }
    ],
    "variantCount": 15,
    "defaultVariant": {
      "id": 610002601,
      "price": "27.99",
      "sku": "JH030B-DBL-3-4",
      "size": "Age 3â€“4",
      "color": "Deep Black",
      "image": "/images/products/kids-sweat-black-front.webp"
    },
    "badge": "Zero-VAT Kids",
    "freeUkDelivery": false,
    "isKids": true
  },
  {
    "id": 15980001000027,
    "handle": "swpa-kids-classic-t-shirt",
    "title": "SWPA Kids Classic T-Shirt",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "startingPrice": "18.99",
    "featuredImage": "/images/products/kids-tee-charcoal-front.webp",
    "hoverImage": "/images/products/kids-tee-charcoal-back.webp",
    "colors": [
      {
        "name": "Solid Charcoal",
        "hex": "#6b7280"
      }
    ],
    "variantCount": 5,
    "defaultVariant": {
      "id": 610002701,
      "price": "18.99",
      "sku": "AT002J-SOC-3-4",
      "size": "Age 3â€“4",
      "color": "Solid Charcoal",
      "image": "/images/products/kids-tee-charcoal-front.webp"
    },
    "badge": "Zero-VAT Kids",
    "freeUkDelivery": false,
    "isKids": true
  },
  {
    "id": 15980001000028,
    "handle": "swpa-baby-bodysuit",
    "title": "SWPA Organic Baby Bodysuit",
    "vendor": "SWPA Merch",
    "product_type": "T-Shirts",
    "startingPrice": "17.99",
    "featuredImage": "/images/products/baby-bodysuit-black.webp?v=3",
    "hoverImage": "/images/products/baby-bodysuit-blue.webp?v=3",
    "colors": [
      {
        "name": "Black",
        "hex": "#111317"
      },
      {
        "name": "Blue Soul",
        "hex": "#6b7280"
      },
      {
        "name": "Cotton Pink",
        "hex": "#6b7280"
      }
    ],
    "variantCount": 12,
    "defaultVariant": {
      "id": 610002801,
      "price": "17.99",
      "sku": "STUB103-BLK-0-3",
      "size": "0â€“3 Months",
      "color": "Black",
      "image": "/images/products/baby-bodysuit-black.webp?v=3"
    },
    "badge": "Zero-VAT Kids",
    "freeUkDelivery": false,
    "isKids": true
  },
  {
    "id": 15980001000029,
    "handle": "swpa-womens-heavyweight-440gsm-hoodie",
    "title": "SWPA Women's Ultra-Heavyweight 440gsm Winter Hoodie",
    "vendor": "SWPA Merch",
    "product_type": "Hoodies",
    "startingPrice": "62.99",
    "featuredImage": "/images/products/heavy-440gsm-lioness-front.webp",
    "hoverImage": "/images/products/heavy-440gsm-lioness-back.webp",
    "colors": [],
    "variantCount": 5,
    "defaultVariant": {
      "id": 610002901,
      "price": "62.99",
      "sku": "JH120-DBL-S",
      "size": "Small",
      "color": null,
      "image": "/images/products/heavy-440gsm-lioness-front.webp"
    },
    "badge": "440gsm Heavy",
    "freeUkDelivery": true,
    "isKids": false
  }
];

export function getProductSummaryByHandle(handle: string): ProductSummary | undefined {
  return PRODUCT_SUMMARIES.find((p) => p.handle === handle);
}
