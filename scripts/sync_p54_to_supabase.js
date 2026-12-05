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

const extracted = JSON.parse(fs.readFileSync('scripts/p54_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-joinone-ice-25000-puffs-50mg-pod-kit-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_JoinOne_Ice_25000_Puffs_50mg_Pod_Kit_in_UAE.png?v=1779882461');
const doubleMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsDoubleMint.png?v=1777838872');
const mangoKingImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoKing.png?v=1777838872');
const mangoPeachWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoPeachWatermelon.png?v=1777838871');
const cheeseCakeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgCheeseCakeflavour.png?v=1777838872');
const kiwiPassionFruitGuavaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgKiwiPassionFruitGuava.png?v=1777838871');
const watermelonIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgWatermelonIceflavour.png?v=1777838871');

const flavorImages = {
  'Double Mint': doubleMintImg,
  'Mango King': mangoKingImg,
  'Mango Peach Watermelon': mangoPeachWatermelonImg,
  'Cheese Cake': cheeseCakeImg,
  'Kiwi Passion Fruit Guava': kiwiPassionFruitGuavaImg,
  'Watermelon Ice': watermelonIceImg
};

const galleryImages = [
  heroImage,
  doubleMintImg,
  mangoKingImg,
  mangoPeachWatermelonImg,
  cheeseCakeImg,
  kiwiPassionFruitGuavaImg,
  watermelonIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct54() {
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
    category: 'Pods System',
    tags: extracted.product.tags,
    price: 50,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: doubleMintImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.9,
    reviews_count: 54,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '25,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-22', handle, ...payload }).select();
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
    sku: v.sku || `ELFBAR-JOINONE25K-${idx + 1}`,
    price: parseFloat(v.price) || 50,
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

syncProduct54();
