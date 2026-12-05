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

const extracted = JSON.parse(fs.readFileSync('scripts/p106_extracted_data.json', 'utf8'));
const handle = 'buy-geek-bar-pce-40000-puffs-50mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GeekBarPCE40000PuffsDisposableVape_result.webp?v=1789919258');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeIce_result_0fd1feb6-58cd-479f-95c3-5b113ee85ed4.webp?v=1789919258');
const passionfruitSourKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PassionfruitSourKiwi_result.webp?v=1789919258');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_3dbef0ab-5360-44a7-b2bf-28bddd3a6223.webp?v=1789919258');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazzIce_result_350dc15f-ce78-4c6a-aabd-d5f1487b9d23.webp?v=1789919258');

const flavorImages = {
  'Grape Ice': grapeIceImg,
  'Passionfruit Sour Kiwi': passionfruitSourKiwiImg,
  'Watermelon Ice': watermelonIceImg,
  'Blue Razz Ice': blueRazzIceImg
};

const galleryImages = [
  heroImg,
  grapeIceImg,
  passionfruitSourKiwiImg,
  watermelonIceImg,
  blueRazzIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct106() {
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
    vendor: 'Geek Bar',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 45,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: grapeIceImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 5.0,
    reviews_count: 70,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '40,000 Puffs',
    nicotine: '50mg',
    flavors,
    quantity_types: quantityTypes
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-76', handle, ...payload }).select();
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
    quantity_type: v.opt2Value || null,
    sku: v.sku || `GEEKBAR-PCE40K-${idx + 1}`,
    price: parseFloat(v.price) || 45,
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

syncProduct106().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
