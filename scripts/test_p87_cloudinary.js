const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE.webp?v=1785254271',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Double_Apple_Ice.webp?v=1785254289',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Mango_Ice.webp?v=1785254303',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Strawberry_Ice.webp?v=1785254317',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Maskking_Ultra_50K_Puffs_50mg_in_UAE_Cherry_Ice.webp?v=1785254332'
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
