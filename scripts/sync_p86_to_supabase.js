const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

const envFile = fs.readFileSync('.env.local', 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const idx = trimmed.indexOf('=');
    if (idx > 0) env[trimmed.substring(0, idx).trim()] = trimmed.substring(idx + 1).trim();
  }
});
const supabase = createClient(env['NEXT_PUBLIC_SUPABASE_URL'], env['NEXT_PUBLIC_SUPABASE_ANON_KEY']);

const extracted = JSON.parse(fs.readFileSync('scripts/p86_extracted_data.json', 'utf8'));
const handle = 'buy-bounce-turbo-60000-puffs-20mg-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE.webp?v=1785252869');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Grape_Ice.webp?v=1785252884');
const kiwiPassionImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Kiwi_Passion_Guava_Ice.webp?v=1785252905');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Watermelon_Ice.webp?v=1785252951');
const blueRazzImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazz.webp?v=1785252855');

const flavorImages = {
  'Grape Ice': grapeIceImg,
  'Kiwi Passion Guava Ice': kiwiPassionImg,
  'Watermelon Ice': watermelonIceImg,
  'Blue Razz': blueRazzImg
};

const galleryImages = [
  heroImg,
  grapeIceImg,
  kiwiPassionImg,
  watermelonIceImg,
  blueRazzImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct86() {
  console.log('1. Checking existing product in Supabase...');
  const { data: existing, error: selErr } = await supabase
    .from('products')
    .select('id, handle')
    .eq('handle', handle)
    .maybeSingle();

  if (selErr) {
    console.error('Select error:', selErr);
    process.exit(1);
  }

  const payload = {
    title: extracted.product.title,
    description_html: extracted.product.description_html,
    vendor: 'Bounce Turbo',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 40,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: grapeIceImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.8,
    reviews_count: 78,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '60,000 Puffs',
    nicotine: '20mg',
    flavors,
    quantity_types: quantityTypes
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-54', handle, ...payload }).select();
  }

  if (prodRes.error) {
    console.error('Error syncing product:', prodRes.error);
    process.exit(1);
  }
  console.log('Product synced successfully:', prodRes.data?.[0]?.title);

  console.log('2. Deleting old variants if any...');
  const { error: delErr } = await supabase
    .from('product_variants')
    .delete()
    .eq('product_handle', handle);

  if (delErr) {
    console.error('Error deleting old variants:', delErr);
    process.exit(1);
  }
  console.log('Old variants cleared.');

  console.log(`3. Inserting ${extracted.variants.length} variants...`);
  const rowsToInsert = extracted.variants.map((v, idx) => ({
    product_handle: handle,
    flavor: v.opt1Value,
    quantity_type: v.opt2Value,
    sku: v.sku || `BOUNCE-60K-${idx + 1}`,
    price: v.opt2Value === '10Pc/1Box' ? 380 : 40,
    compare_at_price: null,
    inventory_quantity: 100,
    image_url: flavorImages[v.opt1Value] || heroImg
  }));

  const { error: insErr } = await supabase.from('product_variants').insert(rowsToInsert);
  if (insErr) {
    console.error('Error inserting variants:', insErr);
    process.exit(1);
  }
  console.log(`Inserted ${rowsToInsert.length} variants successfully.`);
}

syncProduct86().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
