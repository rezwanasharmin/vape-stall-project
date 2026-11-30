const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

// 1. Read .env.local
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

const handle = 'buy-waka-blade-50000-puffs-20mg';

const mainHeroImage = 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWakaBlade50000Puffs_20mgdisposableVape_result.webp%3Fv%3D1790245340';
const strawberryKiwiImage = 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FStrawberryKiwi_result_3fd37f45-224d-4f6b-af20-99b56bb91c25.webp%3Fv%3D1790245340';
const watermelonChillImage = 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FWatermelonChill_result.webp%3Fv%3D1790245340';
const bananaIceImage = 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FBananaIce_result.webp%3Fv%3D1790245340';
const sakuraGrapeImage = 'https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FSakuraGrape_result.webp%3Fv%3D1790245340';

const gallery = [
  mainHeroImage,
  strawberryKiwiImage,
  watermelonChillImage,
  bananaIceImage,
  sakuraGrapeImage
];

const flavorImages = {
  'Strawberry Kiwi': strawberryKiwiImage,
  'Watermelon Chill': watermelonChillImage,
  'Banana Ice': bananaIceImage,
  'Sakura Grape': sakuraGrapeImage
};

const flavors = [
  'Strawberry Kiwi',
  'Watermelon Chill',
  'Banana Ice',
  'Sakura Grape',
  'Blue Razz Blackberry',
  'Triple Mango',
  'Pineapple Passion Fruit',
  'Miami Mint',
  'Mango Peach Watermelon'
];

async function updateWakaBlade() {
  console.log('--- Updating Waka Blade 50000 20mg in Supabase ---');
  const { data, error } = await supabase
    .from('products')
    .update({
      image_url: mainHeroImage,
      alt_image_url: strawberryKiwiImage,
      gallery_images: gallery,
      flavors: flavors,
      quantity_types: ['1Pc/1Device', '10Pc/1Box'],
      rating: 4.9,
      reviews_count: 52
    })
    .eq('handle', handle)
    .select('id, handle, title, image_url, flavors');

  if (error) {
    console.error('Supabase Error:', error);
  } else {
    console.log('Successfully updated Supabase for Waka Blade:', data);
  }
}

updateWakaBlade();
