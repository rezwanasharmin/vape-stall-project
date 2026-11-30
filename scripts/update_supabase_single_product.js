const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

// Load .env.local
const envFile = fs.readFileSync('.env.local', 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const idx = trimmed.indexOf('=');
    if (idx > 0) {
      env[trimmed.substring(0, idx).trim()] = trimmed.substring(idx + 1).trim();
    }
  }
});

const supabaseUrl = env['NEXT_PUBLIC_SUPABASE_URL'];
const supabaseKey = env['NEXT_PUBLIC_SUPABASE_ANON_KEY'];
const supabase = createClient(supabaseUrl, supabaseKey);

const handle = 'buy-relx-ace-20000-puffs-20mg-vape-in-dubai';
const flavors = [
  'Fresh Mint',
  'Pineapple Passion',
  'Strawberry Burst',
  'Taro Ice Cream',
  'Watermelon Chill',
  'Tangy Grape',
  'Blueberry Raspberry',
  'Creamy Tobacco',
  'Pistachio Delight',
  'Kiwi Guava Passion'
];
const quantityTypes = ['1Pc/1Device', '10Pc/1Box'];

async function fixProduct() {
  const { data, error } = await supabase
    .from('products')
    .update({
      flavors: flavors,
      quantity_types: quantityTypes,
      alt_image_url: 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRelxACE20000Puffs20mgFreshMint.webp%3Fv%3D1794777357'
    })
    .eq('handle', handle)
    .select('id, handle, title, flavors, quantity_types, image_url, gallery_images');

  if (error) {
    console.error('Error:', error);
  } else {
    console.log('Fixed product in Supabase:', data);
  }
}

fixProduct();
