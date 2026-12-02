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

const extracted = JSON.parse(fs.readFileSync('scripts/p37_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-nexus-3500-puff-20mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Nexus_3500_puff_20mg_Disposable_Vape_in_UAE.png?v=1779814416');
const blackcurrantRaspberryLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsBlackcurrantRaspberryLemonade.png?v=1777816976');
const kiwiGuavaPassionImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsKiwiGuavaPassion.png?v=1777816976');
const pinkCitrusLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsPinkCitrusLemonade.png?v=1777816976');
const sourBluRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsSourBluRaspberry.png?v=1777816976');
const strawberryEnergyImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsStrawberryEnergy.png?v=1777816976');

const flavorImages = {
  'Blackcurrant Raspberry Lemonade': blackcurrantRaspberryLemonadeImg,
  'Kiwi Guava Passion': kiwiGuavaPassionImg,
  'Pink Citrus Lemonade': pinkCitrusLemonadeImg,
  'Sour Blu Raspberry': sourBluRaspberryImg,
  'Strawberry Energy': strawberryEnergyImg
};

const galleryImages = [
  heroImage,
  blackcurrantRaspberryLemonadeImg,
  kiwiGuavaPassionImg,
  pinkCitrusLemonadeImg,
  sourBluRaspberryImg,
  strawberryEnergyImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device', '10Pack/1Box'];

async function syncProduct37() {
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
    vendor: 'Pod Salt',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 35,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: blackcurrantRaspberryLemonadeImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.8,
    reviews_count: 49,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '3,500 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-2', handle, ...payload }).select();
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
    sku: v.sku || `PODSALT-NEXUS3500-${idx + 1}`,
    price: parseFloat(v.price) || 35,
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

syncProduct37();
