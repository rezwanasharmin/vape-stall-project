const https = require('https');

function toCloudinary(url) {
  return `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;
}

const testUrls = [
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaSoPro20000Puffs50mginDubai_UAE_result.webp?v=1790263998",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/StrawberryKiwi_result_0789fe0c-acd9-4b99-a3ef-a0487d653a92.webp?v=1790263998",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FreshMint_result.webp?v=1790263998",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/DarkCherry_result.webp?v=1790263998",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/CranberryGrape_result.webp?v=1790263998",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonChill_result.webp?v=1790245340",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgCAPPUCCINO.webp?v=1792418376"
];

testUrls.forEach(url => {
  const cUrl = toCloudinary(url);
  https.get(cUrl, (res) => {
    console.log(`[Status ${res.statusCode}] ${url.split('/').pop().split('?')[0]}`);
  }).on('error', (e) => {
    console.error(`Error for ${url}:`, e.message);
  });
});
