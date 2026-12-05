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

const extracted = JSON.parse(fs.readFileSync('scripts/p49_extracted_data.json', 'utf8'));
const handle = 'buy-humo-azul-24000-puff-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Humo_Azul_24000_Puff_20mg_Disposable_Vape_in_UAE.png?v=1780209691');
const blackberryDragonfruitImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlackberryDragonfruit_2c22dadf-0d8c-4c7f-ab4c-ea965a944f4a.png?v=1777831661');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlueRazzIce_a88d36bf-b7bb-443c-9289-ec452451a982.png?v=1777831660');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlueberryIce_e33a769d-4034-44d9-9456-b6928b5f4b9a.png?v=1777831660');
const grapeBerriesIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeGrapeBerriesIce_54dc24c0-9f75-4178-8262-b92b250bd65a.png?v=1777831660');
const melonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeMelonIce_b5eabcc6-9d59-405f-9946-539ccfb74cb3.png?v=1777831660');

const flavorImages = {
  'Blackberry Dragonfruit': blackberryDragonfruitImg,
  'Blue Razz Ice': blueRazzIceImg,
  'Blueberry Ice': blueberryIceImg,
  'Grape Berries Ice': grapeBerriesIceImg,
  'Melon Ice': melonIceImg
};

const galleryImages = [
  heroImage,
  blackberryDragonfruitImg,
  blueRazzIceImg,
  blueberryIceImg,
  grapeBerriesIceImg,
  melonIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct49() {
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
    vendor: 'Humo Azul',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 135,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: blackberryDragonfruitImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.8,
    reviews_count: 40,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '24,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-24', handle, ...payload }).select();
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
    sku: v.sku || `HUMO-AZUL24K-${idx + 1}`,
    price: parseFloat(v.price) || 135,
    compare_at_price: null,
    inventory_quantity: 110,
    image_url: flavorImages[v.opt1Value] || heroImage
  }));

  const { data: varData, error: varErr } = await supabase
    .from('product_variants')
    .insert(rowsToInsert)
    .select();

  if (varErr) {
    console.error('Error inserting variants:', varErr);
    process.exit(1);
  }
  console.log(`Inserted ${varData.length} variants successfully.`);
}

syncProduct49();
