const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AirBarNano800puffs20mgdisposablevape_result.webp?v=1789909375',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Grape_result.webp?v=1789909375',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Strawberry_result.webp?v=1789909375',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Tripplemango_result.webp?v=1789909375',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Blackcurrant_result.webp?v=1789909375'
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
