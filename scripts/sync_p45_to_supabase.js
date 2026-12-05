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

const extracted = JSON.parse(fs.readFileSync('scripts/p45_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-ice-adjust-15000-puff-6mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Ice_Adjust_15000_Puff_6mg_Vape_UAE-67eb-40ae-bf7d-d68440da692a.png?v=1780221680');
const berryBlueImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsBerryBlue_93f608e3-b6a7-4c97-8929-ba15db92e6a9.png?v=1777816027');
const lushIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsLushIce_20962d5b-fa2c-44aa-bafa-0f520e67943b.png?v=1777816026');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsMangoPineapple_e0336aff-5322-42b1-81ea-69b3e8d5d72c.png?v=1777816026');
const peachIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsPeachice_0ab87395-001b-4f80-b352-2a595397ecb9.png?v=1777816026');
const twoAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsTWOAPPLE_89b5a4fb-98a4-45da-9ef9-1dc81b0219f7.png?v=1777816026');

const flavorImages = {
  'Berry Blue': berryBlueImg,
  'Lush Ice': lushIceImg,
  'Mango Pineapple': mangoPineappleImg,
  'Peach ice': peachIceImg,
  'Two Apple': twoAppleImg
};

const galleryImages = [
  heroImage,
  berryBlueImg,
  lushIceImg,
  mangoPineappleImg,
  peachIceImg,
  twoAppleImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct45() {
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
    price: 45,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: berryBlueImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.5,
    reviews_count: 20,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '15,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-10', handle, ...payload }).select();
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
    sku: v.sku || `ALFAKHER-ICEADJ15K-${idx + 1}`,
    price: parseFloat(v.price) || 45,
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

syncProduct45();
