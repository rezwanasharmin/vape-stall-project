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

const extracted = JSON.parse(fs.readFileSync('scripts/p82_extracted_data.json', 'utf8'));
const handle = 'buy-pod-salt-nexus-6000-puffs-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Nexus_6000_Puffs_20mg_in_UAE.webp?v=1785101703');
const aloeGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltNexus6000PuffsAloeGrape.webp?v=1785100168');
const freshMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltNexus6000PuffsFreshMint.webp?v=1785100168');
const pineapplePassionImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltNexus6000PuffsPineapplePassionLime.webp?v=1785100168');
const pinkLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltNexus6000PuffsPinkLemonade.webp?v=1785100168');

const galleryImages = [
  heroImg,
  aloeGrapeImg,
  freshMintImg,
  pineapplePassionImg,
  pinkLemonadeImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct82() {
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
    price: 40,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: aloeGrapeImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.8,
    reviews_count: 66,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '6,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-50', handle, ...payload }).select();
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
    sku: v.sku || `PODSALT-NEXUS6K-${idx + 1}`,
    price: parseFloat(v.price) || 40,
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

syncProduct82().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
