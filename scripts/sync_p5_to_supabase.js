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

const extracted = JSON.parse(fs.readFileSync('scripts/p5_extracted_data.json', 'utf8'));
const handle = 'buy-waka-sopro-pa10000-puffs-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKA_soPro_PA10000_puffs_50mg.webp?v=1792413240');
const mangoPeachImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgMangoPeach.webp?v=1792413266');
const sakuraGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgSakuraGrape.webp?v=1792413274');
const cranberryGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgCranberryGrape.webp?v=1792413289');
const kiwiPassionGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgKIWIPASSIONGUAVA.webp?v=1792413254');

const flavorImages = {
  'Mango Peach': mangoPeachImg,
  'Sakura Grape': sakuraGrapeImg,
  'Cranberry Grape': cranberryGrapeImg,
  'Kiwi Passion Guava': kiwiPassionGuavaImg
};

const galleryImages = [
  heroImage,
  mangoPeachImg,
  sakuraGrapeImg,
  cranberryGrapeImg,
  kiwiPassionGuavaImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct5() {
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

  const rawRow = extracted.product.raw_row || [];
  const tags = rawRow[2] ? rawRow[2].split(',').map(t => t.trim()).filter(Boolean) : ['All Disposable', 'shop', 'WAKA'];
  const seoTitle = rawRow[14] || 'Buy WAKA soPro PA10000 Puffs 50mg in UAE | Fast Delivery';
  const seoDesc = rawRow[15] || 'Buy WAKA soPro PA10000 Puffs 50mg in UAE 10000 puffs, 5% nicotine, different flavors, Same-day delivery Dubai and UAE. Shop original rechargeable disposables now';

  const payload = {
    title: extracted.product.title,
    description_html: extracted.product.description_html,
    vendor: 'Waka',
    category: 'Disposable Vape',
    tags,
    price: 50,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: mangoPeachImg,
    gallery_images: galleryImages,
    seo_title: seoTitle,
    seo_description: seoDesc,
    rating: 4.7,
    reviews_count: 63,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '10,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-82', handle, ...payload }).select();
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
    sku: v.sku || `WAKA-PA10000-${idx + 1}`,
    price: parseFloat(v.price) || 50,
    compare_at_price: null,
    inventory_quantity: 100,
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

syncProduct5();
