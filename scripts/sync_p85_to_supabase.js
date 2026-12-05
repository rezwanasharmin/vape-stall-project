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

const extracted = JSON.parse(fs.readFileSync('scripts/p85_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-evolve-650mah-battery-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_PodSalt_Evolve_650mAh_battery_in_UAE.png?v=1791402728');
const withBoxImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Pod_Salt_Evolve_650mAh_battery_with_box.png?v=1785182491');
const boxImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Pod_Salt_Evolve_650mAh_battery_box.png?v=1785182527');

const galleryImages = [
  heroImg,
  withBoxImg,
  boxImg
];

const quantityTypes = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

async function syncProduct85() {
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
    category: 'Pods System',
    tags: extracted.product.tags,
    price: 25,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: withBoxImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.8,
    reviews_count: 65,
    in_stock: true,
    is_out_of_stock: false,
    puffs: null,
    nicotine: null,
    flavors: [],
    quantity_types: quantityTypes
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-53', handle, ...payload }).select();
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
    flavor: null,
    quantity_type: v.opt1Value,
    sku: v.sku || `PODSALT-EVOLVE-BAT-${idx + 1}`,
    price: parseFloat(v.price) || 25,
    compare_at_price: null,
    inventory_quantity: 100,
    image_url: heroImg
  }));

  const { error: insErr } = await supabase.from('product_variants').insert(rowsToInsert);
  if (insErr) {
    console.error('Error inserting variants:', insErr);
    process.exit(1);
  }
  console.log(`Inserted ${rowsToInsert.length} variants successfully.`);
}

syncProduct85().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
