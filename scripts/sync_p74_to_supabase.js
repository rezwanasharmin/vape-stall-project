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

const extracted = JSON.parse(fs.readFileSync('scripts/p74_extracted_data.json', 'utf8'));
const handle = 'vozol-gear-hookah-40000-puff-5mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000PuffDisposableVape.webp?v=1784296148');
const maidanKillerImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Maidankiller.webp?v=1784296148');
const twoAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Twoapple.webp?v=1784296148');
const watermelonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Watermelonmint.webp?v=1784296148');
const cherryColaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Cherrycola.webp?v=1784296148');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Grapeice.webp?v=1784296148');
const love777Img = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Love777.webp?v=1784296148');

const flavorImages = {
  'Maidan Killer': maidanKillerImg,
  'Two Apple': twoAppleImg,
  'Watermelon Mint': watermelonMintImg,
  'Cherry Cola': cherryColaImg,
  'Grape Ice': grapeIceImg,
  'Love 777': love777Img
};

const galleryImages = [
  heroImg,
  maidanKillerImg,
  twoAppleImg,
  watermelonMintImg,
  cherryColaImg,
  grapeIceImg,
  love777Img
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct74() {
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
    category: 'Shisha/Hookah Disposable',
    tags: extracted.product.tags,
    price: 50,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: maidanKillerImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 5.0,
    reviews_count: 66,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '40,000 Puffs',
    nicotine: '5mg',
    flavors,
    quantity_types: quantityTypes
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-44', handle, ...payload }).select();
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
  const rowsToInsert = extracted.variants.map((v, idx) => {
    const parsedPrice = parseFloat(v.price);
    const fallbackPrice = v.opt2Value === '10pc/1Box' ? 440 : 50;
    return {
      product_handle: handle,
      flavor: v.opt1Value,
      quantity_type: v.opt2Value,
      sku: v.sku || `VOZOL-HOOKAH40K-${idx + 1}`,
      price: parsedPrice > 0 ? parsedPrice : fallbackPrice,
      compare_at_price: null,
      inventory_quantity: 100,
      image_url: flavorImages[v.opt1Value] || heroImg
    };
  });

  const { error: insErr } = await supabase.from('product_variants').insert(rowsToInsert);
  if (insErr) {
    console.error('Error inserting variants:', insErr);
    process.exit(1);
  }
  console.log(`Inserted ${rowsToInsert.length} variants successfully.`);
}

syncProduct74().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
