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

const extracted = JSON.parse(fs.readFileSync('scripts/p102_extracted_data.json', 'utf8'));
const handle = 'buy-vozol-star-35000-puffs-50mg-vape';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar35000Puffs50mgDisposableVape.webp?v=1789484023');
const juicyPeachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Juicypeachice.webp?v=1789484023');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Watermelonice_aa6c7340-ac99-48cb-b3e8-6fa03fc36a29.webp?v=1789484023');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Bluerazzice.webp?v=1789484023');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Grapeice_85230cde-3006-4687-b91d-5d7f1aa5025c.webp?v=1789484023');

const flavorImages = {
  'Juicy Peach Ice': juicyPeachIceImg,
  'Watermelon Ice': watermelonIceImg,
  'Blue Razz Ice / Bluerazz Ice': blueRazzIceImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImg,
  juicyPeachIceImg,
  watermelonIceImg,
  blueRazzIceImg,
  grapeIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct102() {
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
    price: 40,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: juicyPeachIceImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 5.0,
    reviews_count: 70,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '35,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-72', handle, ...payload }).select();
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
    sku: v.sku || `VOZOL-STAR35K-${idx + 1}`,
    price: parseFloat(v.price) || 40,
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

syncProduct102().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
