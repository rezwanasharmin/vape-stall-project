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

const extracted = JSON.parse(fs.readFileSync('scripts/p34_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-e-hose-x-60000-puff-6mg-vape';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_E_Hose_X_60000_puff_6mg_vape.png?v=1779780224');
const blueRazzLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahBlueRazzLemonade_a146a6e3-5324-4c3a-87bf-182e813f74b9.png?v=1777820905');
const cherryFiestaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahCherryFieasta_00e3850e-814c-4786-95ba-c93d19bb50ff.png?v=1777820905');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahGrape_5b8b3cb3-c72c-4c35-9b42-eda6aa76b486.png?v=1777820904');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahMangoPineapple_59204b8a-2784-46e8-82a7-844354936a3a.png?v=1777820904');
const watermelonCherryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahWatermelonCherry_62ed35e9-ef6d-468c-923f-fdbb70985c25.png?v=1777820904');

const flavorImages = {
  'Blue Razz Lemonade': blueRazzLemonadeImg,
  'Cherry Fiesta': cherryFiestaImg,
  'Grape': grapeImg,
  'Mango Pineapple': mangoPineappleImg,
  'Watermelon Cherry': watermelonCherryImg
};

const galleryImages = [
  heroImage,
  blueRazzLemonadeImg,
  cherryFiestaImg,
  grapeImg,
  mangoPineappleImg,
  watermelonCherryImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct34() {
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
    vendor: 'Al Fakher',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 55,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: blueRazzLemonadeImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.9,
    reviews_count: 12,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '60,000 Puffs',
    nicotine: '6mg',
    flavors,
    quantity_types: quantityTypes
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-1', handle, ...payload }).select();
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
    sku: v.sku || `ALFAKHER-EHOSEX60K-${idx + 1}`,
    price: parseFloat(v.price) || 55,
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

syncProduct34();
