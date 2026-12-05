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

const extracted = JSON.parse(fs.readFileSync('scripts/p100_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-bar-1200-puffs-20mg-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyBar1200PuffsDisposableVAPE_result.webp?v=1789402119');
const raspberryWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RASPBERRYWATERMELON_result_6c606d2a-f561-4138-8470-6eda7d40cb34.webp?v=1789402336');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Strawberryice_result_0ebd11a0-bb67-46c5-8ff5-231726e6f152.webp?v=1789402119');
const cherryPeachRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Cherrypeachraspberry_result.webp?v=1789402119');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GRAPEICE_result_d670b97f-d8f7-4a49-bad9-1c466afaaa4e.webp?v=1789402357');

const flavorImages = {
  'Raspberry Watermelon': raspberryWatermelonImg,
  'Strawberry Ice': strawberryIceImg,
  'Cherry Peach Raspberry': cherryPeachRaspberryImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImg,
  raspberryWatermelonImg,
  strawberryIceImg,
  cherryPeachRaspberryImg,
  grapeIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct100() {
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
    vendor: 'Nasty',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 30,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: raspberryWatermelonImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 5.0,
    reviews_count: 88,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '1,200 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-70', handle, ...payload }).select();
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
    sku: v.sku || `NASTY-BAR1200-${idx + 1}`,
    price: parseFloat(v.price) || 30,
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

syncProduct100().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
