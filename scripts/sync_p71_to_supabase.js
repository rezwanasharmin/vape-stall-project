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

const extracted = JSON.parse(fs.readFileSync('scripts/p71_extracted_data.json', 'utf8'));
const handle = 'vozol-star-20000-puffs-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const doubleAppleIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgDoubleAppleIce.png?v=1784290853');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgGrapeIce.png?v=1784290855');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgMangoIce.png?v=1784290853');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar20000Puffs50mgBlueRazzIce.png?v=1784290853');

const flavorImages = {
  'Double Apple Ice': doubleAppleIceImg,
  'Grape Ice': grapeIceImg,
  'Mango Ice': mangoIceImg,
  'Blue Razz Ice': blueRazzIceImg
};

const galleryImages = [
  doubleAppleIceImg,
  blueRazzIceImg,
  grapeIceImg,
  mangoIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct71() {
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
    vendor: 'Vozol',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 45,
    compare_at_price: null,
    image_url: doubleAppleIceImg,
    alt_image_url: blueRazzIceImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 5.0,
    reviews_count: 77,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '20,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-42', handle, ...payload }).select();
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
    sku: v.sku || `VOZOL-STAR20K-${idx + 1}`,
    price: 45,
    compare_at_price: null,
    inventory_quantity: 110,
    image_url: flavorImages[v.opt1Value] || doubleAppleIceImg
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

syncProduct71().catch(err => {
  console.error('Unhandled error:', err);
  process.exit(1);
});
