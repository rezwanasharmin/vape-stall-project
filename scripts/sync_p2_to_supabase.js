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

const extracted = JSON.parse(fs.readFileSync('scripts/p2_extracted_data.json', 'utf8'));

const heroImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWakaSoPro20000Puffs50mginDubai_UAE_result.webp%3Fv%3D1790263998";
const strawberryKiwiImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FStrawberryKiwi_result_0789fe0c-acd9-4b99-a3ef-a0487d653a92.webp%3Fv%3D1790263998";
const freshMintImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FFreshMint_result.webp%3Fv%3D1790263998";
const darkCherryImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FDarkCherry_result.webp%3Fv%3D1790263998";
const watermelonChillImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWatermelonChill_result.webp%3Fv%3D1790245340";
const cappuccinoImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWakaPA25000Puffs50mgCAPPUCCINO.webp%3Fv%3D1792418376";
const cranberryGrapeImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FCranberryGrape_result.webp%3Fv%3D1790263998";

const flavorImages = {
  "Strawberry Kiwi": strawberryKiwiImage,
  "Fresh Mint": freshMintImage,
  "Dark Cherry": darkCherryImage,
  "Watermelon Chill vape": watermelonChillImage,
  "Cappuccino": cappuccinoImage
};

async function syncProduct2() {
  console.log('1. Updating product in Supabase...');
  const { data: updatedProd, error: prodErr } = await supabase
    .from('products')
    .update({
      title: extracted.product.title,
      description_html: extracted.product.description_html,
      vendor: 'Waka',
      category: 'Disposable Vape',
      tags: extracted.product.tags,
      price: 50,
      compare_at_price: null,
      image_url: heroImage,
      alt_image_url: strawberryKiwiImage,
      gallery_images: [
        heroImage,
        strawberryKiwiImage,
        freshMintImage,
        darkCherryImage,
        watermelonChillImage,
        cappuccinoImage,
        cranberryGrapeImage
      ],
      seo_title: extracted.product.seo_title,
      seo_description: extracted.product.seo_description,
      rating: 4.8,
      reviews_count: 66,
      in_stock: true,
      is_out_of_stock: false,
      puffs: '20,000 Puffs',
      nicotine: '50mg',
      flavors: [
        "Strawberry Kiwi",
        "Blueberry Raspberry",
        "Fresh Mint",
        "Watermelon Chill vape",
        "Grape Apple",
        "Sour Apple",
        "Triple Mango",
        "Dark Cherry",
        "Peach Ice",
        "Cappuccino"
      ],
      quantity_types: [
        "1Pc/1Device",
        "10Pc/1Box"
      ]
    })
    .eq('handle', 'waka-sopro-20000-puffs-50mg-in-uae')
    .select();

  if (prodErr) {
    console.error('Error updating product:', prodErr);
  } else {
    console.log('Product updated successfully:', updatedProd?.[0]?.title);
  }

  console.log('2. Deleting old variants if any...');
  const { error: delErr } = await supabase
    .from('product_variants')
    .delete()
    .eq('product_handle', 'waka-sopro-20000-puffs-50mg-in-uae');

  if (delErr) {
    console.error('Error deleting old variants:', delErr);
  } else {
    console.log('Old variants cleared.');
  }

  console.log('3. Inserting 20 new variants...');
  const rowsToInsert = extracted.variants.map((v) => ({
    product_handle: 'waka-sopro-20000-puffs-50mg-in-uae',
    flavor: v.flavor,
    quantity_type: v.quantity,
    sku: v.sku || null,
    price: v.price,
    compare_at_price: null,
    inventory_quantity: 100,
    image_url: flavorImages[v.flavor] || heroImage
  }));

  const { data: insertedVariants, error: insertErr } = await supabase
    .from('product_variants')
    .insert(rowsToInsert)
    .select();

  if (insertErr) {
    console.error('Error inserting variants:', insertErr);
  } else {
    console.log(`Successfully inserted ${insertedVariants.length} variants!`);
  }
}

syncProduct2();
