const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine.webp?v=1794677295',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_BLUEBERRY.webp?v=1794677315',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_GRAPE.webp?v=1794677328',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_LUSH_TOBACCO.webp?v=1794677352',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_Pod_Pro_Pods_18Mg_Nicotine_WATERMELON.webp?v=1794677439'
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
