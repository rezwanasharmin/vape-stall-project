const https = require('https');

function toCloudinary(url) {
  return `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;
}

const testUrls = [
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELXEssential2Device.webp?v=1791982119",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Essential_2_Device_Orange.webp?v=1791982184",
  "https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Essential_2_Device_grey.webp?v=1791982170"
];

testUrls.forEach(url => {
  const cUrl = toCloudinary(url);
  https.get(cUrl, (res) => {
    console.log(`[Status ${res.statusCode}] ${url.split('/').pop().split('?')[0]}`);
  }).on('error', (e) => {
    console.error(`Error for ${url}:`, e.message);
  });
});
