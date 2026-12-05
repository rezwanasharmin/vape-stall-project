const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE.webp?v=1785084305',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Lemon_lime.webp?v=1785084319',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Sweet_mint_brust.webp?v=1785084334',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Watermelon_strawberry.webp?v=1785084372',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Pearl_Pro_10000_Puffs_20mg_in_UAE_Grape_ice.webp?v=1785084384'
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
