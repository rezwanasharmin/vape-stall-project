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

const extracted = JSON.parse(fs.readFileSync('scripts/p35_extracted_data.json', 'utf8'));
const handle = 'buy-elf-bar-ep8000-puffs-disposable-vape-20mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_Bar_EP8000_Puffs_Disposable_Vape_20mg_in_UAE.png?v=1779780643');
const blackRaspberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsBlackRaspberry_f36f7c93-b2eb-4b14-b8bd-919816a05968.png?v=1777817881');
const colaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsCola_56db0153-6f46-4cf1-80e4-c125a12f722d.png?v=1777817879');
const doubleMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsDoubleMango_bfc26251-86c6-4a21-b517-1de60acbe6e8.png?v=1777817880');
const strawberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsStrawberryIce_64dd4cf9-f1aa-4523-aabb-6fdc9ba8a480.png?v=1777817880');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsWatermelon_676b9f97-a083-470a-a959-75c938d18447.png?v=1777817879');

const flavorImages = {
  'Black Raspberry': blackRaspberryImg,
  'Cola': colaImg,
  'Double Mango': doubleMangoImg,
  'Strawberry Ice': strawberryIceImg,
  'Watermelon': watermelonImg
};

const galleryImages = [
  heroImage,
  blackRaspberryImg,
  colaImg,
  doubleMangoImg,
  strawberryIceImg,
  watermelonImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

async function syncProduct35() {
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
    price: 38,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: blackRaspberryImg,
    gallery_images: galleryImages,
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: 4.9,
    reviews_count: 28,
    in_stock: true,
    is_out_of_stock: false,
    puffs: '8,000 Puffs',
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
    prodRes = await supabase.from('products').insert({ id: 'prod-4', handle, ...payload }).select();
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
    sku: v.sku || `ELFBAR-EP8000-${idx + 1}`,
    price: parseFloat(v.price) || 38,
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

syncProduct35();
