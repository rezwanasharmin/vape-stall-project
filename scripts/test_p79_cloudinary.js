const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_salt_15000_Puffs_20mg_in_UAE.webp?v=1785079376',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_salt_15000_Puffs_20mg_in_UAE_Freshmint.webp?v=1785079411',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_salt_15000_Puffs_20mg_in_UAE_Banana_ice.webp?v=1785079441',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_salt_15000_Puffs_20mg_in_UAE_Blueraspberry.webp?v=1785079469',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_salt_15000_Puffs_20mg_in_UAE_Colalime.webp?v=1785079568'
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
