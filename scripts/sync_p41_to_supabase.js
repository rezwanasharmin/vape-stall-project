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

const extracted = JSON.parse(fs.readFileSync('scripts/p41_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-mega-max-40000-puff-6mg-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Mega_Max_40000_Puff_6mg_Vape_in_UAE.png?v=1780250802');
const berryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000BerryIce_35e528ce-d6c7-4289-9fb9-d68303ee8456.png?v=1777816361');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000LemonMint_0f1cc55b-f102-4a10-a212-3f260531b80c.png?v=1777816364');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000MangoPineapple_5c661925-b21d-4486-9b5a-637d0df6c381.png?v=1777816361');
const mintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000Mint_821fd89f-883e-440d-88ae-2622b542c610.png?v=1777816361');
const strawberryPunchImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000StrawberryPunch_86f61dbb-3abe-405d-9e20-fc376c7bb4eb.png?v=1777816361');

const flavorImages = {
  'Berry Ice': berryIceImg,
  'Lemon Mint': lemonMintImg,
  'Mango Pineapple': mangoPineappleImg,
  'Mint': mintImg,
  'Strawberry Punch': strawberryPunchImg
};

const galleryImages = [
  heroImage,
  berryIceImg,
  lemonMintImg,
  mangoPineappleImg,
  mintImg,
  strawberryPunchImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct41() {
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
    price: 50,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: berryIceImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.8,
    reviews_count: 10,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '40,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-6', handle, ...payload }).select();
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
    sku: v.sku || `ALFAKHER-MEGAMAX40K-${idx + 1}`,
    price: parseFloat(v.price) || 50,
    compare_at_price: null,
    inventory_quantity: 10,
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

syncProduct41();
