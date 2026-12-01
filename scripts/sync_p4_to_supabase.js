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

const extracted = JSON.parse(fs.readFileSync('scripts/p4_extracted_data.json', 'utf8'));
const handle = 'buy-nasty-smooth-series-20mg-salt-nicotine-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt.webp?v=1791989950");
const mangoPeachImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_MANGO_PEACH.webp?v=1791990010");
const mentholImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_MENTHOL.webp?v=1791990181");
const cubanoImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_CUBANO_result.webp?v=1791990205");
const guavaIceImage = toCloudinary("https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_GUAVAICE.webp?v=1791990219");

const flavorImages = {
  "MANGO PEACH": mangoPeachImage,
  "MENTHOL": mentholImage,
  "CUBANO": cubanoImage,
  "GUAVA ICE": guavaIceImage
};

const flavors = extracted.variants.map(v => v.opt1Value).filter(Boolean);

async function syncProduct4() {
  console.log('1. Checking existing product in Supabase...');
  const { data: existing } = await supabase
    .from('products')
    .select('id, handle')
    .eq('handle', handle)
    .maybeSingle();

  const payload = {
    title: extracted.product.title,
    description_html: extracted.product.description_html,
    vendor: 'Nasty',
    category: 'E-Liquid',
    tags: extracted.product.tags,
    price: 35,
    compare_at_price: null,
    image_url: heroImage,
    alt_image_url: mangoPeachImage,
    gallery_images: [
      heroImage,
      mangoPeachImage,
      mentholImage,
      cubanoImage,
      guavaIceImage
    ],
    seo_title: extracted.product.seo_title,
    seo_description: extracted.product.seo_description,
    rating: extracted.product.rating || 4.5,
    reviews_count: extracted.product.reviews_count || 70,
    in_stock: true,
    is_out_of_stock: false,
    nicotine: '20mg',
    flavors,
    quantity_types: ['1Pc/30ml Bottle']
  };

  let prodRes;
  if (existing) {
    console.log('Updating existing row id:', existing.id);
    prodRes = await supabase.from('products').update(payload).eq('handle', handle).select();
  } else {
    console.log('Inserting new row...');
    prodRes = await supabase.from('products').insert({ id: 'prod-81', handle, ...payload }).select();
  }

  if (prodRes.error) {
    console.error('Error syncing product:', prodRes.error);
    process.exit(1);
  } else {
    console.log('Product synced successfully:', prodRes.data?.[0]?.title);
  }

  console.log('2. Deleting old variants if any...');
  const { error: delErr } = await supabase
    .from('product_variants')
    .delete()
    .eq('product_handle', handle);

  if (delErr) {
    console.error('Error deleting old variants:', delErr);
  } else {
    console.log('Old variants cleared.');
  }

  console.log('3. Inserting 10 variants...');
  const rowsToInsert = extracted.variants.map((v, idx) => ({
    product_handle: handle,
    flavor: v.opt1Value,
    quantity_type: '1Pc/30ml Bottle',
    sku: v.sku || `NASTY-SM20-${idx + 1}`,
    price: v.price || 35,
    compare_at_price: null,
    inventory_quantity: 100,
    image_url: flavorImages[v.opt1Value] || heroImage
  }));

  const { data: insertedVariants, error: insertErr } = await supabase
    .from('product_variants')
    .insert(rowsToInsert)
    .select();

  if (insertErr) {
    console.error('Error inserting variants:', insertErr);
    process.exit(1);
  } else {
    console.log(`Successfully inserted ${insertedVariants.length} variants!`);
  }
}

syncProduct4();
