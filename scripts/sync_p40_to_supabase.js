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

const extracted = JSON.parse(fs.readFileSync('scripts/p40_extracted_data.json', 'utf8'));
const handle = 'al-fakher-salt-nicotine-30mg-e-liquid';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_30mg_Salt_Nicotine_E_Liquid_30ml_in_UAE.png?v=1779828174');
const blueRazzLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidBlueRazzLemonade_f951e442-ba07-490c-9118-3fca053d38f9.png?v=1777816396');
const blueberryRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidBlueberryRaspberry_fa75e7c7-ba1a-411f-b03f-bd0cba717653.png?v=1777816396');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidLemonMint_44e13a0c-4de6-43ce-b888-fc411ec57459.png?v=1777816396');
const mangoPineappleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidMangoPineapple_429fcaef-78b9-44df-96d9-03b61087432c.png?v=1777816396');
const mixedBerriesImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidMixedBerries_f5bad97c-c670-43fb-a9c9-5b793447b3cf.png?v=1777816396');

const flavorImages = {
  'Blue Razz Lemonade': blueRazzLemonadeImg,
  'Blueberry Raspberry': blueberryRaspberryImg,
  'Lemon Mint': lemonMintImg,
  'Mango Pineapple': mangoPineappleImg,
  'Mixed Berries': mixedBerriesImg
};

const galleryImages = [
  heroImage,
  blueRazzLemonadeImg,
  blueberryRaspberryImg,
  lemonMintImg,
  mangoPineappleImg,
  mixedBerriesImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct40() {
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
    category: 'E-Liquid',
    tags: extracted.product.tags,
    price: 35,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: blueRazzLemonadeImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.0,
    reviews_count: 20,
    in_stock: true,
    is_out_of_stock: false,
    nicotine: '30mg',
    flavors,
    quantity_types: quantityTypes
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-5', handle, ...payload }).select();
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
    sku: v.sku || `ALFAKHER-SALT30-${idx + 1}`,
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

syncProduct40();
