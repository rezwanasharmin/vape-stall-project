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

const extracted = JSON.parse(fs.readFileSync('scripts/p46_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-bc10000-puff-disposable-vape-50mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_BC10000_Puff_Disposable_Vape_50MG_in_UAE.png?v=1780221441');
const blackberryCranberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlackberryCranberry_dae0f619-040f-4b24-ace6-8650c204af7a.png?v=1777816655');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlueRazzIce_d623e3ed-6096-4ee6-a06b-441f72052684.png?v=1777816656');
const lemonLimeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGLemonLime_f83ffaff-92db-40cb-8f84-53b2113bee2c.png?v=1777816656');
const pineappleStrawberryBananaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGPineappleStrawberryBanana_788b570c-ce0e-450c-8bfb-d220f781d06b.png?v=1777816656');
const strawberryKiwiIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGStrawberryKiwiIce_e21a797b-b1b5-49da-b0d3-cfaa1a24da7e.png?v=1777816655');
const tobaccoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGTobacco_8a440f20-cce6-4cc0-9a8f-be8b241e3d8f.png?v=1777816656');

const flavorImages = {
  'Blackberry Cranberry': blackberryCranberryImg,
  'Blue Razz Ice': blueRazzIceImg,
  'Lemon Lime': lemonLimeImg,
  'Pineapple Strawberry Banana': pineappleStrawberryBananaImg,
  'Strawberry Kiwi Ice': strawberryKiwiIceImg,
  'Tobacco': tobaccoImg
};

const galleryImages = [
  heroImage,
  blackberryCranberryImg,
  blueRazzIceImg,
  lemonLimeImg,
  pineappleStrawberryBananaImg,
  strawberryKiwiIceImg,
  tobaccoImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct46() {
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
    vendor: 'Elf bar',
    category: 'Disposable Vape',
    tags: extracted.product.tags,
    price: 40,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: blackberryCranberryImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.9,
    reviews_count: 42,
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
    prodRes = await supabase.from('products').insert({ id: 'prod-11', handle, ...payload }).select();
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
    sku: v.sku || `ELFBAR-BC10000-50MG-${idx + 1}`,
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

syncProduct46();
