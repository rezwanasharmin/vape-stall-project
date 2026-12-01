const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs.webp?v=1794670476',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Black_Dragon.webp?v=1794670514',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Black_Ice.webp?v=1794670540',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Cherry_Pomegranate.webp?v=1794670593',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs_Apple_Grape.webp?v=1794670610'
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
