import { PRODUCTS, Product, ProductVariant } from '@/data/products';
import { getGender, isKidsOrBaby } from '@/data/collections';
import { UK_FREE_SHIPPING_THRESHOLD, UK_STANDARD_SHIPPING_FEE } from '@/lib/shipping';
import { SITE_URL, absoluteUrl } from '@/lib/site';

export const runtime = 'edge';

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function stripHtml(html: string): string {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getGoogleCategory(p: Product): { category: string; isApparel: boolean } {
  const h = p.handle.toLowerCase();
  const t = p.product_type.toLowerCase();

  if (h.includes('bodysuit') || h.includes('baby')) {
    return {
      category: 'Apparel & Accessories > Clothing > Baby & Toddler Clothing > Baby One-Pieces',
      isApparel: true,
    };
  }
  if (t.includes('hoodie') || h.includes('hoodie') || h.includes('sweatshirt')) {
    return {
      category: 'Apparel & Accessories > Clothing > Shirts & Tops',
      isApparel: true,
    };
  }
  if (t.includes('t-shirt') || t.includes('polo') || h.includes('t-shirt') || h.includes('polo')) {
    return {
      category: 'Apparel & Accessories > Clothing > Shirts & Tops',
      isApparel: true,
    };
  }
  if (t.includes('cargo') || t.includes('jogger') || h.includes('jogger') || h.includes('cargo')) {
    return {
      category: 'Apparel & Accessories > Clothing > Pants',
      isApparel: true,
    };
  }
  if (h.includes('cap')) {
    return { category: 'Apparel & Accessories > Clothing Accessories > Hats', isApparel: true };
  }
  if (h.includes('snood')) {
    return {
      category: 'Apparel & Accessories > Clothing Accessories > Scarves & Shawls',
      isApparel: true,
    };
  }
  if (h.includes('mug')) {
    return {
      category: 'Home & Garden > Kitchen & Dining > Tableware > Drinkware > Mugs',
      isApparel: false,
    };
  }
  if (h.includes('sticker')) {
    return {
      category: 'Arts & Entertainment > Hobbies & Creative Arts > Arts & Crafts > Stickers',
      isApparel: false,
    };
  }
  if (h.includes('bag-for-life')) {
    return {
      category: 'Apparel & Accessories > Handbags, Wallets & Cases > Shopping Totes',
      isApparel: false,
    };
  }
  if (h.includes('keyring')) {
    return {
      category: 'Apparel & Accessories > Handbag & Wallet Accessories > Keychains',
      isApparel: false,
    };
  }
  return { category: 'Apparel & Accessories > Clothing', isApparel: true };
}

function getAgeGroup(p: Product): 'infant' | 'kids' | 'adult' {
  const h = p.handle.toLowerCase();
  if (h.includes('baby') || h.includes('bodysuit')) return 'infant';
  if (isKidsOrBaby(p)) return 'kids';
  return 'adult';
}

function getGoogleGender(p: Product): 'male' | 'female' | 'unisex' {
  const g = getGender(p);
  if (g === 'womens') return 'female';
  if (g === 'mens') return 'male';
  return 'unisex';
}

function extractColorAndSize(p: Product, v: ProductVariant): { color: string | null; size: string | null } {
  const opt1Name = (p.options?.[0]?.name || '').toLowerCase();
  const opt2Name = (p.options?.[1]?.name || '').toLowerCase();
  let color: string | null = null;
  let size: string | null = null;

  const val1 = v.option1 && v.option1 !== 'Default Title' ? v.option1 : null;
  const val2 = v.option2 && v.option2 !== 'Default Title' ? v.option2 : null;

  if (opt1Name.includes('size')) {
    size = val1;
    if (val2) color = val2;
  } else if (opt1Name.includes('col')) {
    color = val1;
    if (opt2Name.includes('size') || val2) size = val2;
  } else {
    if (val2) {
      color = val1;
      size = val2;
    } else if (val1) {
      // Single option: usually Size for garments
      size = val1;
    }
  }

  return { color, size };
}

export async function GET() {
  const itemsXml: string[] = [];

  for (const p of PRODUCTS) {
    // Skip attendee-gated exclusive item so Merchant Center doesn't flag checkout restriction
    if (p.handle === 'swpa-dover-400-exclusive-hoodie') continue;

    const { category, isApparel } = getGoogleCategory(p);
    const ageGroup = getAgeGroup(p);
    const gender = getGoogleGender(p);
    const description =
      stripHtml(p.body_html).slice(0, 4900) ||
      `${p.title} — Official South West Patriots Alliance merchandise with tracked UK delivery.`;
    const link = `${SITE_URL}/products/${p.handle}`;
    const extraImages = (p.images || [])
      .map((img) => absoluteUrl(img.src))
      .filter((src, idx, arr) => Boolean(src) && arr.indexOf(src) === idx);

    const hasMultipleVariants = p.variants.length > 1;

    for (const v of p.variants) {
      const priceNum = parseFloat(v.price);
      if (isNaN(priceNum) || priceNum <= 0) continue;

      const { color, size } = extractColorAndSize(p, v);
      const variantImage = absoluteUrl(v.featured_image?.src || p.featuredImage);
      const additionalImgs = extraImages.filter((src) => src !== variantImage).slice(0, 5);
      const variantSuffix = [color, size].filter(Boolean).join(' - ');
      const fullTitle = (variantSuffix ? `${p.title} (${variantSuffix})` : p.title).slice(0, 150);
      const shippingCost = priceNum >= UK_FREE_SHIPPING_THRESHOLD ? '0.00' : UK_STANDARD_SHIPPING_FEE.toFixed(2);
      const availability = v.available === false ? 'out_of_stock' : 'in_stock';

      const lines = [
        '    <item>',
        `      <g:id>${escapeXml(`${p.id}-${v.id}`)}</g:id>`,
        ...(hasMultipleVariants ? [`      <g:item_group_id>${escapeXml(String(p.id))}</g:item_group_id>`] : []),
        `      <g:title>${escapeXml(fullTitle)}</g:title>`,
        `      <g:description>${escapeXml(description)}</g:description>`,
        `      <g:link>${escapeXml(link)}</g:link>`,
        `      <g:image_link>${escapeXml(variantImage)}</g:image_link>`,
        ...additionalImgs.map((src) => `      <g:additional_image_link>${escapeXml(src)}</g:additional_image_link>`),
        `      <g:availability>${availability}</g:availability>`,
        `      <g:price>${priceNum.toFixed(2)} GBP</g:price>`,
        `      <g:condition>new</g:condition>`,
        `      <g:brand>SWPA Merch</g:brand>`,
        `      <g:mpn>${escapeXml(v.sku || String(v.id))}</g:mpn>`,
        `      <g:identifier_exists>false</g:identifier_exists>`,
        `      <g:google_product_category>${escapeXml(category)}</g:google_product_category>`,
        `      <g:product_type>${escapeXml(p.product_type)}</g:product_type>`,
        ...(isApparel
          ? [
              `      <g:age_group>${ageGroup}</g:age_group>`,
              `      <g:gender>${gender}</g:gender>`,
              `      <g:color>${escapeXml(color || 'Black')}</g:color>`,
              ...(size ? [`      <g:size>${escapeXml(size)}</g:size>`, '      <g:size_system>UK</g:size_system>'] : []),
            ]
          : []),
        '      <g:shipping>',
        '        <g:country>GB</g:country>',
        '        <g:service>Royal Mail 24 Tracked</g:service>',
        `        <g:price>${shippingCost} GBP</g:price>`,
        '      </g:shipping>',
        '    </item>',
      ];

      itemsXml.push(lines.join('\n'));
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>SWPA Merch Official Product Feed</title>
    <link>${SITE_URL}</link>
    <description>Official South West Patriots Alliance merchandise — UK tracked delivery</description>
${itemsXml.join('\n')}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
