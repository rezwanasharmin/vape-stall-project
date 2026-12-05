const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AirBarNano800puffs0mgdisposablevape_result.webp?v=1789675764',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TRIPLEMANGO_result.webp?v=1789675764',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WATERMELONCANDY_result.webp?v=1789675764',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazzIce_result.webp?v=1789675764',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueberryIce_result_1ac2bf7f-ffe3-49fe-8c12-7424b6306ee5.webp?v=1789675764'
];

function checkUrl(u) {
  return new Promise((resolve) => {
    const clUrl = toCloudinary(u);
    https.get(clUrl, (res) => {
      resolve({ status: res.statusCode, clUrl });
      res.resume();
    }).on('error', (err) => {
      resolve({ status: 'ERR: ' + err.message, clUrl });
    });
  });
}

(async () => {
  let hasError = false;
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res.status, res.clUrl);
    if (res.status !== 200) hasError = true;
  }
  if (hasError) process.exit(1);
})();
