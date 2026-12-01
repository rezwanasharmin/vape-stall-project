const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh.webp?v=1794667811',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Brown_Leather.webp?v=1794667836',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Pink_Silk.webp?v=1794667870',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Carbon.webp?v=1794667895',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_Pro_3_Pod_Kit_1500mAh_Black_Leather.webp?v=1794667914'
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
