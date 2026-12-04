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

const extracted = JSON.parse(fs.readFileSync('scripts/p44_extracted_data.json', 'utf8'));
const handle = 'buy-al-fakher-crown-bar-sound-12000-puff-6mg-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Sound_12000_puff_6mg_vape_UAE.png?v=1780250069');
const blackcurrantMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBlackcurrantMint_34fffc68-6ec8-40a0-9834-e065addf330f.png?v=1777816082');
const blueOceanImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBLUEOCEAN_ea3fbe07-a7a0-43f0-99c3-165a4bddd369.png?v=1777816081');
const blueRazzLemonadeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBlueRazzLemonade_c0704579-a131-4e54-b15f-5ab5af49baab.png?v=1777816082');
const cherryFiestaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGCHERRYFIESTA_f205957a-04a4-4c97-bcf1-8aa06f2962c7.png?v=1777816082');
const lemonLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGLEMONLIME_6086f355-275b-49f3-98d7-2758d4149e59.png?v=1777816082');

const flavorImages = {
  'Blackcurrant Mint': blackcurrantMintImg,
  'Blue Ocean': blueOceanImg,
  'Blue Razz Lemonade': blueRazzLemonadeImg
};

const galleryImages = [
  heroImage,
  blackcurrantMintImg,
  blueOceanImg,
  blueRazzLemonadeImg,
  cherryFiestaImg,
  lemonLimeImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct44() {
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
    price: 40,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: blackcurrantMintImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.0,
    reviews_count: 10,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '12,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-9', handle, ...payload }).select();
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
    sku: v.sku || `ALFAKHER-SOUND12K-${idx + 1}`,
    price: parseFloat(v.price) || 40,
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

syncProduct44();
