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

const extracted = JSON.parse(fs.readFileSync('scripts/p3_extracted_data.json', 'utf8'));

const heroImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRELXEssential2Device.webp%3Fv%3D1791982119";
const orangeImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRELX_Essential_2_Device_Orange.webp%3Fv%3D1791982184";
const greyImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRELX_Essential_2_Device_grey.webp%3Fv%3D1791982170";

async function syncProduct3() {
  console.log('1. Updating product in Supabase...');
  const { data: updatedProd, error: prodErr } = await supabase
    .from('products')
    .update({
      title: extracted.product.title,
      description_html: extracted.product.description_html,
      vendor: 'RELX',
      category: 'Pods System',
      tags: extracted.product.tags,
      price: 135,
      compare_at_price: null,
      image_url: heroImage,
      alt_image_url: orangeImage,
      gallery_images: [
        heroImage,
        orangeImage,
        greyImage
      ],
      seo_title: extracted.product.seo_title,
      seo_description: extracted.product.seo_description,
      rating: 4.8,
      reviews_count: 55,
      in_stock: true,
      is_out_of_stock: false,
      nicotine: 'Pod Device',
      flavors: [
        "Orange",
        "Grey"
      ],
      quantity_types: [
        "1Pc/1Device"
      ]
    })
    .eq('handle', 'buy-relx-essential-2-device-uae')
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
    .eq('product_handle', 'buy-relx-essential-2-device-uae');

  if (delErr) {
    console.error('Error deleting old variants:', delErr);
  } else {
    console.log('Old variants cleared.');
  }

  console.log('3. Inserting variants for Orange and Grey...');
  const rowsToInsert = [
    {
      product_handle: 'buy-relx-essential-2-device-uae',
      flavor: 'Orange',
      quantity_type: '1Pc/1Device',
      sku: 'RELX-ESS2-ORG',
      price: 135,
      compare_at_price: null,
      inventory_quantity: 100,
      image_url: orangeImage
    },
    {
      product_handle: 'buy-relx-essential-2-device-uae',
      flavor: 'Grey',
      quantity_type: '1Pc/1Device',
      sku: 'RELX-ESS2-GRY',
      price: 135,
      compare_at_price: null,
      inventory_quantity: 100,
      image_url: greyImage
    }
  ];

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

syncProduct3();
