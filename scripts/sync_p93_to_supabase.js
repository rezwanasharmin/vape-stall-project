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

const extracted = JSON.parse(fs.readFileSync('scripts/p93_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-smooth-35mg-salt-nicotine-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastySmoothSeries35MGSaltNicotineinDubai_result.webp?v=1789233931');
const guavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Guava_result.webp?v=1789233931');
const blueberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Blueberry_result.webp?v=1789233931');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_423e3334-bc25-4aec-9d2c-3d62cd2a0a93.webp?v=1789233930');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Peachice_result.webp?v=1789233931');

const flavorImages = {
  'Guava': guavaImg,
  'Blueberry': blueberryImg,
  'Watermelon Ice': watermelonIceImg,
  'Peach Ice': peachIceImg
};

const galleryImages = [
  heroImg,
  guavaImg,
  blueberryImg,
  watermelonIceImg,
  peachIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];

async function syncProduct93() {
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
    category: 'E-Liquid',
    tags: extracted.product.tags,
    price: 35,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: guavaImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.7,
    reviews_count: 65,
    in_stock: true,
    is_out_of_stock: false,
    puffs: null,
    nicotine: '35mg',
    flavors,
    quantity_types: []
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-63', handle, ...payload }).select();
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
    quantity_type: null,
    sku: v.sku || `NASTY-SMOOTH35-${idx + 1}`,
    price: parseFloat(v.price) || 35,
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

syncProduct93().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
