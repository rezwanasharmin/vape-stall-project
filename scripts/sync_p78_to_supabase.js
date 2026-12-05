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

const extracted = JSON.parse(fs.readFileSync('scripts/p78_extracted_data.json', 'utf8'));
const handle = 'buy-fummo-king-6000-puffs-20mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg.webp?v=1784305099');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Fummo_Grape.webp?v=1784305118');
const mangoPeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Mango_Peach.webp?v=1784305139');
const blueberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Blue_berry.webp?v=1784305155');
const doubleAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Double_Apple.webp?v=1784305174');
const freshMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Fresh_Mint.webp?v=1784305210');

const flavorImages = {
  'Grape': grapeImg,
  'Mango Peach': mangoPeachImg,
  'Blueberry': blueberryImg,
  'Double Apple': doubleAppleImg,
  'Fresh Mint': freshMintImg
};

const galleryImages = [
  heroImg,
  grapeImg,
  mangoPeachImg,
  blueberryImg,
  doubleAppleImg,
  freshMintImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device', '10pc/1Box'];

async function syncProduct78() {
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
    vendor: 'Fummo',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 39,
    compare_at_price: null,
    image_url: heroImg,
    alt_image_url: grapeImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 5.0,
    reviews_count: 76,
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
    prodRes = await supabase.from('products').insert({ id: 'prod-46', handle, ...payload }).select();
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
    sku: v.sku || `FUMMO-KING6K-${idx + 1}`,
    price: parseFloat(v.price) || 39,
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

syncProduct78().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
