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

const extracted = JSON.parse(fs.readFileSync('scripts/p105_extracted_data.json', 'utf8'));
const handle = 'buy-mazaya-cloud-aura-50000-puffs-6mg';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MazayaCloudAURA50000PuffsDisposableVape6mg_result.webp?v=1789912207');
const berryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BerryIce_result.webp?v=1789912207');
const grapeMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeMint_result.webp?v=1789912207');
const loveImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Love_result.webp?v=1789912207');
const mangoIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MangoIce_result_fb0f66e9-625a-4a7d-872a-fe859842c424.webp?v=1789912207');

const flavorImages = {
  'Berry Ice': berryIceImg,
  'Grape Mint': grapeMintImg,
  'Love': loveImg,
  'Mango Ice': mangoIceImg
};

const galleryImages = [
  heroImg,
  berryIceImg,
  grapeMintImg,
  loveImg,
  mangoIceImg
];

// Opt1 = Quantity Type, Opt2 = Flavours
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const flavors = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct105() {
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
    vendor: 'Mazaya',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 49,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: berryIceImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.8,
    reviews_count: 60,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '50,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-75', handle, ...payload }).select();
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
    flavor: v.opt2Value,
    quantity_type: v.opt1Value || null,
    sku: v.sku || `MAZAYA-AURA50K-${idx + 1}`,
    price: parseFloat(v.price) || 49,
    compare_at_price: null,
    inventory_quantity: 100,
    image_url: flavorImages[v.opt2Value] || heroImg
  }));

  const { error: insErr } = await supabase.from('product_variants').insert(rowsToInsert);
  if (insErr) {
    console.error('Error inserting variants:', insErr);
    process.exit(1);
  }
  console.log(`Inserted ${rowsToInsert.length} variants successfully.`);
}

syncProduct105().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
