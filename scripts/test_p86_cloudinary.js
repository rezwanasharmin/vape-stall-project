const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE.webp?v=1785252869',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Grape_Ice.webp?v=1785252884',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Kiwi_Passion_Guava_Ice.webp?v=1785252905',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_bounce_turbo_60000_puffs_20MG_UAE_Watermelon_Ice.webp?v=1785252951',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazz.webp?v=1785252855'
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
