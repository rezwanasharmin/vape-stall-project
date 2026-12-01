const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W.webp?v=1794652417',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Black_Warrior.webp?v=1794652431',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Brown_Python.webp?v=1794652445',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Jungle_Green.webp?v=1794652459',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Amber_Orange.webp?v=1794652478'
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
