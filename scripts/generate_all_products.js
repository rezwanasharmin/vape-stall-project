const fs = require('fs');

// Generate src/data/allProducts.ts from Supabase migration data
const { createClient } = require('@supabase/supabase-js');

async function generate() {
  const supabase = createClient('https://gcwxibvkfhajrvgvcvgv.supabase.co', 'sb_publishable_Ey16HdcDSU4cLpzw9irezA_A3iUF1bQ');
  const { data: products, error } = await supabase.from('products').select('*').order('id', { ascending: true });

  if (error || !products) {
    console.error('Failed to fetch from Supabase:', error);
    return;
  }

  console.log(`Fetched ${products.length} products from Supabase.`);

  const mapped = products.map(p => {
    const price = Number(p.price) || 0;
    const comparePrice = p.compare_at_price ? Number(p.compare_at_price) : null;
    return {
      id: p.id,
      name: p.title,
      handle: p.handle,
      price: price,
      priceFormatted: `Dhs. ${price.toFixed(2)}`,
      comparePrice: comparePrice,
      comparePriceFormatted: comparePrice ? `Dhs. ${comparePrice.toFixed(2)}` : null,
      savingsFormatted: comparePrice && comparePrice > price ? `Save Dhs. ${(comparePrice - price).toFixed(2)}` : null,
      rating: Number(p.rating) || 4.9,
      reviewsCount: Number(p.reviews_count) || 28,
      image: p.image_url || '/images/products/shop-col-1-primary.png',
      altImage: p.alt_image_url || undefined,
      galleryImages: p.gallery_images && p.gallery_images.length > 0 ? p.gallery_images : [p.image_url],
      category: p.category || 'Disposable Vape',
      brand: p.vendor || 'Vape Stall',
      puffs: p.puffs || undefined,
      nicotine: p.nicotine || undefined,
      inStock: p.in_stock !== false,
      isOutOfStock: p.is_out_of_stock || false,
      flavors: Array.isArray(p.flavors) ? p.flavors : [],
      quantityTypes: Array.isArray(p.quantity_types) ? p.quantity_types : [],
      description: p.description_html || p.seo_description || '',
      badge: p.badge || undefined,
    };
  });

  const content = `import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ${JSON.stringify(mapped, null, 2)};\n`;

  fs.writeFileSync('src/data/allProducts.ts', content, 'utf8');
  console.log('Successfully wrote src/data/allProducts.ts with', mapped.length, 'products!');
}

generate().catch(console.error);
