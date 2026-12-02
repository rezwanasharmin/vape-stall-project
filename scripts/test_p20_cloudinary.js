const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg.webp?v=1794672248',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Ice_Mint.webp?v=1794672264',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Lush_Ice.webp?v=1794672278',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Blueberry_Ice.webp?v=1794672306',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Glaze_Plus_12000_Puffs_20mg_Grape_Ice.webp?v=1794672334'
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
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res.status, res.clUrl);
  }
})();
