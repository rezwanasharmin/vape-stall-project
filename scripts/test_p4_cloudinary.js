const https = require('https');

function toCloudinary(url) {
  return `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;
}

const testUrls = [
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt.webp?v=1791989950",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_MANGO_PEACH.webp?v=1791990010",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_MENTHOL.webp?v=1791990181",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_CUBANO_result.webp?v=1791990205",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Smooth_Series_20MG_Salt_GUAVAICE.webp?v=1791990219"
];

testUrls.forEach(url => {
  const cUrl = toCloudinary(url);
  https.get(cUrl, (res) => {
    console.log(`[Status ${res.statusCode}] ${url.split('/').pop().split('?')[0]}`);
  }).on('error', (e) => {
    console.error(`Error for ${url}:`, e.message);
  });
});
