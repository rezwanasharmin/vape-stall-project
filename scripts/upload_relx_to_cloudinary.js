const fs = require('fs');
const cloudinary = require('cloudinary').v2;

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

cloudinary.config({
  cloud_name: env['NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME'] || 'xobokdgm',
  api_key: env['CLOUDINARY_API_KEY'],
  api_secret: env['CLOUDINARY_API_SECRET'],
  secure: true
});

const imagesToUpload = [
  {
    key: 'main',
    flavor: null,
    public_id: 'relx-ace-20000-20mg-main',
    url: 'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_ACE_20000_Puffs_20mg.webp?v=1794777320'
  },
  {
    key: 'fresh_mint',
    flavor: 'Fresh Mint',
    public_id: 'relx-ace-20000-20mg-fresh-mint',
    url: 'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgFreshMint.webp?v=1794777357'
  },
  {
    key: 'pineapple_passion',
    flavor: 'Pineapple Passion',
    public_id: 'relx-ace-20000-20mg-pineapple-passion',
    url: 'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgPineapplePassion.webp?v=1794777331'
  },
  {
    key: 'strawberry_burst',
    flavor: 'Strawberry Burst',
    public_id: 'relx-ace-20000-20mg-strawberry-burst',
    url: 'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgSTRAWBERRYBURST.webp?v=1794777339'
  },
  {
    key: 'taro_ice_cream',
    flavor: 'Taro Ice Cream',
    public_id: 'relx-ace-20000-20mg-taro-ice-cream',
    url: 'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgTaroIceCream.webp?v=1794777348'
  }
];

async function uploadAll() {
  console.log('--- Starting Cloudinary Upload for Relx ACE 20000 20mg ---');
  const results = {};

  for (const item of imagesToUpload) {
    console.log(`Uploading ${item.key} (${item.public_id})...`);
    try {
      const res = await cloudinary.uploader.upload(item.url, {
        folder: 'vapstall/products/relx-ace-20000-20mg',
        public_id: item.public_id,
        overwrite: true,
        resource_type: 'image'
      });
      console.log(`Uploaded! Secure URL: ${res.secure_url}`);
      results[item.key] = {
        flavor: item.flavor,
        public_id: res.public_id,
        secure_url: res.secure_url,
        width: res.width,
        height: res.height,
        format: res.format
      };
    } catch (err) {
      console.error(`Error uploading ${item.key}:`, err.message);
    }
  }

  fs.writeFileSync('scripts/relx_cloudinary_urls.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('--- All images saved to scripts/relx_cloudinary_urls.json ---');
}

uploadAll();
